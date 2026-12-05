import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Instrument_Sans, DM_Mono } from "next/font/google";
import { BRAND } from "@/components/Brand";
import "../styles/site.css";
import "../styles/landing.css";
import "../styles/app.css";
import "../styles/doctor.css";

const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["600", "700"], variable: "--ff-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${BRAND}, maternal care for mother, family and doctor`,
  description:
    `A clickable prototype of ${BRAND}: a pregnancy app for the mother, a view for family who are away, and a web dashboard for her doctor.`,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: a page shown inside the landing page's phone frames hides the prototype bar at once. */}
        <script dangerouslySetInnerHTML={{ __html: "if(window.self!==window.top)document.documentElement.setAttribute('data-framed','')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
