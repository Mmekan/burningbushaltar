export type Fixes = { changed: boolean; lines: { before: string; after: string }[] };

export async function suggestFixes(points: string[]): Promise<Fixes> {
  const out: Fixes["lines"] = [];
  for (const point of points) {
    const res = await fetch("https://api.languagetool.org/v2/check", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ text: point, language: "en-GB" }),
    }).catch(() => null);
    if (!res?.ok) continue;
    const { matches } = await res.json();
    if (!matches?.length) continue;
    let fixed = point;
    // shortcut: first replacement wins; no context ranking, upgrade when suggestions misfire.
    for (const m of [...matches].reverse()) {
      fixed = fixed.slice(0, m.offset) + (m.replacements[0]?.value ?? "") + fixed.slice(m.offset + m.length);
    }
    if (fixed !== point) out.push({ before: point, after: fixed });
  }
  return { changed: out.length > 0, lines: out };
}
