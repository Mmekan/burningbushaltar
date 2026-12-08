import { type Draft } from "./parse";

const API = "https://api.github.com";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export function monthTarget(forMonth: string | undefined, now = new Date()): { year: string; month: string } {
  if (!forMonth) return { year: String(now.getUTCFullYear()), month: MONTHS[now.getUTCMonth()] };
  const idx = MONTHS.indexOf(forMonth);
  // Past or current month stays in this year; a future-named month (e.g. FOR: January in December) means last year.
  // Months within ~6 ahead of now mean next year (Dec asking FOR: January → Jan next year);
  // anything older means last year. Wraparound-aware, unlike a raw index compare.
  const nowIdx = now.getUTCMonth();
  const diff = ((idx - nowIdx) % 12 + 12) % 12; // months since current, 0..11
  // Any month not "current or up to 6 ahead" is in the past → last year.
  const year = diff <= 6 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  return { year: String(year), month: forMonth };
}
type MonthFile = { year: string; month: string; sets: Record<string, { text: string; scripture?: string }[]> };

export async function commitPrayer(draft: Draft, now = new Date()): Promise<string> {
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;
  if (!repo || !token) throw new Error("GitHub credentials are not configured");

  const target = monthTarget(draft.for, now);
  const year = target.year;
  const month = target.month;
  const path = `content/prayers/${year}/${month}.json`;
  const url = `${API}/repos/${repo}/contents/${path}`;
  const headers = { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" };

  const res = await fetch(url, { headers });
  let file: MonthFile;
  let sha: string | undefined;
  if (res.status === 404) {
    file = { year, month, sets: {} };
  } else if (!res.ok) {
    throw new Error(`GitHub read failed: ${res.status}`);
  } else {
    const data = await res.json();
    sha = data.sha;
    file = JSON.parse(Buffer.from(data.content, "base64").toString());
  }

  const points = draft.points.map((text) => ({ text, ...(draft.scripture ? { scripture: draft.scripture } : {}) }));
  file.sets[draft.set] = [...(file.sets[draft.set] ?? []), ...points];

  const put = await fetch(url, {
    method: "PUT",
    headers: { ...headers, "content-type": "application/json" },
    body: JSON.stringify({
      message: `content: publish "${draft.set}"`,
      content: Buffer.from(JSON.stringify(file, null, 2)).toString("base64"),
      ...(sha ? { sha } : {}),
    }),
  });
  if (!put.ok) throw new Error(`GitHub write failed: ${put.status} ${await put.text()}`);
  return path;
}
