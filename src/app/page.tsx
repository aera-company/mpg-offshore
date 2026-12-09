import { CinematicHero } from "@/components/sections/CinematicHero";
import { ProductExplorer } from "@/components/catalog/ProductExplorer";
import { InquiryChip, RfqBuilder } from "@/components/catalog/RfqBuilder";
import { DiagnosticsCompare } from "@/components/sections/DiagnosticsCompare";
import {
  Closing,
  CriticalOperations,
  GlobalCapabilities,
  Industries,
  PrecisionInMotion,
  SiteFooter,
  TechnicalServices,
} from "@/components/sections/Chapters";

// Landing completa (V01): dez seções na ordem da arquitetura narrativa.
// Capítulos de história em escuro, ferramentas (03, 06, 09) em claro.
export default function Home() {
  return (
    <main>
      <CinematicHero />
      <CriticalOperations />
      <ProductExplorer />
      <PrecisionInMotion />
      <DiagnosticsCompare />
      <TechnicalServices />
      <GlobalCapabilities />
      <Industries />
      <RfqBuilder />
      <Closing />
      <SiteFooter />
      <InquiryChip />
    </main>
  );
}
