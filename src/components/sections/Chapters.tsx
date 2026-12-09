"use client";

// Seções 02, 04, 06, 07, 08, 10 e rodapé.
// Estrutura e texto documentados. Onde a imagem ainda não foi produzida há um
// espaço marcado com o ID do ASSET_PLAN. As fotos de detalhe são recortes da
// imagem-chave H-03 (conceitual), não peças reais.
import { useEffect, useRef } from "react";
import { CHAPTERS } from "@/content/chapters";
import { useApp } from "@/lib/app-state";

/** atraso escalonado das entradas no scroll */
const rd = (i: number, step = 80) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p data-reveal className={`label flex items-center gap-3 ${light ? "text-[#5b6672]" : "text-titanium"}`}>
      <span className="inline-block h-px w-10 bg-electric" />
      {children}
    </p>
  );
}

function Title({ lines, id, light = false, size = "lg" }: { lines: string[]; id?: string; light?: boolean; size?: "lg" | "xl" }) {
  return (
    <h2
      data-reveal
      style={rd(1)}
      id={id}
      className={`display mt-6 ${size === "xl" ? "text-[clamp(52px,9vw,168px)]" : "text-[clamp(44px,6.4vw,112px)]"} ${light ? "text-black" : "text-ice"}`}
    >
      {lines[0]}
      <br />
      {lines[1]}
      <span className="text-electric">.</span>
    </h2>
  );
}

