import type { Metadata, Viewport } from "next";
import { Cinzel, DM_Sans } from "next/font/google";
import "./globals.css";
import TabBar from "@/components/TabBar";

const display = Cinzel({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Burning Bush Altar",
  description: "Setting Men Ablaze and Returning them with An Encounter as gods.",
};
export const viewport: Viewport = { themeColor: "#0A0705", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-ink-900 text-body font-sans pb-28">
        {children}
        <TabBar />
      </body>
    </html>
  );
}