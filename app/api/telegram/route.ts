import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { commitPrayer } from "@/lib/telegram/github";
import { type Draft, parseDraft } from "@/lib/telegram/parse";
import { suggestFixes } from "@/lib/telegram/spell";

// Drafts live in Vercel KV (Upstash) so they survive serverless cold starts. TTL 1h.
const kv = new Redis({
 url: process.env.UPSTASH_REDIS_REST_URL!,
 token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});
const DRAFT_TTL = 3600;
const draftKey = (id: string) => `draft:${id}`;
const ok = () => NextResponse.json({ ok: true });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function send(chatId: number | string, text: string, extra: object = {}) {
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", ...extra }),
  });
}

export async function POST(req: NextRequest) {
  if (req.headers.get("x-telegram-bot-api-secret-token") !== process.env.TELEGRAM_WEBHOOK_SECRET) return ok();

  const update = await req.json().catch(() => ({}));
  const msg = update.message ?? update.callback_query?.message;
  if (!msg || String(msg.chat?.id) !== process.env.TELEGRAM_ADMIN_CHAT_ID) return ok();
  const chatId = msg.chat.id;

  if (update.callback_query) {
    const [, action, id] = String(update.callback_query.data ?? "").split("|");
    const stored = await kv.get<string>(draftKey(id));
    await kv.del(draftKey(id));
const draft: Draft | null = stored ? (typeof stored === "string" ? JSON.parse(stored) : stored) : null;
    if (!draft) {
      await send(chatId, "Draft expired — send it again.");
      return ok();
    }
    if (action === "publish" || action === "raw") {
      try {
        const file = await commitPrayer(draft);
        await send(chatId, `Published to ${file}`);
      } catch {
        await send(chatId, "Publish failed. Check the GitHub token.");
      }
    }
    return ok();
  }

  const text: string = msg.text ?? "";
  if (!text.startsWith("TITLE:")) {
    await send(chatId, "Format:\n<pre>TITLE: Register Your Voice\nSCRIPTURE: 1 Kings 17:1\nBODY:\nYour prayer point.</pre>");
    return ok();
  }

  const parsed = parseDraft(text);
  if (!parsed.ok) {
    await send(chatId, esc(parsed.error));
    return ok();
  }

  const fixed = await suggestFixes(parsed.draft.points).catch(() => ({ changed: false, lines: [] }));
  const fixedPoints = parsed.draft.points.map((p) => fixed.lines.find((l) => l.before === p)?.after ?? p);
  const rawId = crypto.randomUUID();
  const fixedId = crypto.randomUUID();
  await kv.set(draftKey(rawId), JSON.stringify(parsed.draft), { ex: DRAFT_TTL });
  await kv.set(draftKey(fixedId), JSON.stringify({ ...parsed.draft, points: fixedPoints }), { ex: DRAFT_TTL });

  const preview = parsed.draft.points.map((p) => `• ${esc(p)}`).join("\n");
  const diff = fixed.changed
    ? `\n\n<b>Suggested fixes:</b>\n${fixed.lines.map((l) => `- ${esc(l.before)}\n+ ${esc(l.after)}`).join("\n")}`
    : "";

  await send(
    chatId,
    `<b>${esc(parsed.draft.set)}</b>${parsed.draft.scripture ? ` — ${esc(parsed.draft.scripture)}` : ""}\n\n${preview}${diff}`,
    { reply_markup: { inline_keyboard: [
      [{ text: fixed.changed ? "Publish with fixes" : "Publish", callback_data: `pub|publish|${fixedId}` }],
      [{ text: "Publish as written", callback_data: `pub|raw|${rawId}` }],
    ] } },
  );

  return ok();
}
