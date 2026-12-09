"use client";

// SECTION 01 · Cinematic Hero (V01, proposta de direção).
// Tipografia e CTAs em HTML sobre um canvas WebGL isolado e lazy.
// Abertura por tempo (cenas 01 e 02) e quatro cenas por scroll (03 a 06).
import { useEffect, useRef, useState } from "react";
import type { AnchorId, AnchorPoint, HeroScene } from "@/components/three/HeroScene";

import { useApp } from "@/lib/app-state";
import type { Lang } from "@/lib/catalog";

const COPY = {
  en: {
    nav: ["Solutions", "Products", "Company", "Contact"],
    quote: "Request a quote",
    sub: "Marine engineering. Global expertise.",
    body: "Integrated engineering & operational solutions for marine, offshore and energy industries.",
    explore: "Explore products",
    solutions: "Explore solutions",
    jv: "A joint venture of",
    and: "and",
    scroll: "Scroll",
    concept: "Concept visual. Not a specific part.",
    scenes: ["The surface", "The reveal", "The engineering", "The precision", "The application", "The power"],
    eng: { t: "Every surface has a job.", b: "Turned, ground and finished to carry load, heat and motion, hour after hour." },
    prec: { t: "One assembly. Every part accounted for.", b: "Browse by engine line or by component family, then build your request for quotation." },
    app: { t: "Built for the engines behind critical operations.", b: "Marine, offshore oil and gas, power generation." },
    pow: { t: "Engineered to perform.", b: "A portfolio for four-stroke engines, turbochargers and separators, with technical service behind it." },
    parts: { crown: "Piston crown", rings: "Piston rings", pin: "Gudgeon pin", rod: "Connecting rod", shells: "Bearing shells", cap: "Big end cap", bolts: "Critical fasteners" },
  },
  pt: {
    nav: ["Soluções", "Produtos", "Empresa", "Contato"],
    quote: "Solicitar cotação",
    sub: "Engenharia naval. Expertise global.",
    body: "Soluções integradas de engenharia e operação para os setores marítimo, offshore e de energia.",
    explore: "Explorar produtos",
    solutions: "Explorar soluções",
    jv: "Uma joint venture de",
    and: "e",
    scroll: "Role",
    concept: "Visual conceitual. Não representa uma peça específica.",
    scenes: ["A superfície", "A revelação", "A engenharia", "A precisão", "A aplicação", "A potência"],
    eng: { t: "Cada superfície tem uma função.", b: "Torneada, retificada e acabada para suportar carga, calor e movimento, hora após hora." },
    prec: { t: "Um conjunto. Cada peça no seu lugar.", b: "Navegue por linha de motor ou por família de componentes e monte sua solicitação de cotação." },
    app: { t: "Feito para os motores por trás de operações críticas.", b: "Marítimo, óleo e gás offshore, geração de energia." },
    pow: { t: "Engineered to perform.", b: "Um portfólio para motores quatro tempos, turbocompressores e separadoras, com serviço técnico por trás." },
    parts: { crown: "Coroa do pistão", rings: "Anéis de pistão", pin: "Pino do pistão", rod: "Biela", shells: "Bronzinas", cap: "Capa da biela", bolts: "Fixadores críticos" },
  },
} as const;

const PART_IDS: AnchorId[] = ["crown", "rings", "pin", "rod", "shells", "cap", "bolts"];

const LABEL_TEXT =
  "label absolute top-[-8px] whitespace-nowrap text-[10px] tracking-[0.1em] text-ice md:text-[11px] md:tracking-[0.16em]";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Janela de visibilidade: entra em [a,b], sai em [c,d]. */
const win = (p: number, a: number, b: number, c: number, d: number) =>
  ss(a, b, p) * (1 - ss(c, d, p));

function SceneText({
  setRef,
  title,
  body,
  className = "",
}: {
  setRef: (el: HTMLDivElement | null) => void;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <div
      ref={setRef}
      style={{ opacity: 0, visibility: "hidden" }}
      className={`absolute left-[var(--gutter)] max-w-[min(86vw,560px)] will-change-transform ${className}`}
    >
      <h2 className="display-x text-[clamp(40px,5.6vw,92px)] text-ice">{title}</h2>
      <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-titanium md:text-[17px]">{body}</p>
    </div>
  );
}

