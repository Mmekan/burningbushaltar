"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));

    // Show tip on every visit (or change to localStorage if you only want once)
    const timer = setTimeout(() => setShowTip(true), 800); // slight delay so it feels intentional
    const hide = setTimeout(() => setShowTip(false), 5500); // auto-hide after ~5s

    return () => {
      clearTimeout(timer);
      clearTimeout(hide);
    };
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("bb-theme", next ? "light" : "dark");
    } catch {}
    setShowTip(false); // hide tip if user interacts
  }

  return (
    <div className="fixed right-4 top-4 z-50">
      {/* Tip bubble */}
      {showTip && (
        <div className="absolute right-0 top-12 w-52 rounded-xl bg-ink-800/95 px-3 py-2.5 text-center text-xs leading-snug text-body shadow-lg backdrop-blur light:bg-white/95 light:text-body">
          Tap here to switch between light & dark mode
          <div className="absolute -top-1.5 right-4 h-3 w-3 rotate-45 bg-ink-800/95 light:bg-white/95" />
        </div>
      )}

      <button
        onClick={toggle}
        aria-label="Toggle light and dark mode"
        className="grid h-10 w-10 place-items-center rounded-full glass text-white light:text-body"
      >
        {light ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        )}
      </button>
    </div>
  );
}