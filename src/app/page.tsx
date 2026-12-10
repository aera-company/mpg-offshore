import { HeroV05 } from "@/components/v05/HeroV05";
import { JointVentureV05 } from "@/components/v05/JointVentureV05";
import { ServicesShowcase } from "@/components/v05/ServicesShowcase";
import { ExperienceV05 } from "@/components/v05/ExperienceV05";
import { ContactV05, FooterV05, PortfolioV05, RequestPanel } from "@/components/v05/ClosingV05";
import { V5_FONTS } from "@/lib/v05-fonts";
import "@/styles/v05.css";

// V05 · "Precision without compromise". A home vende, o catálogo (/products) resolve.
// 01 hero · 02 joint venture · 03 serviços integrados · 04 experiência ·
// 05 portfólio, contato e rodapé. A home V04 segue em /v04 para comparação.
export default function Home() {
  return (
    <main className={`v5 ${V5_FONTS}`}>
      <HeroV05 />
      <JointVentureV05 />
      <ServicesShowcase />
      <ExperienceV05 />
      <PortfolioV05 />
      <ContactV05 />
      <FooterV05 />
      <RequestPanel />
    </main>
  );
}
