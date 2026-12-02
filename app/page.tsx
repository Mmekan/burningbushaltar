import Link from "next/link";
import { getPrayerOfDay } from "@/lib/prayers";

export default function Home() {
  const rhema = getPrayerOfDay();
  return (
    <main>
      <section className="relative overflow-hidden px-6 pt-8">
        <div className="absolute -right-24 -top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,137,30,.42),rgba(230,65,42,.16)_45%,transparent_68%)]" />
        <p className="relative mb-4 text-[9px] uppercase tracking-[0.26em] text-[#c9a882]">
          Pray · Encounter · Transform
        </p>
        <h1 className="relative font-display text-[44px] leading-[1.02] text-white">
          Burning Bush <span className="block text-fire">Altar</span>
        </h1>
        <p className="relative mt-4 max-w-[280px] text-sm leading-relaxed text-[#cbbaa9]">
          Setting Men Ablaze and Returning them with An Encounter as gods.
        </p>
        <Link
          href="/experience"
          className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-fire px-6 py-3.5 text-[13.5px] font-bold text-[#200d05] shadow-[0_12px_30px_-8px_rgba(230,65,42,.65)]"
        >
          Experience More ›
        </Link>
      </section>

      <nav className="mx-4 mt-7 grid grid-cols-4 divide-x divide-white/5 rounded-3xl glass">
        {[
          ["📖", "About", "/about"],
          ["🔥", "Experience", "/experience"],
          ["🙏", "Prayers", "/prayers"],
          ["🌱", "Join Us", "/prayers"],
        ].map(([icon, label, href]) => (
          <Link key={label} href={href} className="px-1 py-4 text-center text-[10.5px] text-white">
            {icon}
            <br />
            {label}
          </Link>
        ))}
      </nav>

      <section className="m-4 rounded-3xl glass p-5">
        <span className="rounded-full border border-[#f5891e]/30 bg-[#f5891e]/15 px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#e9d6bd]">
          🙏 Ablaze Prayers
        </span>
        <h2 className="mt-3 font-display text-2xl text-white">Prayers for Every Season of Life</h2>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[#b0a094]">
          Indulge your spirit man with strong points that reach God's ear, and align you with season and God's timing.
        </p>
        <Link
          href="/archive"
          className="mt-4 inline-block rounded-full bg-cream px-4 py-3 text-[12.5px] font-bold text-[#2b1206]"
        >
          Open Prayer Archive ›
        </Link>
      </section>

      <section className="mx-4 rounded-3xl border border-white/10 bg-gradient-to-br from-[#f5891e]/15 to-transparent p-5">
        <p className="text-[13px] italic leading-relaxed text-[#eddfcc]">“{rhema.text}”</p>
        <small className="mt-3 block text-[10.5px] text-[#c98a4e]">— 2 Corinthians 5:7</small>
      </section>
    </main>
  );
}