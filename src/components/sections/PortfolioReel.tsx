"use client";

// Capítulo 05 · o texto fica preso (sticky) e as fotos entram uma a uma com o scroll.
// Desempenho: 1 atualização por frame (rAF), classes aplicadas direto no DOM,
// sem estado React por frame. Reduced motion: todas visíveis, sem pin.
import { useEffect, useRef, type ReactNode } from "react";
import { useApp } from "@/lib/app-state";

const CARDS = [
  { src: "/assets/equipment/mak.webp", en: "Engines", pt: "Motores", ref: "MaK M 32 E" },
  { src: "/assets/products/mak-m32-heads.webp", en: "Cylinder heads", pt: "Cabeçotes", ref: "MaK M32" },
  { src: "/assets/products/himsen-pistons.webp", en: "Pistons & liners", pt: "Pistões e camisas", ref: "Hyundai HiMSEN" },
  { src: "/assets/products/man-28-32-rods.webp", en: "Connecting rods", pt: "Bielas", ref: "MAN 28/32" },
  { src: "/assets/equipment/turbo.webp", en: "Turbochargers", pt: "Turbocompressores", ref: "TCA" },
  { src: "/assets/equipment/imes.webp", en: "Engine performance", pt: "Desempenho do motor", ref: "IMES" },
];

export function PortfolioReel({ children }: { children: ReactNode }) {
  const { lang } = useApp();
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 1024;
    let ticking = false;
    let last = -1;
    const update = () => {
      ticking = false;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 1;
      const step = still ? CARDS.length - 1 : Math.min(CARDS.length - 1, Math.floor(p * CARDS.length));
      if (step === last) return;
      last = step;
      cards.current.forEach((c, i) => {
        c?.classList.toggle("on", i <= step);
        c?.classList.toggle("past", i < step);
      });
      if (count.current) count.current.textContent = String(step + 1).padStart(2, "0");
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
    <div ref={wrap} className="p05">
      <div className="p05-sticky">
        <div className="mx-auto grid w-full max-w-[1680px] items-center gap-12 px-[var(--gutter)] lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">{children}</div>
          <div className="lg:col-span-7">
            <div className="p05-stage">
              {CARDS.map((c, i) => (
                <div
                  key={c.src}
                  ref={(n) => {
                    cards.current[i] = n;
                  }}
                  className={`p05-card ${i === 0 ? "on" : ""}`}
                  style={{ zIndex: i + 1 }}
                >
                  <img src={c.src} alt={`${c[lang]}, ${c.ref}`} loading="lazy" decoding="async" />
                  <span className="p05-label">
                    <b>{String(i + 1).padStart(2, "0")}</b> {c[lang]} · {c.ref}
                  </span>
                </div>
              ))}
            </div>
            <p className="p05-count" aria-hidden>
              <span ref={count}>01</span> / {String(CARDS.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
