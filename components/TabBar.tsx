"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home", icon: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { href: "/about", label: "About", icon: "M4 4h7v16H4zM13 4h7v16h-7z" },
  { href: "/experience", label: "Experience", icon: "M12 2c1 4 3 6 7 7-4 1-6 3-7 7-1-4-3-6-7-7 4-1 6-3 7-7z" },
  { href: "/prayers", label: "Prayers", icon: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" },
  { href: "/more", label: "More", icon: "M5 12h.01M12 12h.01M19 12h.01" },
];

export default function TabBar() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-3xl glass h-16">
      {TABS.map(t => {
        const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href}
            className={`flex flex-col items-center justify-center gap-1 text-[9px] ${active ? "text-fire-1" : "text-muted"}`}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={t.icon} /></svg>
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}