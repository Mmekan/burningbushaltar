import { NextRequest, NextResponse } from "next/server";
import { toE164 } from "@/lib/phone";

export async function POST(req: NextRequest) {
  const { name, phone, consent } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || !name.trim())
    return NextResponse.json({ ok: false, error: "Name required" }, { status: 400 });
  const e164 = toE164(String(phone ?? ""));
  if (!e164) return NextResponse.json({ ok: false, error: "Enter a valid phone number" }, { status: 400 });
  if (consent !== true) return NextResponse.json({ ok: false, error: "Consent required" }, { status: 400 });

  const res = await fetch(process.env.SHEET_WEBHOOK_URL!, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ secret: process.env.SHEET_SECRET, name: name.trim(), phone: e164, consent }),
  }).catch(() => null);

  // Apps Script answers 200 even when the secret is wrong; a "denied" body is a dead webhook.
  const denied = res ? (await res.text().catch(() => "")).trim() === "denied" : false;
  if (!res?.ok || denied) {
    await notify(`Join failed: ${name.trim()} ${e164}`).catch(() => {});
    return NextResponse.json({ ok: true, queued: true });
  }
  return NextResponse.json({ ok: true });
}

async function notify(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_ADMIN_CHAT_ID;
  if (!token || !chat) return;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
}
