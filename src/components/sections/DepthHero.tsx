"use client";

// Hero V04.3 · referência de movimento: petesena.com.
// Título no centro; imagens da operação espalhadas em profundidade avançam
// em direção à câmera com o scroll e saem pelas bordas. A segunda linha e os
// CTAs aparecem logo no começo do scroll.
// Desempenho (regras do CLAUDE.md): rAF + ticking, transforms direto via ref,
// nenhum estado React por frame, listener passivo. Reduced motion: estático.
import { useEffect, useRef } from "react";
import { useApp } from "@/lib/app-state";

const COPY = {
  en: {
    jv: "A joint venture of",
    and: "and",
    body: "Integrated engineering & operational solutions for marine, offshore and energy industries.",
    solutions: "Explore solutions",
    products: "Explore products",
    scroll: "Scroll",
  },
  pt: {
    jv: "Uma joint venture de",
    and: "e",
    body: "Soluções integradas de engenharia e operação para os setores marítimo, offshore e de energia.",
    solutions: "Explorar soluções",
    products: "Explorar produtos",
    scroll: "Role",
  },
} as const;

// x, y: posição em vw/vh a partir do centro · z: profundidade inicial · w: largura em vw
type Tile = { src: string; x: number; y: number; z: number; w: number; r: string; m?: boolean };
const TILES: Tile[] = [
  { src: "/assets/scenes/propulsion-900.webp", x: -34, y: -30, z: -700, w: 15, r: "4/3", m: true },
  { src: "/assets/equipment/mak.webp", x: 4, y: -38, z: -1100, w: 13, r: "4/3" },
  { src: "/assets/scenes/logistics-900.webp", x: 33, y: -27, z: -500, w: 16, r: "16/10", m: true },
  { src: "/assets/scenes/engines-900.webp", x: -43, y: 3, z: -1300, w: 14, r: "4/3" },
  { src: "/assets/scenes/turbo-900.webp", x: 42, y: 4, z: -900, w: 15, r: "4/3", m: true },
  { src: "/assets/scenes/jv-mps-900.webp", x: -31, y: 31, z: -400, w: 16, r: "16/10", m: true },
  { src: "/assets/equipment/turbo.webp", x: 0, y: 37, z: -1250, w: 13, r: "16/10" },
  { src: "/assets/scenes/automation-900.webp", x: 34, y: 31, z: -650, w: 15, r: "4/3", m: true },
  { src: "/assets/scenes/management-900.webp", x: -18, y: -40, z: -1500, w: 12, r: "4/3" },
  { src: "/assets/scenes/jv-gavea-900.webp", x: 21, y: 40, z: -1500, w: 12, r: "4/3", m: true },
  { src: "/assets/equipment/himsen.webp", x: -48, y: -14, z: -1650, w: 11, r: "16/10" },
  { src: "/assets/equipment/imes.webp", x: 47, y: -15, z: -1700, w: 10, r: "4/3" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function DepthHero() {
  const { lang } = useApp();
  const t = COPY[lang];
  const track = useRef<HTMLElement>(null);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const late = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const cue = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const update = () => {
      ticking = false;
      const total = el.offsetHeight - window.innerHeight;
      const p = reduced ? 0.12 : clamp(-el.getBoundingClientRect().top / Math.max(1, total));
      const vw = window.innerWidth / 100;
      const vh = window.innerHeight / 100;
      TILES.forEach((tl, i) => {
        const n = tiles.current[i];
        if (!n) return;
        // cada imagem tem a sua "idade" (k): nasce pequena perto da borda,
        // cresce e sai pela borda. Projeção 2D: o título fica sempre por cima.
        const k = clamp((tl.z + 1800) / 1400) * 0.45 + p * 0.9;
        const spread = 0.82 + 0.95 * k;
        const scale = 0.5 + 1.15 * k;
        const o = clamp((k - 0.02) / 0.12) * (1 - clamp((k - 0.95) / 0.3));
        n.style.transform = `translate3d(${tl.x * spread * vw}px, ${tl.y * spread * vh}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        n.style.opacity = o.toFixed(3);
      });
      // a segunda linha e os CTAs chegam cedo; o título recua no fim
      if (late.current) {
        const a = reduced ? 1 : 0.35 + 0.65 * clamp(p / 0.12);
        late.current.style.opacity = a.toFixed(3);
        late.current.style.transform = `translateY(${(1 - clamp(p / 0.12)) * 14}px)`;
      }
      if (title.current) title.current.style.transform = `scale(${1 - 0.06 * clamp((p - 0.7) / 0.3)})`;
      if (cue.current) cue.current.style.opacity = String(1 - clamp(p / 0.08));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="top" ref={track} className="dh" aria-label="Engineered to perform">
      <div className="dh-stage">
        <div className="dh-space" aria-hidden>
          {TILES.map((tl, i) => (
            <div
              key={tl.src}
              ref={(n) => {
                tiles.current[i] = n;
              }}
              className={`dh-tile ${tl.m ? "" : "dh-desk"}`}
              style={{ width: `${tl.w}vw`, aspectRatio: tl.r, opacity: 0 }}
            >
              <img src={tl.src} alt="" decoding="async" fetchPriority="low" />
            </div>
          ))}
        </div>

        <div className="dh-copy">
          <p className="dh-jv">
            <span>{t.jv}</span>
            <img src="/assets/brand/partners/gavea-group-white.webp" alt="GAVEA GROUP" width={1600} height={312} className="h-[14px] w-auto md:h-[17px]" />
            <span>{t.and}</span>
            <span className="font-medium text-ice">Marine Power Services</span>
          </p>
          <h1 ref={title} className="display-x text-[clamp(56px,10.4vw,188px)] text-ice">
            Engineered to perform<span className="text-electric">.</span>
          </h1>
          <div ref={late} className="dh-late">
            <p className="mx-auto max-w-[44ch] text-[16px] leading-relaxed text-titanium md:text-[19px]">{t.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#services" className="cta cta-primary">
                {t.solutions}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </a>
              <a href="/products" className="cta cta-ghost">
                {t.products}
              </a>
            </div>
          </div>
        </div>

        <div ref={cue} className="dh-cue label" aria-hidden>
          {t.scroll}
          <span className="relative inline-block h-6 w-px overflow-hidden bg-line">
            <span className="scrollcue absolute inset-0 bg-ice" />
          </span>
        </div>
      </div>
    </section>
  );
}
