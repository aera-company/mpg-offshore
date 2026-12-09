"use client";

// Home V04 · cinco capítulos (a hero vive em CinematicHero.tsx):
// 02 Two forces, one operation · 03 Integrated services · 04 Proven experience ·
// 05 Product portfolio & contact · rodapé. Catálogo, RFQ de peças e IMES vivem em /products.
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, type ServiceId } from "@/content/chapters";
import { CASES, CLIENTS_NAMED, REFERENCES_ON, SHOW_CASES } from "@/content/cases";
import { useApp } from "@/lib/app-state";
import { Detail, Eyebrow, Title, rd, requestService } from "@/components/sections/parts";
import { families, slug } from "@/lib/catalog";
import { RfqBuilder } from "@/components/catalog/RfqBuilder";
import { ServiceSchematic } from "@/components/sections/Schematics";


function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

/** Cena editorial gerada (rotulada como ilustrativa onde aparece). */
function Scene({ name, alt, priority = false, className = "" }: { name: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/assets/scenes/${name}-900.avif 900w, /assets/scenes/${name}-1800.avif 1800w`} sizes="(min-width: 1024px) 90vw, 100vw" />
      <img
        src={`/assets/scenes/${name}-900.webp`}
        srcSet={`/assets/scenes/${name}-900.webp 900w, /assets/scenes/${name}-1800.webp 1800w`}
        sizes="(min-width: 1024px) 90vw, 100vw"
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    </picture>
  );
}

function SourceNote({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`mt-10 text-[12px] leading-relaxed ${dark ? "text-muted" : "text-ink-3"}`}>{children}</p>;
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

        <div key={item.id} id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${item.id}`} className="svc-panel mt-8">
          {/* foto grande da cena + o desenho técnico se montando por cima */}
          <figure>
            <div className="plate svc-photo">
              <Scene name={item.id} alt="" priority={false} />
              <span className="photo-tag">{t.figureTag}</span>
              <div className="svc-inset" aria-hidden>
                <ServiceSchematic id={item.id} lang={lang} />
              </div>
            </div>
            <figcaption className="mt-3 text-[12px] text-ink-3">{t.figureNote}</figcaption>
          </figure>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] text-ink-3">
                {t.providerLabel} <span className="font-medium text-ink">{item.provider}</span>
              </p>
              <h3 className="display mt-4 text-[clamp(32px,3.2vw,54px)] text-ink">{item.title}</h3>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">{item.body}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button type="button" onClick={() => requestService(item.id)} className="cta cta-primary">
                  {t.cta}
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </button>
                <span className="text-[12px] text-ink-3">Gávea · {item.page}</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-ink-3">{t.highlightsLabel}</p>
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
                  {item.scope.map((x) => (
                    <li key={x} className="py-1.5 text-[14px] leading-snug text-ink-2">
                      {x}
                    </li>
                  ))}
                </ul>
              </details>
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

        {/* as duas forças em imagem: infraestrutura (Gávea) e engenharia (MPS) */}
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
          {(
            [
              ["jv-gavea", t.gavea.role],
              ["jv-mps", t.mps.role],
            ] as const
          ).map(([img, role], i) => (
            <figure key={img} data-reveal style={rd(i, 120)}>
              <div className="plate relative aspect-[4/3] bg-black md:aspect-[16/11]">
                <Scene name={img} alt="" />
                <span className="photo-tag">{CHAPTERS[lang].services.figureTag}</span>
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-[19px] font-medium tracking-[-0.01em] text-ink">{i === 0 ? t.gavea.name : t.mps.name}</span>
                <span className="text-[14px] text-ink-3">{role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* grade 3×2: cabeçalhos em cima, listas e linhas embaixo; no celular vira coluna única */}
        <div className="mt-16 grid gap-x-0 gap-y-6 md:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(240px,420px)_minmax(0,1fr)]">
          <div data-reveal className="order-1 lg:order-none">
            <p className="text-[13px] text-ink-3 lg:text-right">{t.gavea.role}</p>
            <h3 className="mt-3 flex lg:justify-end">
              <img src="/assets/brand/partners/gavea-group-ink.webp" alt={t.gavea.name} width={1600} height={312} loading="lazy" className="h-[26px] w-auto md:h-[30px]" />
            </h3>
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

/* ------------------------------------------------------------------ 04 */
/** Logos de terceiros encontrados no disco (só existem localmente; a página
 *  só os usa na prévia privada). Chave: nome normalizado sem hífens. */
export type LocalLogos = { clients: Record<string, string>; manufacturers: Record<string, string> };

const PRIVATE = process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === "1";
const LOGOS_ON = REFERENCES_ON;
const key = (s: string) => slug(s).replace(/-/g, "");
function findLogo(map: Record<string, string>, name: string) {
  const k = key(name);
  const hit = Object.keys(map).find((f) => k === f || k.startsWith(f) || f.startsWith(k));
  return hit ? map[hit] : undefined;
}

function LogoCell({ name, src }: { name: string; src?: string }) {
  return (
    <li className="logo-cell">
      {LOGOS_ON && src ? (
        // logo oficial, só redimensionado; caixa fixa equilibra largos e altos
        <img src={src} alt={name} loading="lazy" decoding="async" />
      ) : (
        <span className="logo-word">{name}</span>
      )}
    </li>
  );
}

export function ProvenExperience({ logos }: { logos: LocalLogos }) {
  const { lang } = useApp();
  const t = CHAPTERS[lang].experience;
  const g = CHAPTERS[lang].global;
  const c = CHAPTERS[lang].cases;
  const featured = CASES.filter((x) => x.featured);
  const others = CASES.filter((x) => !x.featured);

  return (
    <section id="experience" className="bg-ice text-ink" aria-labelledby="experience-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        {PRIVATE && SHOW_CASES && (
          <p className="mb-10 inline-flex items-center gap-3 rounded-[3px] border border-electric/40 bg-white px-4 py-2 text-[13px] text-ink">
            <span className="h-2 w-2 rounded-full bg-electric" aria-hidden />
            {c.preview}
          </p>
        )}
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="experience-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-5">
            {t.lede}
          </p>
        </div>

        {/* 15+ e linha do tempo da MPS */}
        <div className="mt-16 grid gap-10 border-t border-ink pt-8 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-ink">{t.mpsLabel}</p>
            <p data-reveal className="display mt-4 text-[clamp(88px,11vw,180px)] text-ink" style={{ lineHeight: 0.82, letterSpacing: "-0.06em" }}>
              15+
            </p>
            <p className="mt-3 max-w-[26ch] text-[15px] leading-snug text-ink-2">{t.yearsLabel}</p>
          </div>
          <ol className="tl self-end lg:col-span-8">
            {g.timeline.map((x, i) => (
              <li key={x.y} data-reveal style={rd(i, 90)}>
                <p className="text-[clamp(26px,2.2vw,36px)] font-medium tracking-[-0.03em] text-ink">{x.y}</p>
                <p className="mt-1 text-[14px] leading-snug text-ink-2">{x.t}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* clientes e projetos: nomes só na prévia privada */}
        <div className="mt-20 md:mt-28">
          <p className="eyebrow text-ink-3">{t.clientsTitle}</p>
          {SHOW_CASES ? (
            <>
              <ol className="mt-4 grid gap-x-8 md:grid-cols-3">
                {featured.map((x, i) => (
                  <li key={x.id} data-reveal style={rd(i, 110)} className="case-feature">
                    <div className="flex items-baseline justify-between">
                      <span className="eyebrow">
                        <b>{String(i + 1).padStart(2, "0")}</b>
                      </span>
                      <span className="text-[13px] text-ink-3">{x.sector[lang]}</span>
                    </div>
                    <h3 className="display text-[clamp(30px,2.8vw,46px)] text-ink">{x.client}</h3>
                    <p className="max-w-[34ch] text-[16px] leading-relaxed text-ink-2">{x.scope[lang]}</p>
                    {x.equipment && (
                      <p>
                        <span className="inline-flex h-8 items-center rounded-[3px] bg-white px-3 font-mono text-[12px] text-ink">{x.equipment}</span>
                      </p>
                    )}
                    <p className="border-t border-rule pt-3 text-[13px] text-ink-3">
                      {c.executed}: <span className="text-ink">{c.executedValue}</span>
                    </p>
                  </li>
                ))}
              </ol>
              <ul className="logo-wall mt-10">
                {CLIENTS_NAMED.map((n) => (
                  <LogoCell key={n} name={n} src={findLogo(logos.clients, n)} />
                ))}
              </ul>
              {others.length > 0 && (
                <p className="mt-4 text-[13px] text-ink-3">
                  {t.others}: {others.map((x) => x.client).join(" · ")}
                </p>
              )}
            </>
          ) : (
            <p className="mt-4 max-w-[62ch] border-l-2 border-electric pl-4 text-[16px] leading-relaxed text-ink-2">{t.clientsPublic}</p>
          )}
        </div>

        {/* fabricantes de referência */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="eyebrow text-ink-3">{t.equipTitle}</p>
            <p className="text-[13px] text-ink-3">{t.equipNote}</p>
          </div>
          <ul className="logo-wall mt-4">
            {t.equipment.map((n) => (
              <LogoCell key={n} name={n} src={findLogo(logos.manufacturers, n)} />
            ))}
          </ul>
        </div>

        {/* parceiros da JV: as únicas marcas usadas como marca */}
        <div className="mt-16 grid gap-6 md:grid-cols-12 md:items-center">
          <p className="eyebrow text-ink-3 md:col-span-3">{t.partnersTitle}</p>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-6 md:col-span-9">
            <li>
              <img src="/assets/brand/partners/gavea-group-ink.webp" alt="Gávea Group" width={1600} height={312} loading="lazy" className="h-[22px] w-auto" />
            </li>
            <li className="text-[19px] font-medium tracking-[-0.01em] text-ink">Marine Power Services</li>
            <li>
              <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore" width={720} height={308} loading="lazy" className="h-[44px] w-auto" />
            </li>
          </ul>
        </div>
        <SourceNote>
          {SHOW_CASES ? `${c.photos} ` : ""}
          {t.source}
        </SourceNote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 05 */
const QUICK_BRANDS = ["Wärtsilä", "MAN", "MaK", "Hyundai HiMSEN", "Yanmar", "IMES"];
const QUICK_FAMILIES = ["heads", "pistons", "fuel", "bearings", "turbo", "analyzers"];
const FIGS = [
  { name: "detail-rings", label: { en: "Piston rings", pt: "Anéis de pistão" } },
  { name: "detail-rod", label: { en: "Connecting rod", pt: "Biela" } },
  { name: "detail-bigend", label: { en: "Big end", pt: "Cabeça da biela" } },
];

export function PortfolioContact() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].portfolio;
  const fam = (id: string) => families.find((f) => f.id === id)!.label[lang];
  return (
    <section id="portfolio" className="bg-white text-ink" aria-labelledby="portfolio-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-20 pt-24 md:pt-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-6">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="portfolio-title" light className="text-[clamp(44px,5.8vw,104px)]" />
            <p data-reveal style={rd(2)} className="lede mt-8 max-w-[44ch] text-ink-2">
              {t.lede}
            </p>
            <p className="mt-4 text-[13px] text-ink-3">{t.origin}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="/products" className="cta cta-primary">
                {t.products}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </a>
              <button type="button" onClick={() => requestService(undefined, t.specialistNeed)} className="cta cta-line">
                {t.specialist}
              </button>
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-[13px] text-ink-3">{t.byBrand}</p>
                <ul className="mt-3 border-t border-rule">
                  {QUICK_BRANDS.map((b) => (
                    <li key={b}>
                      <a href={`/products?brand=${slug(b)}`} className="group flex items-center justify-between border-b border-rule py-3 text-[15px] text-ink transition-colors hover:text-electric">
                        {b}
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[13px] text-ink-3">{t.byFamily}</p>
                <ul className="mt-3 border-t border-rule">
                  {QUICK_FAMILIES.map((f) => (
                    <li key={f}>
                      <a href={`/products?view=family&family=${f}`} className="group flex items-center justify-between border-b border-rule py-3 text-[15px] text-ink transition-colors hover:text-electric">
                        {fam(f)}
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* composição de engenharia: três detalhes em grade técnica */}
          <figure className="lg:col-span-6">
            <div className="portfolio-grid">
              {FIGS.map((f, i) => (
                <div key={f.name} data-reveal style={rd(i, 120)} className={`plate relative bg-black ${i === 0 ? "portfolio-a" : ""}`}>
                  <Detail name={f.name} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="portfolio-tag">
                    <b>0{i + 1}</b> {f.label[lang]}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-[12px] text-ink-3">{t.figure}</figcaption>
          </figure>
        </div>

        {/* jornada compacta de serviço (peças ficam em /products) */}
        <div className="mt-24 rounded-[4px] bg-ice p-6 md:mt-32 md:p-12">
          <div className="grid gap-6 border-b border-rule pb-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-ink-3">{t.requestEyebrow}</p>
              <h2 className="display mt-5 text-[clamp(38px,4.4vw,72px)] text-ink">
                {t.requestTitle[0]}
                <br />
                <span className="text-ink-3">{t.requestTitle[1]}</span>
              </h2>
            </div>
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink-2 md:col-span-5">{t.requestLede}</p>
          </div>
          <div className="mt-10">
            <RfqBuilder only="service" embedded />
          </div>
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
            <div className="flex items-center gap-8">
              <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore, JV Gavea | Marine Power" width={720} height={308} loading="lazy" className="h-[72px] w-auto" />
              <span aria-hidden className="h-10 w-px bg-rule" />
              <img src="/assets/brand/partners/gavea-group-ink.webp" alt="Gávea Group" width={1600} height={312} loading="lazy" className="h-[18px] w-auto" />
            </div>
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
