import type { Metadata } from "next";
import { ProductsHeader } from "@/components/catalog/ProductsHeader";
import { ProductExplorer } from "@/components/catalog/ProductExplorer";
import { InquiryChip, RfqBuilder } from "@/components/catalog/RfqBuilder";
import { SiteFooter } from "@/components/sections/Chapters";

export const metadata: Metadata = {
  title: "Product explorer · MPG Offshore",
  description:
    "Engine lines and component families documented by Marine Power International. Search by manufacturer or by component and build a request for quotation.",
};

// V04 · o catálogo resolve: pesquisa técnica independente, clara e funcional.
export default function ProductsPage() {
  return (
    <main className="bg-ice">
      <ProductsHeader />
      <ProductExplorer />
      <RfqBuilder />
      <SiteFooter />
      <InquiryChip />
    </main>
  );
}
