"use client";

// V05 · Styleframe 02. Vitrine dos seis pilares de serviço.
// Uma área por vez, palco grande, identidade própria por serviço dentro do
// mesmo sistema: objeto isolado (produto monumental) ou fotografia de contexto.

import { useCallback, useEffect, useRef, useState } from "react";
import { CHAPTERS, type ServiceId } from "@/content/chapters";
import { useApp } from "@/lib/app-state";
import { V5, openRequest } from "@/content/v05";

type Look = {
  mode: "object" | "photo";
  src: string;
  /** cor da superfície do palco */
  tone: string;
  /** enquadramento da foto */
  pos?: string;
};

const LOOK: Record<ServiceId, Look> = {
  propulsion: {
    mode: "photo",
    src: "/assets/scenes/propulsion-1800.webp",
    tone: "#E6E9EC",
    pos: "62% 55%",
  },
  engines: {
    mode: "object",
    src: "/assets/equipment/wartsila.webp",
    tone: "#E9ECEF",
  },
  turbo: {
    mode: "object",
    src: "/assets/equipment/turbo.webp",
    tone: "#F1F1EE",
  },
  automation: {
    mode: "photo",
    src: "/assets/scenes/automation-1800.webp",
    tone: "#E4E8EC",
    pos: "40% 50%",
  },
  logistics: {
    mode: "photo",
    src: "/assets/scenes/logistics-1800.webp",
    tone: "#E8EAE7",
    pos: "50% 60%",
  },
  management: {
    mode: "photo",
    src: "/assets/scenes/management-1800.webp",
    tone: "#E7EAED",
    pos: "50% 35%",
  },
};

export function ServicesShowcase() {
  const { lang } = useApp();
  const v = V5[lang].services;
  const items = CHAPTERS[lang].services.items;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = items[active];
  const look = LOOK[s.id];

  const onKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const n = (active + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
      setActive(n);
      tabs.current[n]?.focus();
    },
    [active, items.length],
  );

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id="services" className="v5-svc" aria-labelledby="v5-svc-title">
      <div className="v5-svc-head">
        <h2 id="v5-svc-title" className="v5-h2">
          {v.title[0]}
          <br />
          {v.title[1]}
        </h2>
        <p className="v5-lede">
          {v.lede}
        </p>
      </div>

      <div className="v5-svc-tabs" role="tablist" aria-label={v.tabs} onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`v5-tab-${it.id}`}
            aria-selected={i === active}
            aria-controls="v5-svc-panel"
            tabIndex={i === active ? 0 : -1}
            className="v5-svc-tab"
            onClick={() => setActive(i)}
          >
            {it.name}
          </button>
        ))}
      </div>

      <div
        id="v5-svc-panel"
        role="tabpanel"
        aria-labelledby={`v5-tab-${s.id}`}
        className="v5-svc-stage"
        style={{ ["--tone" as string]: look.tone }}
      >
        <div className="v5-svc-info" key={`i-${s.id}`}>
          <p className="v5-svc-provider">{s.provider}</p>
          <h3 className="v5-svc-title">{s.title}</h3>
          <p className="v5-svc-body">{s.body}</p>
          <ul className="v5-svc-caps">
            {s.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="v5-svc-actions">
            <button type="button" className="v5-btn" onClick={() => openRequest(s.id)}>
              {v.request}
            </button>
            <button type="button" className="v5-link" onClick={() => setOpen(true)} aria-haspopup="dialog">
              {v.scope} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <figure className={`v5-svc-figure is-${look.mode}`} key={`f-${s.id}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={look.src} alt="" style={look.pos ? { objectPosition: look.pos } : undefined} />
          <figcaption className="v5-svc-line">{v.lines[s.id]}</figcaption>
        </figure>
      </div>

      <div className={`v5-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <button type="button" className="v5-drawer-scrim" tabIndex={-1} aria-label={v.close} onClick={() => setOpen(false)} />
        <aside className="v5-drawer-panel" role="dialog" aria-modal="true" aria-label={`${s.name} · technical scope`}>
          <button type="button" className="v5-drawer-close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {v.close}
          </button>
          <p className="v5-svc-provider">{s.provider}</p>
          <h3 className="v5-drawer-title">{s.name}</h3>
          <ul className="v5-drawer-list">
            {s.scope.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="v5-drawer-note">{v.note}</p>
          <button
            type="button"
            className="v5-btn"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              openRequest(s.id);
            }}
          >
            {v.request}
          </button>
        </aside>
      </div>
    </section>
  );
}