function Detail({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/assets/motion/${name}.avif`} />
      <img src={`/assets/motion/${name}.webp`} alt={alt} loading="lazy" decoding="async" className={className} />
    </picture>
  );
}

function goRfq() {
  document.getElementById("rfq")?.scrollIntoView({ behavior: "smooth" });
}

/* ------------------------------------------------------------------ 02 */
export function CriticalOperations() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].about;
  return (
    <section id="about" className="bg-black text-ice" aria-label={t.label}>
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Label>{t.label}</Label>
            <p data-reveal style={rd(1)} className="statement mt-8">{t.statement}</p>
            <p className="label mt-8 text-electric-hi">{t.jv}</p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="relative aspect-[10/9] overflow-hidden">
              <Detail name="detail-rod" alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <p className="label mt-3 text-muted">{CHAPTERS[lang].motion.concept}</p>
          </div>
        </div>

        <ul className="mt-20 border-t border-line">
          {t.pillars.map((p, i) => (
            <li key={p.n} data-reveal style={rd(i)}>
              <a href={p.href} className="pillar group">
                <span className="label text-electric-hi">{p.n}</span>
                <span className="display text-[clamp(34px,4.2vw,72px)] text-ice transition-colors group-hover:text-electric-hi" style={{ lineHeight: 0.92 }}>
                  {p.t}
                </span>
                <span className="text-[15px] leading-relaxed text-titanium">{p.b}</span>
                <span className="label flex items-center gap-3 text-ice">
                  {p.cta}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 04 */
export function PrecisionInMotion() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].motion;
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const partRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  // Movimento ligado ao scroll, sem prender a página: a faixa macro desliza,
  // a peça fixa aproxima e gira um pouco, e o passo no centro da tela acende.
  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;
    const steps = Array.from(list.children) as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      steps.forEach((el) => (el.dataset.active = "true"));
      return;
    }
    let raf = 0;
    let visible = false;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (bandRef.current) {
        const r = bandRef.current.parentElement!.getBoundingClientRect();
        const p = clamp((vh - r.top) / (vh + r.height));
        bandRef.current.style.transform = `translate3d(0,${((p - 0.5) * -70).toFixed(1)}px,0) scale(${(1.14 - p * 0.1).toFixed(4)})`;
      }
      const lr = list.getBoundingClientRect();
      const q = clamp((vh * 0.6 - lr.top) / lr.height);
      if (partRef.current) {
        partRef.current.style.transform = `scale(${(1 + q * 0.16).toFixed(4)}) rotate(${((q - 0.5) * 6).toFixed(2)}deg)`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleY(${q.toFixed(4)})`;
      let best = 0;
      let bestD = Infinity;
      steps.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      steps.forEach((el, i) => (el.dataset.active = String(i === best)));
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const filter = (family: string) => {
    // o Explorer escuta este evento, aplica o filtro e a página rola até ele
    window.dispatchEvent(new CustomEvent("mpg:filter", { detail: { families: [family] } }));
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section ref={sectionRef} id="precision" className="bg-black text-ice" aria-labelledby="precision-title">
      <div className="relative aspect-[1300/520] max-h-[70svh] w-full overflow-hidden">
        <div ref={bandRef} className="absolute inset-0 will-change-transform">
          <Detail name="detail-rings" alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-24 pt-10 md:pb-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Label>{t.label}</Label>
            <Title lines={t.title} id="precision-title" />
          </div>
          <p data-reveal style={rd(2)} className="max-w-[46ch] text-[17px] leading-relaxed text-titanium md:col-span-5">{t.intro}</p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-[104px]">
              <div className="relative aspect-square overflow-hidden">
                <div ref={partRef} className="absolute inset-0 will-change-transform">
                  <Detail name="detail-bigend" alt="" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
              <p className="label mt-3 text-muted">{t.concept}</p>
            </div>
          </div>
          <div className="relative md:col-span-6 md:col-start-7">
            <span aria-hidden className="absolute -left-6 top-0 hidden h-full w-px bg-line md:block">
              <span ref={barRef} className="block h-full w-full origin-top scale-y-0 bg-electric-hi" />
            </span>
            <ol ref={listRef}>
              {t.steps.map((s) => (
                <li key={s.n} className="step flex flex-col justify-center border-t border-line py-12 md:min-h-[46vh]">
                  <span className="label text-electric-hi">{s.n}</span>
                  <h3 className="display mt-4 text-[clamp(38px,4.6vw,84px)] text-ice">{s.t}</h3>
                  <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-titanium">{s.b}</p>
                  <div className="mt-6">
                    <button type="button" onClick={() => filter(s.family)} className="cta cta-ghost">
                      {s.cta}
                      <span className="arrow" aria-hidden>→</span>
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 06 */
export function TechnicalServices() {
  const { lang, addLine } = useApp();
  const t = CHAPTERS[lang].services;
  const request = () => {
    addLine({ key: `free-${Date.now()}`, product: t.rfqLine, referenceBrand: "", model: "" });
    goRfq();
  };
  return (
    <section id="services" className="bg-ice text-black" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Label light>{t.label}</Label>
            <Title lines={t.title} id="services-title" light />
          </div>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-[#3c4650] md:col-span-5">{t.intro}</p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {t.groups.map((g, gi) => (
            <div key={g.t} data-reveal style={rd(gi, 110)}>
              <h3 className="flex items-baseline justify-between border-b border-black pb-3">
                <span className="display text-[clamp(28px,2.6vw,42px)] text-black" style={{ lineHeight: 0.95 }}>
                  {g.t}
                </span>
                <span className="label text-electric">{String(gi + 1).padStart(2, "0")}</span>
              </h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it} className="border-b border-black/12 py-3.5 text-[15px] leading-snug text-[#1b2229]">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-black/15 pt-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <h3 className="display text-[clamp(26px,2.4vw,38px)] text-black" style={{ lineHeight: 0.95 }}>
              {t.exchangeTitle}
            </h3>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-[#3c4650]">{t.exchange}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="max-w-[60ch] border-l-2 border-electric pl-4 text-[13px] leading-relaxed text-[#3c4650]">{t.source}</p>
            <button type="button" onClick={request} className="cta cta-primary mt-7">
              {t.cta}
              <span className="arrow" aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 07 */
export function GlobalCapabilities() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].global;
  return (
    <section id="global" className="bg-navy text-ice" aria-labelledby="global-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Label>{t.label}</Label>
            <Title lines={t.title} id="global-title" />
          </div>
          <p className="max-w-[40ch] text-[17px] leading-relaxed text-titanium md:col-span-4">{t.intro}</p>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 border-t border-line pt-12 sm:grid-cols-2 xl:grid-cols-4">
          {t.figures.map((f, i) => (
            <div key={f.l} data-reveal style={rd(i, 110)}>
              <dd className="display whitespace-nowrap text-[clamp(64px,7.4vw,136px)] text-ice">
                {f.big}
                {f.unit && <span className="ml-3 text-[0.3em] tracking-normal text-titanium">{f.unit}</span>}
              </dd>
              <dt className="mt-4 max-w-[26ch] text-[15px] leading-snug text-titanium">{f.l}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-16 grid gap-x-10 md:grid-cols-2">
          {t.facts.map((f, i) => (
            <li key={f.t} data-reveal style={rd(i, 60)} className="grid grid-cols-[140px_1fr] gap-6 border-t border-line py-5 text-[15px] leading-relaxed">
              <span className="label pt-1 text-electric-hi">{f.t}</span>
              <span className="text-ice">{f.b}</span>
            </li>
          ))}
        </ul>
        <p className="label mt-10 text-muted">{t.source}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 08 */
export function Industries() {
  const { lang } = useApp();
  const t = CHAPTERS[lang].industries;
  return (
    <section id="industries" className="bg-black text-ice" aria-labelledby="industries-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <Label>{t.label}</Label>
        <Title lines={t.title} id="industries-title" />
        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {t.items.map((it, i) => (
            <li key={it.t} data-reveal style={rd(i, 120)}>
              {/* imagem conceitual gerada (C-01 a C-03), nunca apresentada como instalação real */}
              <div className="group relative aspect-[4/3] overflow-hidden bg-navy">
                <picture>
                  <source
                    type="image/avif"
                    srcSet={`/assets/industry/${it.img}-800.avif 800w, /assets/industry/${it.img}-1600.avif 1600w`}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <img
                    src={`/assets/industry/${it.img}-800.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </picture>
              </div>
              <p className="label mt-5 text-electric-hi">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-2 text-[clamp(34px,3.4vw,58px)] text-ice" style={{ lineHeight: 0.95 }}>
                {it.t}
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-titanium">{it.b}</p>
            </li>
          ))}
        </ul>
        <p className="label mt-10 text-muted">{t.concept}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 10 */
export function Closing() {
  const { lang, addLine } = useApp();
  const t = CHAPTERS[lang].closing;
  const specialist = () => {
    addLine({ key: `free-${Date.now()}`, product: t.rfqLine, referenceBrand: "", model: "" });
    goRfq();
  };
  return (
    <section id="closing" className="relative overflow-hidden bg-black text-ice" aria-labelledby="closing-title">
      <picture>
        <source media="(max-aspect-ratio: 9/10)" type="image/avif" srcSet="/assets/hero/h07-750.avif 750w, /assets/hero/h07-1125.avif 1125w" sizes="100vw" />
        <source type="image/avif" srcSet="/assets/hero/h03-1600.avif 1600w, /assets/hero/h03-2560.avif 2560w" sizes="100vw" />
        <img src="/assets/hero/h03-1600.webp" alt="" loading="lazy" decoding="async" className="closing-photo" />
      </picture>
      <div aria-hidden className="hero-vignette absolute inset-0" />
      <div className="relative mx-auto flex min-h-[92svh] max-w-[1680px] flex-col justify-end px-[var(--gutter)] pb-20 pt-40 md:pb-28">
        {/* sem quebra fixa: a largura limitada mantém o título fora da peça */}
        <h2 data-reveal id="closing-title" className="display max-w-[14ch] text-[clamp(48px,7.8vw,148px)] text-ice md:max-w-[58%]">
          {t.title[0]} {t.title[1]}
          <span className="text-electric">.</span>
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#rfq" className="cta cta-primary">
            {t.quote}
            <span className="arrow" aria-hidden>→</span>
          </a>
          <button type="button" onClick={specialist} className="cta cta-ghost">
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
  const hrefs = ["#products", "#diagnostics", "#services", "#rfq"];
  return (
    <footer id="contact" className="border-t border-line bg-black px-[var(--gutter)] py-14 text-ice">
      <div className="mx-auto grid max-w-[1680px] gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src="/assets/brand/mpg-offshore-white.webp" alt="MPG Offshore, JV Gavea | Marine Power" width={720} height={308} loading="lazy" className="footer-logo" />
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="grid gap-3">
            {t.nav.map((n, i) => (
              <li key={n}>
                <a href={hrefs[i]} className="label text-titanium transition-colors hover:text-ice">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-5">
          <p className="max-w-[60ch] text-[13px] leading-relaxed text-titanium">{t.disclaimer}</p>
          <p className="label mt-5 max-w-[60ch] leading-relaxed text-muted">{t.preview}</p>
          <div className="label mt-6 flex items-center gap-2 text-muted" role="group" aria-label="Language">
            {(["en", "pt"] as const).map((l, i) => (
              <span key={l} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                <button type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className={`label py-2 ${lang === l ? "text-ice" : "hover:text-titanium"}`}>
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
