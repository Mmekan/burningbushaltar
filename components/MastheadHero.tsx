"use client";
import { useEffect, useRef, useState } from "react";

const MIN_LOADER_MS = 3000; // brand loader shows up to 3 seconds max; video behind it at 70% opacity

export default function MastheadHero() {
  const [videoOk, setVideoOk] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const hero = useRef<HTMLDivElement>(null);
 const smallVideo = useRef<HTMLVideoElement>(null);
 const mainVideo = useRef<HTMLVideoElement>(null);

 useEffect(() => {
 const tryPlay = (v: HTMLVideoElement | null) => {
 if (!v) return;
 v.muted = true;
 v.defaultMuted = true;
 const p = v.play();
 if (p && typeof p.catch === "function") p.catch(() => {});
 };
 tryPlay(smallVideo.current);
 tryPlay(mainVideo.current);
 }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoaderDone(true), MIN_LOADER_MS);
    return () => clearTimeout(t);
  }, []);

  // original scroll-fade on hero text (index.html heroFade)
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      el.style.opacity = String(Math.max(0, 1 - window.scrollY / 300));
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => { update(); ticking = false; });
        ticking = true;
      }
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  const ready = videoOk && loaderDone;

  return (
    <header className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* stage 1 — instant still: original BBCSS.css:66 gradient veil over the picture */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,.5), rgba(189,48,57,.5)), url('/media/masthead.webp')",
        }}
      />
      {/* stage 2 — 58KB blurred proxy, fades in while the real video downloads */}
      <video
        ref={smallVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        onCanPlay={() => setVideoOk(true)}
        className={`hero-video absolute inset-0 h-full w-full scale-110 object-cover blur-md transition-opacity duration-700 ${videoOk ? "opacity-[.58]" : "opacity-[.7]"}`}
      >
        <source src="/media/bbvideo-small.mp4" type="video/mp4" />
      </video>
      {/* stage 3 — original video layer, BBCSS.css:76-86 */}
      <video
        ref={mainVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className={`hero-video absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-[.58]" : "opacity-[.7]"}`}
      >
        <source src="/media/bbvideo.mp4" type="video/mp4" />
      </video>

      <div ref={hero} className="relative z-10 transition-opacity duration-300">
        <h1 className="masthead-title font-script text-5xl tracking-[3px] text-white sm:text-6xl">
          Burning Bush Altar
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-base text-white/90 sm:text-xl">
          Setting Men Ablaze and Returning them with An Encounter as gods.
        </p>
      </div>

      {/* brand loader: video (70% opacity) behind semi-transparent overlay, max 3s */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-ink-900/30 transition-opacity duration-700 ${loaderDone ? "opacity-0" : "opacity-100"}`}
      >
        <div className="animate-pulse font-script text-4xl tracking-[3px] text-fire-1">Burning Bush Altar</div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 z-10 animate-bounce text-white/70"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </header>
  );
}