"use client";
import { useEffect, useRef, useState } from "react";

const MIN_LOADER_MS = 4000; // 4 seconds

const MESSAGES = [
  "updating prayer bank....",
  "fanning the flames on the altar...",
  "preparing an encounter...",
  "stirring the fire...",
  "aligning with the season...",
];

export default function MastheadHero() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const hero = useRef<HTMLDivElement>(null);

  // Fixed 4-second brand loader
  useEffect(() => {
    const t = setTimeout(() => setLoaderDone(true), MIN_LOADER_MS);
    return () => clearTimeout(t);
  }, []);

  // Cycle messages
  useEffect(() => {
    if (loaderDone) return;
    const id = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 1100);
    return () => clearInterval(id);
  }, [loaderDone]);

  // Scroll fade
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

  return (
    <header className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Still image background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,.55), rgba(189,48,57,.45)), url('/media/masthead.webp')",
        }}
      />

      <div ref={hero} className="relative z-10 transition-opacity duration-300">
        <h1 className="masthead-title font-script text-5xl tracking-[3px] text-white sm:text-6xl">
          Burning Bush Altar
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-base text-white/90 sm:text-xl">
          Setting Men Ablaze and Returning them with An Encounter as gods.
        </p>
      </div>

      {/* Brand loader – solid for 4 seconds */}
      <div
        aria-hidden={loaderDone}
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