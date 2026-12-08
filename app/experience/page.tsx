export const revalidate = 0;

export default function Experience() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      <video
        autoPlay muted loop playsInline preload="auto" aria-hidden
        className="hero-video absolute inset-0 h-full w-full object-cover opacity-40"
      >
        <source src="/media/exp1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-md">
        <p className="mb-2 text-[10px] uppercase tracking-[0.26em] text-white/70">The Experience</p>
        <h1 className="font-display text-4xl font-bold text-white">Stop and Listen</h1>
        <p className="mt-4 text-base leading-relaxed text-white/85">
          Be still and know. This is a place to pause, worship, and hear from God before the noise
          of the day returns.
        </p>
      </div>
    </main>
  );
}