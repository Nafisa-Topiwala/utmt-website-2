import type { Metadata, Viewport } from "next";
import { Lato, Lora } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import "./globals.css";

// Brand typography (Brand guidelines/font guideline.txt):
// Lora SemiBold (+ italic) for display, Lato for everything else.
const lora = Lora({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UTMT Society — Together for a sweeter tomorrow",
    template: "%s · UTMT Society",
  },
  description:
    "Under The Mango Tree Society works with indigenous bees to strengthen rural communities, support sustainable agriculture and protect biodiversity.",
};

export const viewport: Viewport = {
  themeColor: "#293e1c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${lato.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Flags JS before hydration so scroll-reveal styles only hide content when JS can reveal it. */}
        <Script id="utmt-js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js');"}
        </Script>
        <Navbar />
        {children}
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
