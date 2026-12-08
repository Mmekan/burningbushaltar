import { NextRequest, NextResponse } from "next/server";

// Prayer requests & testimonies: relayed to the admin Telegram chat (same bot the publish flow uses).
export async function POST(req: NextRequest) {
  const { name, subject, message } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || !name.trim())
    return NextResponse.json({ ok: false, error: "Name required" }, { status: 400 });
  if (subject !== "Prayer Request" && subject !== "Testimony")
    return NextResponse.json({ ok: false, error: "Pick Prayer Request or Testimony" }, { status: 400 });
  if (typeof message !== "string" || !message.trim() || message.length > 4000)
    return NextResponse.json({ ok: false, error: "Message required" }, { status: 400 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_ADMIN_CHAT_ID;
  if (!token || !chat)
    return NextResponse.json({ ok: false, error: "Requests are not configured" }, { status: 503 });

  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: chat,
      parse_mode: "HTML",
      text: `<b>${esc(subject)}</b> — ${esc(name.trim())}\n\n${esc(message.trim())}`,
    }),
  }).catch(() => null);

  if (!res?.ok) return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}