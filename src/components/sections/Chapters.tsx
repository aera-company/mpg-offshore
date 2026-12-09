"use client";

// Capítulos institucionais da V03 (light-first).
// 02 Built for critical operations · 06 Integrated engineering services ·
// 07 Two forces, one operation · 08 Engineering in action (só prévia privada) ·
// 09 Experience & capabilities · 10 Industries · 12 Closing · rodapé.
// O capítulo 04 (Precision in motion) vive em Precision.tsx.
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, type ServiceId } from "@/content/chapters";
import { CASES, CLIENTS_NAMED, OEM_REFERENCED, SHOW_CASES } from "@/content/cases";
import { useApp } from "@/lib/app-state";
import { Eyebrow, Title, rd, requestService, showService } from "@/components/sections/parts";
import { ServiceSchematic } from "@/components/sections/Schematics";

export { PrecisionInMotion } from "@/components/sections/Precision";

function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

function SourceNote({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`mt-10 text-[12px] leading-relaxed ${dark ? "text-muted" : "text-ink-3"}`}>{children}</p>;
}

/* ------------------------------------------------------------------ 02 */
export function CriticalOperations() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].about;
  return (
    <section id="about" className="bg-ice text-ink" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-24 pt-28 md:pb-32 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="about-title" light className="text-[clamp(40px,6vw,104px)]" />
          </div>
          <div className="flex flex-col justify-end md:col-span-4">
            <p data-reveal style={rd(2)} className="lede text-ink">
              {t.lede}
            </p>
            <p data-reveal style={rd(3)} className="mt-6 text-[15px] leading-relaxed text-ink-2">
              {t.body}
            </p>
          </div>
        </div>

        <ul className="mt-20 grid gap-x-8 md:mt-28 md:grid-cols-3">
          {t.territories.map((x, i) => (
            <li key={x.n} data-reveal style={rd(i, 110)} className="border-t border-ink">
              <a
                href={x.href}
                onClick={(e) => {
                  if ("service" in x && x.service) {
                    e.preventDefault();
                    showService(x.service);
                  }
                }}
                className="group flex h-full flex-col gap-4 pb-10 pt-6 md:pb-4"
              >
                <span className="eyebrow">
                  <b>{x.n}</b>
                </span>
                <span className="display text-[clamp(28px,2.6vw,42px)] text-ink transition-colors group-hover:text-electric">{x.t}</span>
                <span className="max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{x.b}</span>
                <span className="mt-auto flex items-center gap-2 pt-4 text-[14px] font-medium text-electric">
                  {x.cta}
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <SourceNote>{t.source}</SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 06 */
export function IntegratedServices() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].services;
  const [active, setActive] = useState<ServiceId>("propulsion");
  const tabsRef = useRef<HTMLDivElement>(null);
  const item = t.items.find((x) => x.id === active)!;

  // outras seções (territórios, indústrias) abrem uma aba específica
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<{ service: ServiceId }>).detail?.service;
      if (id) setActive(id);
    };
    window.addEventListener("mpg:service", on);
    return () => window.removeEventListener("mpg:service", on);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = t.items.findIndex((x) => x.id === active);
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + t.items.length) % t.items.length;
    setActive(t.items[n].id);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[n]?.focus();
  };

  return (
    <section id="services" className="bg-white text-ink" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="services-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-4">
            {t.lede}
          </p>
        </div>

        <div ref={tabsRef} role="tablist" aria-label={t.eyebrow[1]} className="svc-tabs mt-14" onKeyDown={onKey}>
          {t.items.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`svc-tab-${x.id}`}
              aria-selected={active === x.id}
              aria-controls="svc-panel"
              tabIndex={active === x.id ? 0 : -1}
              onClick={() => setActive(x.id)}
              className="svc-tab"
            >
              <span>{x.n}</span>
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <div key={item.id} id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${item.id}`} className="svc-panel mt-10 grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="plate aspect-[4/3] bg-mist">
              <ServiceSchematic id={item.id} lang={lang} />
            </div>
            <figcaption className="mt-3 text-[12px] text-ink-3">{t.figureNote}</figcaption>
          </figure>

          <div className="flex flex-col lg:col-span-5">
            <p className="text-[13px] text-ink-3">
              {t.providerLabel} <span className="font-medium text-ink">{item.provider}</span>
            </p>
            <h3 className="display mt-4 text-[clamp(32px,3.2vw,54px)] text-ink">{item.title}</h3>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">{item.body}</p>

            <p className="eyebrow mt-9 text-ink-3">{t.highlightsLabel}</p>
            <ul className="mt-3 border-t border-rule">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-baseline gap-3 border-b border-rule py-3.5 text-[15px] text-ink">
                  <span aria-hidden className="h-[6px] w-[6px] shrink-0 translate-y-[-2px] rounded-full bg-electric" />
                  {h}
                </li>
              ))}
            </ul>

            <details className="scope mt-6 border-b border-rule pb-1">
              <summary className="flex items-center justify-between py-3 text-[15px] font-medium text-ink">
                <span>
                  {t.scopeLabel} <span className="text-ink-3">({item.scope.length})</span>
                </span>
                <span aria-hidden className="scope-sign ml-auto text-[22px] font-light leading-none text-electric">
                  +
                </span>
              </summary>
              <ul className="grid gap-x-6 pb-4 pt-1 sm:grid-cols-2">
                {item.scope.map((s) => (
                  <li key={s} className="py-1.5 text-[14px] leading-snug text-ink-2">
                    {s}
                  </li>
                ))}
              </ul>
            </details>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button type="button" onClick={() => requestService(item.id)} className="cta cta-primary">
                {t.cta}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </button>
              <span className="text-[12px] text-ink-3">Gávea · {item.page}</span>
            </div>
          </div>
        </div>
        <SourceNote>{t.source}</SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 07 */
export function TwoForces() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].jv;
  const L = t.gavea.items.length;
  const R = t.mps.items.length;
  const H = 420;
  const ly = (i: number) => (H / L) * (i + 0.5);
  const ry = (i: number) => (H / R) * (i + 0.5);

  return (
    <section id="jv" className="bg-mineral text-ink" aria-labelledby="jv-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="jv-title" light className="text-[clamp(44px,6.4vw,112px)]" />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-5">
            {t.lede}
          </p>
        </div>

        {/* grade 3×2: cabeçalhos em cima, listas e linhas embaixo; no celular vira coluna única */}
        <div className="mt-16 grid gap-x-0 gap-y-6 md:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(240px,420px)_minmax(0,1fr)]">
          <div data-reveal className="order-1 lg:order-none">
            <p className="text-[13px] text-ink-3 lg:text-right">{t.gavea.role}</p>
            <h3 className="display mt-2 text-[clamp(28px,2.4vw,40px)] text-ink lg:text-right">{t.gavea.name}</h3>
          </div>
          <div aria-hidden className="hidden lg:block" />
          <div data-reveal style={rd(1)} className="order-3 mt-6 lg:order-none lg:mt-0">
            <p className="text-[13px] text-ink-3">{t.mps.role}</p>
            <h3 className="display mt-2 text-[clamp(28px,2.4vw,40px)] text-ink">{t.mps.name}</h3>
          </div>

          <ul data-reveal className="order-2 border-t border-ink lg:order-none">
            {t.gavea.items.map((x) => (
              <li key={x} className="flex items-center border-b border-rule text-[16px] text-ink lg:justify-end" style={{ height: `${H / L}px` }}>
                {x}
              </li>
            ))}
          </ul>

          {/* linhas que convergem para a MPG */}
          <div className="relative hidden lg:block" style={{ height: `${H}px` }}>
            <svg data-reveal className="jv-lines absolute inset-0 h-full w-full" viewBox={`0 0 400 ${H}`} preserveAspectRatio="none" fill="none" aria-hidden>
              {t.gavea.items.map((_, i) => (
                <path key={`g${i}`} pathLength={1} style={rd(i, 70)} d={`M0 ${ly(i)} C 130 ${ly(i)}, 120 ${H / 2}, 200 ${H / 2}`} stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              ))}
              {t.mps.items.map((_, i) => (
                <path key={`m${i}`} pathLength={1} style={rd(i, 70)} d={`M400 ${ry(i)} C 270 ${ry(i)}, 280 ${H / 2}, 200 ${H / 2}`} stroke="var(--electric)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 grid h-[132px] w-[132px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink bg-ice">
              <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore" width={720} height={308} className="h-auto w-[96px]" />
            </div>
          </div>

          <ul data-reveal style={rd(1)} className="order-4 border-t border-electric lg:order-none">
            {t.mps.items.map((x) => (
              <li key={x} className="flex items-center border-b border-rule text-[16px] text-ink" style={{ height: `${H / R}px` }}>
                {x}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="mx-auto mt-16 max-w-[760px] border-t border-ink pt-8 text-center md:mt-20">
          <p className="text-[13px] text-ink-3">{t.mpg.role}</p>
          <p className="display mt-3 text-[clamp(26px,2.6vw,44px)] text-ink">{t.mpg.body}</p>
        </div>
        <SourceNote>{t.source}</SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 08 */
// Só existe na prévia privada (NEXT_PUBLIC_PRIVATE_PREVIEW=1). Produção: nada.
export function EngineeringInAction() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].cases;
  if (!SHOW_CASES) return null;
  const featured = CASES.filter((c) => c.featured);
  const rest = CASES.filter((c) => !c.featured);
  return (
    <section id="cases" className="bg-ice text-ink" aria-labelledby="cases-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <p className="mb-10 inline-flex items-center gap-3 rounded-[3px] border border-electric/40 bg-white px-4 py-2 text-[13px] text-ink">
          <span className="h-2 w-2 rounded-full bg-electric" aria-hidden />
          {t.preview}
        </p>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="cases-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-5">
            {t.lede}
          </p>
        </div>

        <p className="eyebrow mt-16 text-ink-3">{t.featured}</p>
        <ol className="mt-4 grid gap-x-8 md:grid-cols-3">
          {featured.map((c, i) => (
            <li key={c.id} data-reveal style={rd(i, 110)} className="case-feature">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                </span>
                <span className="text-[13px] text-ink-3">{c.sector[lang]}</span>
              </div>
              <h3 className="display text-[clamp(34px,3.4vw,58px)] text-ink">{c.client}</h3>
              <p className="max-w-[34ch] text-[17px] leading-relaxed text-ink-2">{c.scope[lang]}</p>
              {c.equipment && (
                <p>
                  <span className="inline-flex h-8 items-center rounded-[3px] bg-white px-3 font-mono text-[12px] text-ink">{c.equipment}</span>
                </p>
              )}
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-rule pt-4 text-[13px]">
                <dt className="text-ink-3">{t.executed}</dt>
                <dd className="text-ink">{t.executedValue}</dd>
                <dt className="text-ink-3">Source</dt>
                <dd className="text-ink">Gávea · p.{c.source.page}</dd>
              </dl>
            </li>
          ))}
        </ol>

        <p className="eyebrow mt-16 text-ink-3">{t.index}</p>
        <ul className="mt-4 border-t border-ink">
          {rest.map((c) => (
            <li key={c.id} className="grid gap-2 border-b border-rule py-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_minmax(0,6fr)] md:gap-8">
              <span className="text-[19px] font-medium tracking-[-0.01em] text-ink">{c.client}</span>
              <span className="text-[14px] text-ink-3">{c.sector[lang]}</span>
              <span className="text-[15px] text-ink-2">{c.scope[lang]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-ink-3">{t.clientsTitle}</p>
            <p className="mt-4 text-[17px] leading-[1.9] text-ink">{CLIENTS_NAMED.join("  ·  ")}</p>
          </div>
          <div>
            <p className="eyebrow text-ink-3">{t.oemTitle}</p>
            <p className="mt-4 text-[17px] leading-[1.9] text-ink">{OEM_REFERENCED.join("  ·  ")}</p>
            <p className="mt-2 text-[13px] text-ink-3">{t.oemNote}</p>
          </div>
        </div>
        <SourceNote>
          {t.photos} {t.source}
        </SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 09 */
export function GlobalCapabilities() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].global;
  return (
    <section id="global" className="bg-white text-ink" aria-labelledby="global-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="global-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-5">
            {t.lede}
          </p>
        </div>

        {/* Marine Power Services */}
        <div className="mt-16 grid gap-10 border-t border-ink pt-8 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-ink">{t.mpsLabel}</p>
            <p data-reveal className="display mt-6 text-[clamp(96px,13vw,220px)] text-ink" style={{ lineHeight: 0.82, letterSpacing: "-0.06em" }}>
              {t.years}
            </p>
            <p className="mt-4 max-w-[26ch] text-[15px] leading-snug text-ink-2">{t.yearsLabel}</p>
          </div>
          <div className="flex flex-col justify-end lg:col-span-8">
            <ol className="tl">
              {t.timeline.map((x, i) => (
                <li key={x.y} data-reveal style={rd(i, 90)}>
                  <p className="text-[clamp(26px,2.2vw,36px)] font-medium tracking-[-0.03em] text-ink">{x.y}</p>
                  <p className="mt-1 text-[14px] leading-snug text-ink-2">{x.t}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14">
              <p className="text-[13px] text-ink-3">{t.equipmentTitle}</p>
              <ul className="mt-3 flex flex-wrap border-t border-rule">
                {t.equipment.map((x) => (
                  <li key={x} className="border-b border-rule py-3 pr-8 text-[20px] font-medium tracking-[-0.02em] text-ink">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-[12px] text-ink-3">{t.mpsSource}</p>
          </div>
        </div>

        {/* Marine Power International: bloco separado, números atribuídos */}
        <div data-reveal className="mt-20 rounded-[4px] bg-mist p-6 md:mt-28 md:p-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-ink">{t.mpiLabel}</p>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{t.mpiIntro}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-8 lg:grid-cols-4">
              {t.mpiFigures.map((f) => (
                <div key={f.l} className="border-t border-ink pt-4">
                  <dd className="text-[clamp(34px,3.4vw,56px)] font-medium leading-none tracking-[-0.04em] text-ink">{f.big}</dd>
                  <dt className="mt-3 text-[13px] leading-snug text-ink-2">{f.l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <ul className="mt-10 grid gap-x-8 border-t border-rule pt-6 text-[14px] text-ink-2 md:grid-cols-3">
            {t.mpiFacts.map((f) => (
              <li key={f} className="py-1.5">
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[12px] text-ink-3">{t.mpiSource}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 10 */
export function Industries() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].industries;
  const svc = CHAPTERS[lang].services.items;
  return (
    <section id="industries" className="bg-ice text-ink" aria-labelledby="industries-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
        <Title lines={t.title} id="industries-title" light />

        <ol className="mt-16 grid gap-20 md:mt-24 md:gap-28">
          {t.items.map((it, i) => (
            <li key={it.t} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div data-reveal className={`plate aspect-[16/10] lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                <picture>
                  <source type="image/avif" srcSet={`/assets/industry/${it.img}-800.avif 800w, /assets/industry/${it.img}-1600.avif 1600w`} sizes="(min-width: 1024px) 58vw, 100vw" />
                  <img src={`/assets/industry/${it.img}-800.webp`} alt="" loading="lazy" decoding="async" />
                </picture>
              </div>
              <div data-reveal style={rd(1)} className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <span className="eyebrow">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                </span>
                <h3 className="display mt-4 text-[clamp(36px,3.8vw,64px)] text-ink">{it.t}</h3>
                <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">{it.b}</p>
                <p className="mt-8 text-[13px] text-ink-3">{t.services}</p>
                <ul className="mt-3 border-t border-rule">
                  {it.services.map((s) => (
                    <li key={s}>
                      <button type="button" onClick={() => showService(s)} className="group flex w-full items-center justify-between border-b border-rule py-3 text-left text-[15px] text-ink transition-colors hover:text-electric">
                        {svc.find((x) => x.id === s)!.name}
                        <Arrow />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <SourceNote>{t.concept}</SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 12 */
export function Closing() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].closing;
  return (
    <section id="closing" className="relative overflow-hidden bg-black text-ice" aria-labelledby="closing-title">
      <picture>
        <source media="(max-aspect-ratio: 9/10)" type="image/avif" srcSet="/assets/hero/h07-750.avif 750w, /assets/hero/h07-1125.avif 1125w" sizes="100vw" />
        <source type="image/avif" srcSet="/assets/hero/h03-1600.avif 1600w, /assets/hero/h03-2560.avif 2560w" sizes="100vw" />
        <img src="/assets/hero/h03-1600.webp" alt="" loading="lazy" decoding="async" className="closing-photo" />
      </picture>
      <div aria-hidden className="hero-vignette absolute inset-0" />
      <div className="relative mx-auto flex min-h-[92svh] max-w-[1680px] flex-col justify-end px-[var(--gutter)] pb-20 pt-40 md:pb-28">
        <h2 data-reveal id="closing-title" className="display-x max-w-[14ch] text-[clamp(48px,7.8vw,148px)] text-ice md:max-w-[58%]">
          {t.title[0]} {t.title[1]}
          <span className="text-electric">.</span>
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#products" className="cta cta-primary">
            {t.products}
            <span className="arrow" aria-hidden>
              →
            </span>
          </a>
          <button type="button" onClick={() => requestService()} className="cta cta-ghost">
            {t.service}
          </button>
          <button type="button" onClick={() => requestService(undefined, t.specialistNeed)} className="cta cta-ghost">
            {t.specialist}
          </button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- footer */
export function SiteFooter() {
  const { lang, setLang } = useApp();
  const t = CHAPTERS[lang].footer;
  return (
    <footer id="contact" className="footer-light bg-white px-[var(--gutter)] pb-10 pt-16 text-ink md:pt-20">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore, JV Gavea | Marine Power" width={720} height={308} loading="lazy" className="h-[72px] w-auto" />
            <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{t.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {t.cols.map((c) => (
              <div key={c.t}>
                <p className="text-[13px] font-medium text-ink">{c.t}</p>
                <ul className="mt-4 grid gap-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-[14px] transition-colors">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 grid gap-6 border-t border-rule pt-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-8">
            <p className="max-w-[80ch] text-[12px] leading-relaxed text-ink-3">{t.disclaimer}</p>
            <p className="mt-2 text-[12px] text-ink-3">{t.preview}</p>
          </div>
          <div className="flex items-center gap-3 text-[13px] md:col-span-4 md:justify-end" role="group" aria-label={t.language}>
            {(["en", "pt"] as const).map((l, i) => (
              <span key={l} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-ink-3">
                    /
                  </span>
                )}
                <button type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className={`py-2 ${lang === l ? "font-medium text-ink" : "text-ink-3 hover:text-ink"}`}>
                  {l === "en" ? "English" : "Português"}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
