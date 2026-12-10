"use client";

// V05 · Capítulo 05. Portfólio de produtos, contato sob demanda e rodapé.
// O formulário não fica na página: abre num painel lateral (RequestPanel).

import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "@/content/chapters";
import { RfqBuilder } from "@/components/catalog/RfqBuilder";
import { useApp } from "@/lib/app-state";
import { V5, openRequest } from "@/content/v05";

const PRODUCTS = [
  { src: "/assets/products/mak-m32-heads.webp", ref: "MaK M32" },
  { src: "/assets/products/himsen-pistons.webp", ref: "Hyundai HiMSEN" },
  { src: "/assets/products/man-28-32-rods.webp", ref: "MAN 28/32" },
  { src: "/assets/products/imes-epm-xp-plus.webp", ref: "IMES EPM-XP plus NG" },
];

export function PortfolioV05() {
  const { lang } = useApp();
  const v = V5[lang].portfolio;
  return (
    <section id="portfolio" className="v5-pf" aria-labelledby="v5-pf-title">
      <div className="v5-pf-copy">
        <h2 id="v5-pf-title" className="v5-h2">
          {v.title[0]}
          <br />
          {v.title[1]}
        </h2>
        <p className="v5-lede">{v.lede}</p>
        <a href="/products" className="v5-btn">
          {v.cta} <span aria-hidden="true">→</span>
        </a>
        <p className="v5-meta v5-pf-origin">{v.origin}</p>
      </div>
      <ul className="v5-pf-row">
        {PRODUCTS.map((p, i) => (
          <li key={p.src} className={`v5-pf-item v5-pf-${i}`}>
            <a href="/products" className="v5-pf-link">
              <span className="v5-pf-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={`${v.items[i]} · ${p.ref}`} loading="lazy" />
              </span>
              <span className="v5-pf-name">{v.items[i]}</span>
              <span className="v5-pf-ref">{p.ref}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactV05() {
  const { lang } = useApp();
  const v = V5[lang].contact;
  return (
    <section id="contact" className="v5-contact" aria-labelledby="v5-contact-title">
      <h2 id="v5-contact-title" className="v5-contact-title">
        {v.title[0]}
        <br />
        {v.title[1]}
      </h2>
      <div className="v5-contact-side">
        <p>{v.lede}</p>
        <button type="button" className="v5-btn v5-btn-inv" onClick={() => openRequest()}>
          {v.cta}
        </button>
      </div>
    </section>
  );
}

const HREF: Record<string, string> = { "/#jv": "/#company", "/#experience": "/#experience", "/#rfq": "/#contact" };

export function FooterV05() {
  const { lang, setLang } = useApp();
  const t = CHAPTERS[lang].footer;
  return (
    <footer className="v5-foot">
      <div className="v5-foot-top">
        <div className="v5-foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/mpg-offshore-white.png" alt="MPG Offshore" className="v5-foot-mpg" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/partners/gavea-group-white.webp" alt="GAVEA GROUP" className="v5-foot-gavea" loading="lazy" />
          <p>{t.tagline}</p>
        </div>
        <nav aria-label="Footer" className="v5-foot-nav">
          {t.cols.map((c) => (
            <div key={c.t}>
              <p className="v5-foot-h">{c.t}</p>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={HREF[href] ?? href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="v5-foot-bottom">
        <p>{t.disclaimer}</p>
        <div className="v5-lang v5-lang-inv" role="group" aria-label={t.language}>
          {(["en", "pt"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l === "en" ? "English" : "Português"}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

/** Painel lateral com a jornada de solicitação de serviço (RFQ demo). */
export function RequestPanel() {
  const { lang } = useApp();
  const v = V5[lang].contact;
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const on = () => {
      back.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener("mpg:open-request", on);
    return () => window.removeEventListener("mpg:open-request", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.style.overflow = "";
      back.current?.focus?.();
    };
  }, [open]);

  return (
    <div className={`v5-drawer v5-req ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <button type="button" className="v5-drawer-scrim" tabIndex={-1} aria-label="Close" onClick={() => setOpen(false)} />
      <aside
        ref={panel}
        tabIndex={-1}
        className="v5-drawer-panel v5-req-panel"
        role="dialog"
        aria-modal="true"
        aria-label={v.panelTitle}
        data-lenis-prevent
      >
        <button type="button" className="v5-drawer-close" onClick={() => setOpen(false)}>
          {V5[lang].services.close}
        </button>
        <h3 className="v5-drawer-title">{v.panelTitle}</h3>
        <RfqBuilder only="service" embedded />
      </aside>
    </div>
  );
}
