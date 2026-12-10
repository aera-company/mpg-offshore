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

// V04 · a home vende: cinco capítulos. O catálogo resolve: /products.
// 01 hero · 02 joint venture · 03 serviços integrados · 04 experiência ·
// 05 portfólio e contato. Cases e logos de terceiros só na prévia privada.
export default function Home() {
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
