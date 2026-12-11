import type { Metadata, Viewport } from "next";
import { Great_Vibes, Goldman } from "next/font/google";
import "./globals.css";
import TabBar from "@/components/TabBar";
import ThemeToggle from "@/components/ThemeToggle";
import ForceHome from "@/components/ForceHome";

const script = Great_Vibes({ subsets: ["latin"], weight: ["400"], variable: "--font-script" });
const goldman = Goldman({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Burning Bush Altar",
  description: "Setting Men Ablaze and Returning them with An Encounter as gods.",
};
export const viewport: Viewport = {
  themeColor: "#141414",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${goldman.variable}`}>
      <head>
        {/* apply saved theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("bb-theme")==="light")document.documentElement.classList.add("light")}catch{}`,
          }}
        />
      </head>
      <body className="bg-ink-900 text-body font-sans pb-28">
        <ForceHome />
        {children}
        <ThemeToggle />
        <TabBar />
      </body>
    </html>
  );
}
