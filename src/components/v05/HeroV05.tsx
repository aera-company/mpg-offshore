"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useApp } from "@/lib/app-state";
import { V5, openRequest } from "@/content/v05";

const ThrusterScene = dynamic(() => import("./ThrusterScene").then((m) => m.ThrusterScene), { ssr: false });

export type HeadlineKey = "a" | "b";

export function HeroV05({ variant = "a" }: { variant?: HeadlineKey }) {
  const ref = useRef<HTMLElement>(null);
  const { lang, setLang } = useApp();
  const t = V5[lang];
  const title = variant === "b" ? ["Engineering", "without limits."] : t.hero.title;

  return (
    <section ref={ref} className="v5-hero" aria-label="MPG Offshore">
      <header className="v5-nav">
        <Link href="/" className="v5-nav-logo" aria-label="MPG Offshore">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/mpg-offshore-color.png" alt="MPG Offshore" width={720} height={308} />
        </Link>
        <nav className="v5-nav-links" aria-label="Main">
          <a href="#services">{t.nav.solutions}</a>
          <a href="/products">{t.nav.products}</a>
          <a href="#company">{t.nav.company}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="v5-nav-end">
          <div className="v5-lang" role="group" aria-label="Language">
            {(["en", "pt"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="v5-btn v5-btn-sm" onClick={() => openRequest()}>
            {t.nav.request}
          </button>
        </div>
      </header>

      <ThrusterScene className="v5-hero-stage" shift={0.19} scrollTarget={ref} />

      <div className="v5-hero-copy">
        <p className="v5-hero-kicker">{t.hero.kicker}</p>
        <h1 className="v5-hero-title" key={`${lang}-${variant}`}>
          <span>{title[0]}</span>
          <span>{title[1]}</span>
        </h1>
        <p className="v5-hero-sub">{t.hero.sub}</p>
        <div className="v5-hero-ctas">
          <button type="button" className="v5-btn" onClick={() => openRequest()}>
            {t.hero.cta}
          </button>
          <a href="/products" className="v5-link">
            {t.hero.products} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <footer className="v5-hero-foot">
        <p className="v5-jvline">
          <span>{t.hero.jv}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/partners/gavea-group-ink.webp" alt="GAVEA GROUP" width={1600} height={312} />
          <span className="v5-plus" aria-hidden="true">+</span>
          <span className="v5-mps">Marine Power Services</span>
        </p>
        <p className="v5-meta">{t.hero.model}</p>
      </footer>
    </section>
  );
}
