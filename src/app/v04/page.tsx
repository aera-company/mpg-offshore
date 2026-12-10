import type { Metadata } from "next";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { InquiryChip } from "@/components/catalog/RfqBuilder";
import {
  IntegratedServices,
  PortfolioContact,
  ProvenExperience,
  SiteFooter,
  TwoForces,
} from "@/components/sections/Chapters";
import { localLogos } from "@/lib/local-logos";

// Home V04 preservada para comparação com a V05 (hero 3D anterior incluída).
export const metadata: Metadata = {
  title: "MPG Offshore · V04 (comparison)",
  robots: { index: false, follow: false },
};

export default function HomeV04() {
  const logos = localLogos();
  return (
    <main>
      <CinematicHero />
      <TwoForces />
      <IntegratedServices />
      <ProvenExperience logos={logos} />
      <PortfolioContact logos={logos} />
      <SiteFooter />
      <InquiryChip href="/products#rfq" />
    </main>
  );
}
