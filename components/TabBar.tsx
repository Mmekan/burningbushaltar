"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
 { href: "/", label: "Home", icon: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
 { href: "/archive", label: "Prayers", icon: "M12 2c-3 5-7 7-7 11.5a7 7 0 0 0 14 0C19 9 15 7 12 2z" },
 { href: "/requests", label: "Requests", icon: "M4 4h16v12H8l-4 4z" },
];

export default function TabBar() {
 const path = usePathname();
 const [visible, setVisible] = useState(path !== "/");

 useEffect(() => {
 if (path !== "/") { setVisible(true); return; }
 const onScroll = () => {
 const threshold = window.innerHeight * 0.25;
 setVisible(window.scrollY > threshold);
 };
 onScroll();
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, [path]);

 return (
 <nav className={`fixed inset-x-10 bottom-3 z-50 grid grid-cols-3 rounded-3xl glass h-16 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
 {TABS.map(t => {
 const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
 return (
 <Link key={t.href} href={t.href}
 className={`flex flex-col items-center justify-center gap-1 text-[13px] font-light ${active ? "text-fire-1" : "text-white"}`}>
 <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={t.icon} /></svg>
 {t.label}
 </Link>
 );
 })}
 </nav>
 );
}