"use client";

// Header da home: transparente sobre a hero escura, vira barra clara quando a hero sai.
import { useEffect, useRef } from "react";
import { useApp } from "@/lib/app-state";

const T = {
  en: { nav: ["Solutions", "Products", "Company", "Contact"], quote: "Request a quote" },
  pt: { nav: ["Soluções", "Produtos", "Empresa", "Contato"], quote: "Solicitar cotação" },
} as const;
const HREF = ["#services", "/products", "#jv", "#contact"];

export function SiteHeader() {
  const { lang, setLang } = useApp();
  const t = T[lang];
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || !ref.current) return;
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle("header-solid", !e.isIntersecting), {
      rootMargin: "-72px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header ref={ref} className="site-header fixed inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between px-[var(--gutter)]">
      <a href="#top" className="block shrink-0" aria-label="MPG Offshore, JV GAVEA GROUP | Marine Power">
        <img src="/assets/brand/mpg-offshore-white.webp" alt="MPG Offshore" width={720} height={308} className="site-logo logo-on-dark" />
        <img src="/assets/brand/mpg-offshore-color.webp" alt="" aria-hidden width={720} height={308} className="site-logo logo-on-light" />
      </a>
      <nav className="label hidden items-center gap-6 text-titanium lg:flex xl:gap-9" aria-label="Primary">
        {t.nav.map((n, i) => (
          <a key={n} href={HREF[i]} className="transition-colors hover:text-ice">
            {n}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-5">
        <div className="label flex items-center gap-2 text-muted" role="group" aria-label="Language">
          {(["en", "pt"] as const).map((l, i) => (
            <span key={l} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              <button
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`label py-2 transition-colors ${lang === l ? "text-ice" : "hover:text-titanium"}`}
              >
                {l === "en" ? "EN" : "PT"}
              </button>
            </span>
          ))}
        </div>
        <span className="hidden sm:block">
          <a href="/products#rfq" className="cta cta-ghost cta-sm">
            {t.quote}
          </a>
        </span>
      </div>
    </header>
  );
}