export function CinematicHero() {
  const { lang, setLang } = useApp();
  const [noWebgl, setNoWebgl] = useState(false);
  const t = COPY[lang];

  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blocks = useRef<Record<string, HTMLElement | null>>({});
  const labels = useRef<Partial<Record<AnchorId, HTMLElement | null>>>({});
  const sceneNum = useRef<HTMLSpanElement>(null);
  const sceneName = useRef<HTMLSpanElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const sceneReady = useRef(false);
  const langRef = useRef<Lang>(lang);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    // ?still esconde toda a UI e congela a abertura: exporta quadros limpos do
    // palco para servirem de referência (frame inicial/final) na produção.
    const still = new URLSearchParams(window.location.search).has("still");
    if (still) {
      const st = document.createElement("style");
      st.textContent =
        "header,.hero-stage>:not(canvas),#products,footer,nextjs-portal{display:none!important}" +
        ".grain::after{display:none!important}.hero-stage{background:#05080b!important}" +
        "canvas{opacity:1!important;transition:none!important}";
      document.head.appendChild(st);
    }
    const reduced = still || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: HeroScene | null = null;
    let raf = 0;
    let alive = true;
    let inView = true;
    let lastKey = "";
    let lastScene = -1;
    const pts = new Map<AnchorId, AnchorPoint>();
    const t0 = performance.now();
    const INTRO_MS = 3200;

    const readProgress = () => {
      const r = track.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total > 0 ? clamp(-r.top / total) : 0;
    };

    const applyDom = (p: number, intro: number) => {
      const set = (k: string, o: number, shift = 16) => {
        const el = blocks.current[k];
        if (!el) return;
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0,${((1 - o) * shift).toFixed(1)}px,0)`;
        el.style.pointerEvents = o > 0.6 ? "auto" : "none";
        el.style.visibility = o < 0.004 ? "hidden" : "visible";
      };
      set("hero", 1 - ss(0.07, 0.15, p), -24);
      set("eng", win(p, 0.13, 0.19, 0.26, 0.31));
      set("prec", win(p, 0.33, 0.4, 0.56, 0.61));
      set("app", win(p, 0.66, 0.73, 0.82, 0.87));
      set("pow", ss(0.9, 0.97, p));
      // foto em repouso (abertura e fechamento) ⇄ 3D em tempo real (scroll)
      const photo = sceneReady.current ? Math.min(1, 1 - ss(0.012, 0.06, p) + ss(0.93, 0.985, p)) : 1;
      if (photoRef.current) photoRef.current.style.opacity = photo.toFixed(3);
      canvas.style.opacity = (1 - photo).toFixed(3);
      if (cue.current) cue.current.style.opacity = (1 - ss(0.01, 0.06, p)).toFixed(3);
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${p.toFixed(4)})`;

      const idx =
        p < 0.015 ? (intro < 0.35 ? 0 : 1) : p < 0.31 ? 2 : p < 0.62 ? 3 : p < 0.86 ? 4 : 5;
      if (idx !== lastScene || sceneName.current?.dataset.lang !== langRef.current) {
        lastScene = idx;
        if (sceneNum.current) sceneNum.current.textContent = `0${idx + 1}`;
        if (sceneName.current) {
          sceneName.current.textContent = COPY[langRef.current].scenes[idx];
          sceneName.current.dataset.lang = langRef.current;
        }
      }

      const lo = win(p, 0.42, 0.5, 0.56, 0.6);
      if (scene && lo > 0.003) scene.project(pts);
      for (const id of PART_IDS) {
        const el = labels.current[id];
        if (!el) continue;
        const a = pts.get(id);
        if (!a || lo <= 0.003) {
          el.style.opacity = "0";
          continue;
        }
        el.style.opacity = lo.toFixed(3);
        el.style.transform = `translate3d(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px,0)`;
      }
    };

    const frame = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      if (!inView) return;
      const p = readProgress();
      const intro = reduced ? 1 : clamp((now - t0) / INTRO_MS);
      const introEff = p > 0.02 ? 1 : intro;
      if (scene) {
        scene.progress = p;
        scene.intro = 1; // a abertura agora é da foto; o 3D já nasce na pose
        scene.drift = reduced ? 0 : now / 1000;
        const key = reduced ? `${p.toFixed(4)}|${canvas.width}x${canvas.height}` : "";
        // com a foto cobrindo tudo (repouso), o 3D não precisa desenhar
        const hidden = !still && (p < 0.012 || p > 0.985);
        if (!hidden && (!reduced || still || key !== lastKey)) {
          scene.render();
          lastKey = key;
        }
      }
      applyDom(p, introEff);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      scene?.resize(Math.max(1, r.width), Math.max(1, r.height), window.devicePixelRatio || 1);
      lastKey = "";
    };

    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { rootMargin: "100px" });
    io.observe(track);
    // fora da hero o header ganha fundo sólido (as seções seguintes são claras)
    const ioHeader = new IntersectionObserver(
      ([e]) => headerRef.current?.classList.toggle("header-solid", !e.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    ioHeader.observe(track);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    // three.js entra fora do bundle inicial e só quando o navegador está
    // ocioso: copy, CTAs e a foto já estão na tela e a montagem do modelo
    // (CSG) não disputa o carregamento. Até lá a foto segura a cena.
    const boot = () =>
      import("@/components/three/HeroScene")
        .then(({ HeroScene }) => {
          if (!alive) return;
          try {
            scene = new HeroScene(canvas);
            resize();
            scene.progress = readProgress();
            scene.render();
            sceneReady.current = true;
          } catch {
            setNoWebgl(true);
          }
        })
        .catch(() => setNoWebgl(true));
    const ric = window.requestIdleCallback;
    let idleId = 0;
    let bootTimer = 0;
    if (still) boot();
    else if (ric) idleId = ric(() => boot(), { timeout: 3000 });
    else bootTimer = window.setTimeout(boot, 1200);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ioHeader.disconnect();
      if (idleId) window.cancelIdleCallback?.(idleId);
      window.clearTimeout(bootTimer);
      window.removeEventListener("resize", resize);
      scene?.dispose();
    };
  }, []);

  return (
    <>
      {/* Header enxuto com o logo oficial. */}
      <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between px-[var(--gutter)]">
        <a href="#top" className="block shrink-0" aria-label="MPG Offshore, JV Gavea | Marine Power">
          {/* Logo oficial (versão branca), só redimensionado. Proporção 2000×856. */}
          <img
            src="/assets/brand/mpg-offshore-white.webp"
            alt="MPG Offshore"
            width={720}
            height={308}
            className="site-logo logo-on-dark"
          />
          <img
            src="/assets/brand/mpg-offshore-color.webp"
            alt=""
            aria-hidden
            width={720}
            height={308}
            className="site-logo logo-on-light"
          />
        </a>
        <nav className="label hidden items-center gap-6 text-titanium lg:flex xl:gap-9" aria-label="Primary">
          {t.nav.map((n, i) => (
            <a key={n} href={["#services", "/products", "#jv", "#contact"][i]} className="transition-colors hover:text-ice">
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

      <section id="top" ref={trackRef} className="hero-track relative" aria-label="Engineered to perform">
        <div className="hero-stage sticky top-0 h-[100svh] w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            aria-hidden
            style={{ opacity: 0 }}
            className="absolute inset-0 h-full w-full"
          />
          {/* Imagem-chave H-03 (fotorreal, conceitual). É o quadro de repouso da
              abertura e do fechamento, a imagem de LCP e o fallback sem WebGL.
              No scroll ela cede lugar ao conjunto 3D em tempo real. */}
          <div ref={photoRef} className="pointer-events-none absolute inset-0">
            <div className="hero-photo-zoom absolute inset-0">
              <picture>
                <source
                  media="(max-aspect-ratio: 9/10)"
                  type="image/avif"
                  srcSet="/assets/hero/h07-750.avif 750w, /assets/hero/h07-1125.avif 1125w"
                  sizes="100vw"
                />
                <source
                  media="(max-aspect-ratio: 9/10)"
                  type="image/webp"
                  srcSet="/assets/hero/h07-750.webp 750w, /assets/hero/h07-1125.webp 1125w"
                  sizes="100vw"
                />
                <source
                  type="image/avif"
                  srcSet="/assets/hero/h03-1600.avif 1600w, /assets/hero/h03-2560.avif 2560w, /assets/hero/h03-3840.avif 3840w"
                  sizes="100vw"
                />
                <source
                  type="image/webp"
                  srcSet="/assets/hero/h03-1600.webp 1600w, /assets/hero/h03-2560.webp 2560w, /assets/hero/h03-3840.webp 3840w"
                  sizes="100vw"
                />
                <img
                  src="/assets/hero/h03-1600.webp"
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  className="hero-photo-img"
                />
              </picture>
            </div>
          </div>
          <div className="hero-vignette pointer-events-none absolute inset-0" />

          {/* linhas técnicas finas */}
          <div aria-hidden className="pointer-events-none absolute inset-x-[var(--gutter)] top-[72px] h-px bg-line" />
          <div aria-hidden className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-[64px] h-px bg-line" />

          {/* HERO (cenas 01, 02 e início da 03) */}
          <div
            ref={(el) => {
              blocks.current.hero = el;
            }}
            className="absolute inset-x-[var(--gutter)] bottom-[96px] will-change-transform md:bottom-[112px]"
          >
            {/* as duas marcas da JV com peso equilibrado: logo oficial da Gávea Group
                e o nome da Marine Power Services (sem logo aprovado ainda) */}
            <p className="rise mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-titanium" style={{ animationDelay: "0.1s" }}>
              <span className="inline-block h-px w-10 bg-electric max-md:hidden" aria-hidden />
              <span>{t.jv}</span>
              <img src="/assets/brand/partners/gavea-group-white.webp" alt="Gávea Group" width={1600} height={312} className="h-[15px] w-auto md:h-[18px]" />
              <span>{t.and}</span>
              <span className="font-medium tracking-[0.02em] text-ice">Marine Power Services</span>
            </p>
            <h1 className="display-x rise text-[clamp(64px,12.4vw,224px)] text-ice" style={{ animationDelay: "0.2s" }}>
              Engineered
              <br />
              to perform<span className="text-electric">.</span>
            </h1>
            <div className="rise mt-7 flex flex-col gap-7 md:mt-9 md:flex-row md:items-end md:gap-14" style={{ animationDelay: "0.45s" }}>
              <p className="max-w-[40ch] text-[15px] leading-relaxed text-titanium md:text-[17px]">{t.body}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#services" className="cta cta-primary">
                  {t.solutions}
                  <span className="arrow" aria-hidden>→</span>
                </a>
                <a href="/products" className="cta cta-ghost">
                  {t.explore}
                </a>
              </div>
            </div>
          </div>

          <SceneText
            setRef={(el) => {
              blocks.current.eng = el;
            }} title={t.eng.t} body={t.eng.b} className="bottom-[112px]" />
          <SceneText
            setRef={(el) => {
              blocks.current.prec = el;
            }} title={t.prec.t} body={t.prec.b} className="top-[112px] max-md:top-auto max-md:bottom-[96px] md:max-w-[440px]" />
          <SceneText
            setRef={(el) => {
              blocks.current.app = el;
            }} title={t.app.t} body={t.app.b} className="bottom-[112px]" />
          <div
            ref={(el) => {
              blocks.current.pow = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute bottom-[112px] left-[var(--gutter)] max-w-[min(86vw,620px)] will-change-transform"
          >
            <h2 className="display-x text-[clamp(48px,7.4vw,128px)] text-ice">
              Engineered
              <br />
              to perform<span className="text-electric">.</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-titanium md:text-[17px]">{t.pow.b}</p>
            <a href="/products" className="cta cta-primary mt-7">
              {t.explore}
              <span className="arrow" aria-hidden>→</span>
            </a>
          </div>

          {/* labels do exploded view, ancorados às peças 3D */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {PART_IDS.map((id, i) => (
              <div
                key={id}
                ref={(el) => {
                  labels.current[id] = el;
                }}
                style={{ opacity: 0 }}
                className="absolute left-0 top-0 will-change-transform"
              >
                <span className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-electric-hi" />
                <span className="absolute left-0 top-0 h-px w-5 bg-electric-hi/70 md:w-20" />
                <span className={`${LABEL_TEXT} left-7 md:left-24`}>
                  <span className="mr-2 text-electric-hi">0{i + 1}</span>
                  {t.parts[id]}
                </span>
              </div>
            ))}
          </div>

          {/* rodapé do palco: cena atual, aviso conceitual, progresso */}
          <div className="label absolute inset-x-[var(--gutter)] bottom-0 flex h-[64px] items-center justify-between text-muted">
            <span className="flex items-center gap-3">
              <span ref={sceneNum} className="text-ice">01</span>
              <span aria-hidden>/ 06</span>
              <span ref={sceneName} className="text-titanium">{t.scenes[0]}</span>
            </span>
            <span className="hidden md:inline">{t.concept}</span>
            <span ref={cue} className="flex items-center gap-3">
              {t.scroll}
              <span className="relative inline-block h-6 w-px overflow-hidden bg-line">
                <span className="scrollcue absolute inset-0 bg-ice" />
              </span>
            </span>
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[2px]">
            <div ref={progressBar} className="h-full origin-left scale-x-0 bg-electric" />
          </div>

          {noWebgl && (
            <p className="label absolute right-[var(--gutter)] top-[96px] text-muted">Static mode</p>
          )}
        </div>
      </section>
    </>
  );
}
