import { getPrayerOfDay } from "@/lib/prayers";
import MastheadHero from "@/components/MastheadHero";

export default function Home() {
  const rhema = getPrayerOfDay();
  return (
    <main>
      <MastheadHero />

      <section id="about" className="relative mx-4 mt-8 overflow-hidden rounded-3xl glass p-5">
        <h2 className="font-script text-3xl text-white">About</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Setting Men Ablaze and Returning them with An Encounter as gods. Through Worship, Prayer,
          and the Word of God, creating an atmosphere for divine encounters that transform lives and
          ignite a passion for God's presence.
        </p>
      </section>

      <section className="mx-4 mt-4 rounded-3xl glass p-5">
        <span className="rounded-full border border-fire-1/30 bg-fire-1/15 px-3 py-1.5 text-[10px] uppercase tracking-wider text-cream">
          Ablaze Prayers
        </span>
        <h2 className="mt-3 font-display text-2xl text-white">Prayers for Every Season of Life</h2>
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
          Indulge your spirit man with strong points that reach God's ear, and align you with season
          and God's timing.
        </p>
        <a
          href="/archive"
          className="mt-4 inline-block rounded-full bg-cream px-4 py-3 text-[12.5px] font-bold text-ink-900"
        >
          Open Prayer Archive ›
        </a>
      </section>

      <section className="mx-4 mt-4 rounded-3xl border border-white/10 bg-gradient-to-br from-fire-1/15 to-transparent p-5">
        <p className="text-[13px] italic leading-relaxed text-cream">“{rhema.text}”</p>
        <small className="mt-3 block text-[10.5px] text-fire-1">— 2 Corinthians 5:7</small>
      </section>
    </main>
  );
}