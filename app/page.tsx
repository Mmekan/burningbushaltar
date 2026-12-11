export const revalidate = 15;
import { getRhema } from "@/lib/rhema";
import MastheadHero from "@/components/MastheadHero";

export default function Home() {
  const rhema = getRhema();

  return (
    <main>
      <MastheadHero />

      {/* About section now has the video */}
      <section
        id="about"
        className="relative mx-4 mt-8 overflow-hidden rounded-3xl p-6 text-center min-h-[280px] flex flex-col items-center justify-center"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/media/exp1.mp4" type="video/mp4" />
        </video>

        {/* Strong overlay so text stays readable in both themes */}
        <div className="absolute inset-0 bg-black/60 light:bg-black/70" />

        <div className="relative z-10">
          <h2 className="font-script text-4xl text-white">About</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-base leading-relaxed text-white/90 sm:text-lg">
            Setting Men Ablaze and Returning them with An Encounter as gods. Through Worship, Prayer,
            and the Word of God, creating an atmosphere for divine encounters that transform lives and
            ignite a passion for God's presence.
          </p>
        </div>
      </section>

      <section className="mx-4 mt-4 rounded-3xl glass p-6 text-center">
        <p className="mx-auto max-w-[500px] text-lg leading-relaxed text-body sm:text-xl">
          Indulge your spirit man with strong points that reach God's ear, and align you with season
          and God's timing.
        </p>
        <a
          href="/archive"
          className="mt-4 inline-block rounded-full bg-cream px-4 py-3 text-sm font-bold text-ink-900"
        >
          Open Ablaze Prayers ›
        </a>
      </section>

      <section className="mx-4 mt-4 rounded-3xl border border-white/10 bg-gradient-to-br from-fire-1/15 to-transparent p-6 text-center">
        <h2 className="font-display text-xl font-bold text-white">Stop and Listen</h2>
        <p className="mt-3 text-base italic leading-relaxed text-cream">“{rhema.message}”</p>
        {rhema.scripture && <small className="mt-3 block text-xs text-fire-1">— {rhema.scripture}</small>}
      </section>
    </main>
  );
}