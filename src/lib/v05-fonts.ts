import { Geist_Mono, Host_Grotesk } from "next/font/google";

// V05 · Host Grotesk (títulos e texto) + Geist Mono (metadados raros). SIL OFL.
const grotesk = Host_Grotesk({
  variable: "--v5-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
});
const mono = Geist_Mono({ variable: "--v5-mono", subsets: ["latin"], weight: ["400"] });

export const V5_FONTS = `${grotesk.variable} ${mono.variable}`;
