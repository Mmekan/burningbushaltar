"use client";
import { useMemo, useState, useEffect } from "react";
import { filterPoints, type Point } from "@/lib/archive";

type Month = { year: string; month: string; sets: { set: string; points: Point[] }[] };
type Initial = { year?: string; month?: string; set?: string };

export default function ArchiveList({ months, initial = {} }: { months: Month[]; initial?: Initial }) {
const valid = months.find((m) => m.year === initial.year && m.month === initial.month);

const [year, setYear] = useState(valid?.year ?? initial.year ?? months[0]?.year ?? "");
const [month, setMonth] = useState(valid?.month ?? initial.month ?? months[0]?.month ?? "");
const [set, setSet] = useState(
  valid?.sets.some((s) => s.set === initial.set) ? initial.set! : ""
);
const [query, setQuery] = useState("");
const [picked, setPicked] = useState<Set<string>>(new Set());
  // Fully sync filters when the URL query changes (this is the key fix)
  useEffect(() => {
      if (initial.year && initial.month) {
        setYear(initial.year);
        setMonth(initial.month);

        if (initial.set && valid?.sets.some((s) => s.set === initial.set)) {
          setSet(initial.set);
        } else {
          setSet("");
        }
      }
  }, [initial.year, initial.month, initial.set, valid]);

  const monthOptions = months.filter((m) => m.year === year);
  const sets = months.find((m) => m.year === year && m.month === month)?.sets ?? [];
  const current = sets.find((s) => s.set === set);

  // Flatten everything for global search
  const allPoints = useMemo(() => {
    const list: { key: string; point: Point; year: string; month: string; set: string }[] = [];
    for (const m of months) {
      for (const s of m.sets) {
        s.points.forEach((p, i) => {
          if (p.text.trim()) {
            list.push({
              key: `${m.year}|${m.month}|${s.set}|${i}`,
              point: p,
              year: m.year,
              month: m.month,
              set: s.set,
            });
          }
        });
      }
    }
    return list;
  }, [months]);

  const textOf = useMemo(() => {
    const map = new Map<string, string>();
    allPoints.forEach((item) => map.set(item.key, item.point.text));
    return map;
  }, [allPoints]);

  // Global search OR normal filtered view
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (q) {
      // Global search across everything
      return allPoints
        .filter((item) => item.point.text.toLowerCase().includes(q))
        .map((item) => ({ key: item.key, point: item.point, meta: `${item.month} ${item.year} · ${item.set}` }));
    }

    // Normal view – only current focus
    const pts = current?.points ?? [];
    const base = `${year}|${month}|${set}`;
    return filterPoints(pts, "").map((point, i) => ({
      key: `${base}|${i}`,
      point,
      meta: undefined as string | undefined,
    }));
  }, [query, current, allPoints, year, month, set]);

  function toggle(key: string) {
    const next = new Set(picked);
    next.has(key) ? next.delete(key) : next.add(key);
    setPicked(next);
  }

  function selectAll() {
    setPicked(new Set(visible.map((v) => v.key)));
  }

  function clearAll() {
    setPicked(new Set());
  }

  async function copy() {
  const text = [...picked]
    .map((k) => textOf.get(k))
    .filter((t): t is string => !!t)
    .map((t) => `• ${t}`)
    .join("\n");

  if (!text) return;

  // Prefer opening WhatsApp directly (works much better on mobile)
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  
  // Try native share first (best on modern phones)
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch {
      // user cancelled or share failed → fall through
    }
  }

  // Fallback: open WhatsApp
  window.open(whatsappUrl, "_blank");
}

  return (
    <div className="mt-5 space-y-2">
      <select
        aria-label="Year"
        value={year}
        onChange={(e) => {
          const y = e.target.value;
          setYear(y);
          setMonth(months.find((m) => m.year === y)?.month ?? "");
          setSet("");
        }}
        className="w-full max-w-full rounded-xl glass px-3 py-2.5 text-xs"
      >
        {[...new Set(months.map((m) => m.year))].map((y) => (
          <option key={y} value={y} className="bg-ink-900">{y}</option>
        ))}
      </select>

      <select
        aria-label="Month"
        value={month}
        onChange={(e) => {
          setMonth(e.target.value);
          setSet("");
        }}
        className="w-full max-w-full rounded-xl glass px-3 py-2.5 text-xs"
      >
        {monthOptions.map((m) => (
          <option key={m.month} value={m.month} className="bg-ink-900">{m.month}</option>
        ))}
      </select>

      <select
        aria-label="Prayer focus"
        value={set}
        onChange={(e) => setSet(e.target.value)}
        className="w-full max-w-full rounded-xl glass px-3 py-2.5 text-xs"
      >
        <option value="" className="bg-ink-900">Select Prayer Focus</option>
        {sets.map((s) => (
          <option key={s.set} value={s.set} className="bg-ink-900">{s.set}</option>
        ))}
      </select>

      <input
        aria-label="Search prayer points"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search all prayers…"
        className="w-full max-w-full rounded-xl glass px-4 py-3 text-base placeholder:text-muted"
      />

      {(query || (current && visible.length > 0)) && (
        <div className="flex gap-2 pt-3">
          <button
            onClick={selectAll}
            className="flex-1 rounded-xl border border-fire-1/40 bg-fire-1/15 py-2.5 text-sm font-bold text-fire-1"
          >
            Select all
          </button>
          {picked.size > 0 && (
            <button onClick={clearAll} className="rounded-xl glass px-4 py-2.5 text-sm font-bold text-muted">
              Clear
            </button>
          )}
        </div>
      )}

      <ul className="space-y-2 pt-2">
        {visible.map(({ key, point, meta }) => (
          <li key={key} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.035] p-4">
            <input
              type="checkbox"
              aria-label={point.text}
              checked={picked.has(key)}
              onChange={() => toggle(key)}
              className="mt-1 h-4 w-4 accent-[#F5891E]"
            />
            <div>
              <p className="text-base leading-relaxed text-body">{point.text}</p>
              {point.scripture && (
                <small className="mt-1.5 block text-xs text-muted">{point.scripture}</small>
              )}
              {meta && (
                <small className="mt-1 block text-[11px] text-fire-1/80">{meta}</small>
              )}
            </div>
          </li>
        ))}
      </ul>

      {picked.size > 0 && (
        <button
          onClick={copy}
          className="fixed inset-x-6 bottom-24 rounded-2xl bg-fire py-3.5 text-sm font-bold text-[#20100a]"
        >
          Copy {picked.size} to WhatsApp
        </button>
      )}
    </div>
  );
}