import type { Metadata } from "next";
import { ProductsHeader } from "@/components/catalog/ProductsHeader";
import { ProductExplorer } from "@/components/catalog/ProductExplorer";
import { InquiryChip, RfqBuilder } from "@/components/catalog/RfqBuilder";
import { FooterV05 } from "@/components/v05/ClosingV05";
import { V5_FONTS } from "@/lib/v05-fonts";
import "@/styles/v05.css";

export const metadata: Metadata = {
  title: "Product explorer · MPG Offshore",
  description:
    "Engine lines and component families documented by Marine Power International. Search by manufacturer or by component and build a request for quotation.",
};

// V04 · o catálogo resolve: pesquisa técnica independente, clara e funcional.
// V05: só os tokens (tipografia e cobalto) seguem o novo sistema; estrutura intacta.
export default function ProductsPage() {
  return (
    <main className={`bg-ice v5-tokens ${V5_FONTS}`}>
      <ProductsHeader />
      <ProductExplorer />
      <RfqBuilder />
      <div className="v5">
        <FooterV05 />
      </div>
      <InquiryChip />
    </main>
  );
}
