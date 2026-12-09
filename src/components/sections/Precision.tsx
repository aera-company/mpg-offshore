"use client";

// SECTION 04 · Precision in motion (capítulo cinematográfico escuro).
// Separado de Chapters.tsx na V03 sem mudança de comportamento.
import { useEffect, useRef } from "react";
import { CHAPTERS } from "@/content/chapters";
import { useApp } from "@/lib/app-state";
import { Detail, Label, Title, rd } from "@/components/sections/parts";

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

