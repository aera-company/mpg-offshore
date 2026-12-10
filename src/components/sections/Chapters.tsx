"use client";

// Home V04 · cinco capítulos (a hero vive em CinematicHero.tsx):
// 02 Two forces, one operation · 03 Integrated services · 04 Proven experience ·
// 05 Product portfolio & contact · rodapé. Catálogo, RFQ de peças e IMES vivem em /products.
import { useEffect } from "react";
import { CHAPTERS, type ServiceId } from "@/content/chapters";
import { CASES, CLIENTS_NAMED, REFERENCES_ON, SHOW_CASES } from "@/content/cases";
import { useApp } from "@/lib/app-state";
import { Eyebrow, Title, rd, requestService } from "@/components/sections/parts";
import { families, slug } from "@/lib/catalog";
import { RfqBuilder } from "@/components/catalog/RfqBuilder";
import { PortfolioReel } from "@/components/sections/PortfolioReel";
import { ServiceIcon } from "@/components/sections/ServiceIcons";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";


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


/* ------------------------------------------------------------------ 06 */
export function IntegratedServices() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].services;

  // outras seções podem pedir um serviço: rola até o painel dele
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<{ service: ServiceId }>).detail?.service;
      if (id) document.getElementById(`svc-${id}`)?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("mpg:service", on);
    return () => window.removeEventListener("mpg:service", on);
  }, []);

  return (
    <section id="services" className="bg-white text-ink" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-16 pt-24 md:pb-24 md:pt-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="services-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-4">
            {t.lede}
          </p>
        </div>
      </div>

      {/* um painel por serviço, cada um com a sua cor; grudam no topo e o
          próximo sobe por cima (ref. petesena.com, seção 3) */}
      <div className="svc-stack">
        {t.items.map((item) => (
          <article key={item.id} id={`svc-${item.id}`} className={`svc-card svc-${item.id}`} aria-labelledby={`svc-h-${item.id}`}>
            <div className="mx-auto grid h-full max-w-[1680px] gap-8 px-[var(--gutter)] py-10 md:py-14 lg:grid-cols-12 lg:gap-10">
              <div className="flex min-w-0 flex-col lg:col-span-6">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="svc-n">{item.n}</p>
                    <h3 id={`svc-h-${item.id}`} className="svc-name">
                      {item.name}
                    </h3>
                  </div>
                  <span className="svc-glyph" data-reveal aria-hidden>
                    <ServiceIcon id={item.id} />
                  </span>
                </div>
                <div className="plate svc-shot mt-6 md:mt-8">
                  <Scene name={item.id} alt="" />
                </div>
              </div>

              <div className="flex min-w-0 flex-col lg:col-span-5 lg:col-start-8">
                <p className="svc-title">{item.title}</p>
                <p className="svc-body mt-4">{item.body}</p>
                <p className="mt-5 text-[13px] svc-mute">
                  {t.providerLabel} <span className="font-medium">{item.provider}</span>
                </p>

                <p className="mt-8 text-[13px] svc-mute">{t.highlightsLabel}</p>
                <ul className="svc-list mt-2">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <details className="scope svc-scope mt-1">
                  <summary className="flex items-center justify-between py-3 text-[15px] font-medium">
                    <span>
                      {t.scopeLabel} <span className="svc-mute">({item.scope.length})</span>
                    </span>
                    <span aria-hidden className="scope-sign ml-auto text-[22px] font-light leading-none">
                      +
                    </span>
                  </summary>
                  <ul className="grid gap-x-6 pb-3 pt-1 sm:grid-cols-2">
                    {item.scope.map((x) => (
                      <li key={x} className="svc-mute py-1 text-[14px] leading-snug">
                        {x}
                      </li>
                    ))}
                  </ul>
                </details>

                <button type="button" onClick={() => requestService(item.id)} className="svc-pill mt-8 lg:mt-auto">
                  {t.cta}
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 */
// Só o título e o texto da joint venture; as palavras se acendem com o scroll.
export function TwoForces() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].jv;
  return (
    <section id="jv" className="bg-white text-ink" aria-labelledby="jv-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-32 pt-28 md:pb-48 md:pt-44">
        <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
        <Title lines={t.title} id="jv-title" light className="text-[clamp(44px,6.4vw,112px)]" />
        <ScrollRevealText key={lang} body={t.story} className="jv-story mt-14 md:mt-24" from="#c9cfd6" to="var(--ink)" />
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

        {/* parceiros da JV: as únicas marcas usadas como marca */}
        <div className="mt-16 grid gap-6 md:grid-cols-12 md:items-center">
          <p className="eyebrow text-ink-3 md:col-span-3">{t.partnersTitle}</p>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-6 md:col-span-9">
            <li>
              <img src="/assets/brand/partners/gavea-group-ink.webp" alt="GAVEA GROUP" width={1600} height={312} loading="lazy" className="h-[22px] w-auto" />
            </li>
            <li className="text-[19px] font-medium tracking-[-0.01em] text-ink">Marine Power Services</li>
            <li>
              <img src="/assets/brand/mpg-offshore-color.webp" alt="MPG Offshore" width={720} height={308} loading="lazy" className="h-[44px] w-auto" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 05 */
const QUICK_BRANDS = ["Wärtsilä", "MAN", "MaK", "Hyundai HiMSEN", "Yanmar", "IMES"];
const QUICK_FAMILIES = ["heads", "pistons", "fuel", "bearings", "turbo", "analyzers"];

export function PortfolioContact({ logos }: { logos: LocalLogos }) {
  const { lang } = useApp();
  const t = CHAPTERS[lang].portfolio;
  const x = CHAPTERS[lang].experience;
  const fam = (id: string) => families.find((f) => f.id === id)!.label[lang];
  return (
    <section id="portfolio" className="bg-white text-ink" aria-labelledby="portfolio-title">
      <PortfolioReel>
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
          <Title lines={t.title} id="portfolio-title" light className="text-[clamp(40px,4.6vw,84px)]" />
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

      </PortfolioReel>
      {/* fabricantes de referência: faixa em loop logo abaixo das fotos */}
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pt-6 md:pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="eyebrow text-ink-3">{x.equipTitle}</p>
          <p className="text-[13px] text-ink-3">{x.equipNote}</p>
        </div>
      </div>
      <div className="marquee mt-5" aria-label={x.equipTitle}>
        <ul className="marquee-track">
          {[...x.equipment, ...x.equipment].map((n, i) => (
            <li key={`${n}-${i}`} className="marquee-item" aria-hidden={i >= x.equipment.length}>
              {LOGOS_ON && findLogo(logos.manufacturers, n) ? (
                <img src={findLogo(logos.manufacturers, n)} alt={n} loading="lazy" decoding="async" />
              ) : (
                <span className="logo-word">{n}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-20 pt-10 md:pt-16">
            <div className="grid gap-8 sm:grid-cols-2 lg:w-1/2">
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
              <img src="/assets/brand/partners/gavea-group-ink.webp" alt="GAVEA GROUP" width={1600} height={312} loading="lazy" className="h-[18px] w-auto" />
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
