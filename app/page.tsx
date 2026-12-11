{/* About - no video */}
<section id="about" className="relative mx-4 mt-8 overflow-hidden rounded-3xl glass p-6 text-center">
  <h2 className="font-script text-4xl text-white">About</h2>
  <p className="mx-auto mt-4 max-w-[600px] text-base leading-relaxed text-white/85 sm:text-lg">
    Setting Men Ablaze and Returning them with An Encounter as gods. Through Worship, Prayer,
    and the Word of God, creating an atmosphere for divine encounters that transform lives and
    ignite a passion for God's presence.
  </p>
</section>

{/* Ablaze Prayers section - with video */}
<section className="video-bg relative mx-4 mt-4 min-h-[43dvh] overflow-hidden rounded-3xl p-6 text-center flex flex-col items-center justify-center">
  <video
    autoPlay muted loop playsInline preload="auto" aria-hidden
    className="hero-video absolute inset-0 h-full w-full object-cover opacity-30 light:opacity-60"
  >
    <source src="/media/exp1.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-black/50 light:bg-black/65" />
  <div className="relative z-10">
    <p className="mx-auto mt-2 max-w-[500px] text-lg leading-relaxed text-white sm:text-xl">
      Indulge your spirit man with strong points that reach God's ear, and align you with season
      and God's timing.
    </p>
    <a
      href="/archive"
      className="mt-4 inline-block rounded-full bg-cream px-4 py-3 text-sm font-bold text-ink-900"
    >
      Open Ablaze Prayers ›
    </a>
  </div>
</section>