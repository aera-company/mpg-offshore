import { SiteHeader } from "@/components/sections/SiteHeader";
import { DepthHero } from "@/components/sections/DepthHero";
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
// 01 hero em profundidade (CinematicHero 3D segue no código para voltar) · 02 joint venture · 03 serviços integrados · 04 experiência ·
// 05 portfólio e contato. Cases e logos de terceiros só na prévia privada.
export default function Home() {
  return (
    <main>
      <SiteHeader />
      <DepthHero />
      <TwoForces />
      <IntegratedServices />
      <ProvenExperience logos={localLogos()} />
      <PortfolioContact />
      <SiteFooter />
      <InquiryChip href="/products#rfq" />
    </main>
  );
}
