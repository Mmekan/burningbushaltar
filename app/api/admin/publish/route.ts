import { NextRequest } from "next/server";
import { authorized, unauthorized } from "@/lib/admin-auth";
import { commitPrayer } from "@/lib/telegram/github";
import { needsMonthConfirm, monthCandidates, parseDraft } from "@/lib/telegram/parse";

// Publishes a prayer set through the same GitHub commit path the site already uses.
// First 7 days of a month: without an explicit FOR:, asks which month instead of guessing.
export async function POST(req: NextRequest) {
  if (!authorized(req)) return unauthorized();

  const body = await req.json().catch(() => ({}));
  const text = typeof body?.raw === "string" ? body.raw : "";
  if (!text.trim()) return Response.json({ ok: false, error: "raw is required" }, { status: 400 });

  const parsed = parseDraft(text);
  if (!parsed.ok) return Response.json({ ok: false, error: parsed.error }, { status: 400 });

  if (!parsed.draft.for && needsMonthConfirm()) {
    return Response.json({
      ok: false,
      needs_confirmation: true,
      question: `Is this for ${monthCandidates()[0].month} or ${monthCandidates()[1].month}? Resend with a line FOR: <Month>.`,
      candidates: monthCandidates(),
    });
  }

  try {
    const file = await commitPrayer(parsed.draft);
    return Response.json({ ok: true, file, set: parsed.draft.set });
  } catch (err) {
    return Response.json({ ok: false, error: err instanceof Error ? err.message : "Publish failed" }, { status: 502 });
  }
}