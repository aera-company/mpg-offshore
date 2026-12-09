import type { Metadata } from "next";
import { Barlow_Condensed, Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AppStateProvider } from "@/lib/app-state";
import { RevealObserver } from "@/components/providers/RevealObserver";

// Todas SIL Open Font License (Google Fonts). Ver docs/DESIGN_SYSTEM.md.
const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});
// V03: Geist (grotesca contemporânea) para títulos e texto; Barlow Condensed
// fica só na hero e no fechamento.
const text = Geist({ variable: "--font-text", subsets: ["latin"] });
const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "MPG Offshore · Engineered to perform",
  description:
    "Concept preview. Marine engineering, global expertise: OE spare parts, technical services and engine performance solutions for marine, offshore and power generation.",
  // Na Vercel usa o domínio de produção do projeto; local cai na porta de dev.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3140",
  ),
  // Prévia não aprovada: não indexar até a Fase D (aprovação de marca e contatos).
  robots: { index: false, follow: false },
  openGraph: {
    title: "MPG Offshore · Engineered to perform",
    images: [{ url: "/assets/hero/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="grain relative min-h-full bg-background text-foreground">
        <SmoothScrollProvider>
          <AppStateProvider>{children}</AppStateProvider>
          <RevealObserver />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
