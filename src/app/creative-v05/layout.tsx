import type { Metadata } from "next";
import { V5_FONTS } from "@/lib/v05-fonts";
import "@/styles/v05.css";

// V05 · Creative reset. Prancha de styleframes (revisão interna).
export const metadata: Metadata = {
  title: "MPG Offshore · Creative V05 · Styleframes",
  robots: { index: false, follow: false },
};

export default function V05Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v5 ${V5_FONTS}`}>{children}</div>;
}
