"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home", icon: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { href: "/archive", label: "Prayers", icon: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" },
  { href: "/requests", label: "Requests", icon: "M4 4h16v12H8l-4 4z" },
];

export default function TabBar() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-10 bottom-3 z-50 grid grid-cols-3 rounded-3xl glass h-16">
      {TABS.map(t => {
        const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href}
            className={`flex flex-col items-center justify-center gap-1 text-[13px] font-bold ${active ? "text-fire-1" : "text-white"}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={t.icon} /></svg>
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}