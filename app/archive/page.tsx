import Link from "next/link";
import { getMonths, getSets, getPoints, getPrayerOfDay } from "@/lib/prayers";
import ArchiveList from "@/components/ArchiveList";

export const revalidate = 3600;

export default async function Archive({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const quick = getPrayerOfDay();
  const months = getMonths();
  const data = months.map(({ year, month }) => ({
    year,
    month,
    sets: getSets(year, month).map((set) => ({ set, points: getPoints(year, month, set) })),
  }));
  return (
    <main className="px-4 pt-6">
      <h1 className="font-display text-3xl text-white">Prayer Archive</h1>
      {quick.set && (
        <Link
          href={`/archive?y=${quick.year}&m=${encodeURIComponent(quick.month)}&set=${encodeURIComponent(quick.set)}`}
          className="mt-4 block rounded-3xl glass p-5 text-center active:scale-[0.98] transition-transform"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
            Tap to open
          </p>
          <p className="mt-2 text-base italic leading-relaxed text-white">
            “{quick.text}”
          </p>
          <small className="mt-2 block text-xs text-fire-1">
            {quick.month} {quick.year}
            {quick.set ? ` · ${quick.set}` : ""}
          </small>
        </Link>
      )}
      <ArchiveList
        months={data}
        initial={{
          year: typeof sp.y === "string" ? sp.y : undefined,
          month: typeof sp.m === "string" ? sp.m : undefined,
          set: typeof sp.set === "string" ? sp.set : undefined,
        }}
      />
    </main>
  );
}