"use client";
import { useEffect, useRef, useState } from "react";

const MIN_LOADER_MS = 3000;

const MESSAGES = [
  "updating prayer bank....",
  "fanning the flames on the altar...",
];

export default function MastheadHero() {
  const [videoOk, setVideoOk] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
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

  // Fixed 3-second brand loader
  useEffect(() => {
    const t = setTimeout(() => setLoaderDone(true), MIN_LOADER_MS);
    return () => clearTimeout(t);
  }, []);

  // Cycle the loading messages every 1.4s while the loader is visible
  useEffect(() => {
    if (loaderDone) return;
    const id = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 1400);
    return () => clearInterval(id);
  }, [loaderDone]);

  // original scroll-fade on hero text
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      el.style.opacity = String(Math.max(0, 1 - window.scrollY / 300));
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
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
      {/* stage 1 — instant still */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,.5), rgba(189,48,57,.5)), url('/media/masthead.webp')",
        }}
      />
      {/* stage 2 — blurred proxy */}
      <video
        ref={smallVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        onCanPlay={() => setVideoOk(true)}
        className={`hero-video absolute inset-0 h-full w-full scale-110 object-cover blur-md transition-opacity duration-700 ${
          videoOk ? "opacity-[.58]" : "opacity-[.7]"
        }`}
      >
        <source src="/media/bbvideo-small.mp4" type="video/mp4" />
      </video>
      {/* stage 3 — main video */}
      <video
        ref={mainVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className={`hero-video absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-[.58]" : "opacity-[.7]"
        }`}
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

      {/* Brand loader — solid, theme-aware, fixed 3s */}
      <div
        aria-hidden={!loaderDone}
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center transition-opacity duration-700 ${
          loaderDone ? "pointer-events-none opacity-0" : "opacity-100"
        } bg-ink-900`}
      >
        <div className="font-script text-4xl tracking-[3px] text-fire-1 sm:text-5xl">
          Burning Bush Altar
        </div>
        <p className="mt-5 text-sm tracking-wide text-body/80 animate-pulse">
          {MESSAGES[msgIndex]}
        </p>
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