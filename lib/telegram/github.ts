import { type Draft } from "./parse";

const API = "https://api.github.com";
type MonthFile = { year: string; month: string; sets: Record<string, { text: string; scripture?: string }[]> };

export async function commitPrayer(draft: Draft, now = new Date()): Promise<string> {
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;
  if (!repo || !token) throw new Error("GitHub credentials are not configured");

  const year = String(now.getFullYear());
  const month = now.toLocaleString("en-US", { month: "long" });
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
