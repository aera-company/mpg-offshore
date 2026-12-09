"use client";

// Header de /products: o mesmo header da home, já no estado claro (sem hero escura).
import Link from "next/link";
import { useApp } from "@/lib/app-state";

const T = {
  en: { nav: ["Solutions", "Products", "Company", "Contact"], quote: "Request a quote", home: "Home" },
  pt: { nav: ["Soluções", "Produtos", "Empresa", "Contato"], quote: "Solicitar cotação", home: "Início" },
} as const;
const HREF = ["/#services", "/products", "/#jv", "/#contact"];

export function ProductsHeader() {
  const { lang, setLang } = useApp();
  const t = T[lang];
  return (
    <header className="site-header header-solid fixed inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between px-[var(--gutter)]">
      <Link href="/" className="block shrink-0" aria-label={`MPG Offshore · ${t.home}`}>
        <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore" width={720} height={308} className="site-logo" />
      </Link>
      <nav className="label hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Primary">
        {t.nav.map((n, i) => (
          <a key={n} href={HREF[i]} aria-current={i === 1 ? "page" : undefined} className={`transition-colors ${i === 1 ? "!text-ink" : ""}`}>
            {n}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-5">
        <div className="label flex items-center gap-2" role="group" aria-label="Language">
          {(["en", "pt"] as const).map((l, i) => (
            <span key={l} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              <button type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className="label py-2 transition-colors">
                {l === "en" ? "EN" : "PT"}
              </button>
            </span>
          ))}
        </div>
        <span className="hidden sm:block">
          <a href="#rfq" className="cta cta-ghost cta-sm">
            {t.quote}
          </a>
        </span>
      </div>
    </header>
  );
}
