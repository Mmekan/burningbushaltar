import { getRhema } from "@/lib/rhema";
import { getPrayerOfDay } from "@/lib/prayers";

export const revalidate = 0;

export default function Experience() {
  const r = getRhema();
  const next = getPrayerOfDay();
  return (
    <main className="px-4 pt-6">
      <p className="mb-1 text-[9px] uppercase tracking-[0.26em] text-[#c9a882]">The Experience</p>
      <h1 className="font-display text-3xl text-white">Stop and Listen</h1>

      <div className="mt-6 rounded-3xl border border-[#f5891e]/30 bg-gradient-to-b from-[#f5891e]/12 to-[#e6412a]/5 p-5 text-center">
        <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#f0a45c]">Word for today</p>
        <p className="mt-3 whitespace-pre-line text-sm italic leading-relaxed text-[#f2e6d4]">{r.message}</p>
        {r.scripture && (
          <span className="mt-4 inline-block rounded-full border border-[#f5891e]/35 px-3 py-1 text-[10.5px] text-[#e8b279]">
            {r.scripture}
          </span>
        )}
      </div>

      <p className="mt-8 text-[9px] uppercase tracking-[0.26em] text-[#c9a882]">From the archive</p>
      <p className="mt-2 text-sm italic text-[#eddfcc]">“{next.text}”</p>
    </main>
  );
}