import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content", "prayers");

// Explicit index so June sorts after May, unlike a string compare.
const MONTH_INDEX: Record<string, number> = {
  January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
  July: 7, August: 8, September: 9, October: 10, November: 11, December: 12,
};

export type Point = { text: string; scripture?: string };
type MonthFile = { year: string; month: string; sets: Record<string, Point[]> };

function read(year: string, month: string): MonthFile | null {
  const file = path.join(ROOT, year, `${month}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function getMonths(): { year: string; month: string }[] {
  if (!fs.existsSync(ROOT)) return [];
  return fs
    .readdirSync(ROOT)
    .filter((y) => /^\d{4}$/.test(y))
    .flatMap((year) =>
      fs
        .readdirSync(path.join(ROOT, year))
        .filter((f) => f.endsWith(".json"))
        .map((f) => ({ year, month: f.replace(".json", "") }))
    )
    .sort(
      (a, b) =>
        Number(b.year) - Number(a.year) ||
        (MONTH_INDEX[b.month] ?? 0) - (MONTH_INDEX[a.month] ?? 0)
    );
}

export function getSets(year: string, month: string): string[] {
  const m = read(year, month);
  return m ? Object.keys(m.sets) : [];
}

export function getPoints(year: string, month: string, set: string): Point[] {
  const m = read(year, month);
  return m?.sets[set] ?? [];
}

export function getPrayerOfDay(): { text: string; set: string; year: string; month: string } {
  const months = getMonths();
  if (!months.length) return { text: "A word is being prepared for you.", set: "", year: "", month: "" };
  // Daily random: one pick per UTC day, stable for the whole day.
  const day = Math.floor(Date.now() / 86400000);
  const entries: { set: string; year: string; month: string; point: Point }[] = [];
  for (const m of months)
    for (const s of getSets(m.year, m.month))
      for (const p of getPoints(m.year, m.month, s))
        entries.push({ set: s, year: m.year, month: m.month, point: p });
  if (!entries.length) return { text: "A word is being prepared for you.", set: "", year: "", month: "" };
  let idx = ((day * 2654435761) % 4294967296 + 4294967296) % entries.length;
  const e = entries[idx];
  return { text: e.point.text, set: e.set, year: e.year, month: e.month };
}
