import { getMonths, getSets, getPoints } from "@/lib/prayers";
import ArchiveList from "@/components/ArchiveList";

export default function Archive() {
  const months = getMonths();
  const data = months.map(({ year, month }) => ({
    year,
    month,
    sets: getSets(year, month).map((set) => ({ set, points: getPoints(year, month, set) })),
  }));
  return (
    <main className="px-4 pt-6">
      <h1 className="font-display text-3xl text-white">Prayer Archive</h1>
      <ArchiveList months={data} />
    </main>
  );
}
