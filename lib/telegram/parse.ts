export type Draft = { set: string; scripture?: string; points: string[]; for?: string };
export type ParseResult = { ok: true; draft: Draft } | { ok: false; error: string };

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export function parseDraft(text: string): ParseResult {
  const title = text.match(/^TITLE:\s*(.+)$/im)?.[1]?.trim();
  const scripture = text.match(/^SCRIPTURE:\s*(.+)$/im)?.[1]?.trim();
  const forRaw = text.match(/^FOR:\s*(.+)$/im)?.[1]?.trim();
  const body = text.match(/^BODY:\s*([\s\S]*)$/im)?.[1] ?? "";
  const points = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  if (!title) return { ok: false, error: "Missing TITLE. Use: TITLE: <focus name>" };
  if (!points.length) return { ok: false, error: "Missing BODY. Send at least one prayer point after BODY:" };
  let month: string | undefined;
  if (forRaw) {
    const found = MONTHS.find((m) => m.toLowerCase() === forRaw.toLowerCase() || m.toLowerCase().startsWith(forRaw.toLowerCase().slice(0, 3)));
    if (!found) return { ok: false, error: `Unknown month "${forRaw}". Use FOR: <Month name> (e.g. FOR: December).` };
    month = found;
  }
  return { ok: true, draft: { set: title, ...(scripture ? { scripture } : {}), ...(month ? { for: month } : {}), points } };
}

// First 7 days of a month: uploads default-ambiguous, bot must confirm which month.
export function needsMonthConfirm(now = new Date()): boolean {
  return now.getUTCDate() <= 7;
}

export function monthCandidates(now = new Date()): { year: string; month: string }[] {
  const prev = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  return [
    { year: String(prev.getUTCFullYear()), month: MONTHS[prev.getUTCMonth()] },
    { year: String(now.getUTCFullYear()), month: MONTHS[now.getUTCMonth()] },
  ];
}