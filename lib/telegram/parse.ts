export type Draft = { set: string; scripture?: string; points: string[] };
export type ParseResult = { ok: true; draft: Draft } | { ok: false; error: string };

export function parseDraft(text: string): ParseResult {
  const title = text.match(/^TITLE:\s*(.+)$/im)?.[1]?.trim();
  const scripture = text.match(/^SCRIPTURE:\s*(.+)$/im)?.[1]?.trim();
  const body = text.match(/^BODY:\s*([\s\S]*)$/im)?.[1] ?? "";
  const points = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  if (!title) return { ok: false, error: "Missing TITLE. Use: TITLE: <focus name>" };
  if (!points.length) return { ok: false, error: "Missing BODY. Send at least one prayer point after BODY:" };
  return { ok: true, draft: { set: title, ...(scripture ? { scripture } : {}), points } };
}
