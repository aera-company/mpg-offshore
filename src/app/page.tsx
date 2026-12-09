import { CinematicHero } from "@/components/sections/CinematicHero";
import { ProductExplorer } from "@/components/catalog/ProductExplorer";
import { InquiryChip, RfqBuilder } from "@/components/catalog/RfqBuilder";
import { DiagnosticsCompare } from "@/components/sections/DiagnosticsCompare";
import {
  Closing,
  CriticalOperations,
  EngineeringInAction,
  GlobalCapabilities,
  Industries,
  IntegratedServices,
  PrecisionInMotion,
  SiteFooter,
  TwoForces,
} from "@/components/sections/Chapters";

// V03 · doze capítulos. Escuro só nos momentos de cinema (01, 04, 12);
// o resto é claro: ice, branco e mineral, com azul como acento funcional.
// 08 (cases) só aparece na prévia privada (NEXT_PUBLIC_PRIVATE_PREVIEW=1).
export default function Home() {
  return (
    <main>
      <CinematicHero />
      <CriticalOperations />
      <ProductExplorer />
      <PrecisionInMotion />
      <DiagnosticsCompare />
      <IntegratedServices />
      <TwoForces />
      <EngineeringInAction />
      <GlobalCapabilities />
      <Industries />
      <RfqBuilder />
      <Closing />
      <SiteFooter />
      <InquiryChip />
    </main>
  );
}
