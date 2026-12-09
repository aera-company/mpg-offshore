"use client";

// Detalhe do item em painel lateral (tela cheia no mobile). Linkável por ?item=.
// Foco preso, ESC fecha, foco volta ao card que abriu.
import { useEffect, useRef } from "react";
import { familyById, formatDate, itemTitle, lineById, lineLabel, type Item } from "@/lib/catalog";
import { COPY } from "@/content/copy";
import { useApp } from "@/lib/app-state";

export function ProductDetail({
  item,
  inRfq,
  onToggle,
  onClose,
}: {
  item: Item;
  inRfq: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const { lang } = useApp();
  const t = COPY[lang];
  const line = lineById.get(item.lineId)!;
  const fam = familyById.get(item.familyId)!;
  const panel = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input,textarea,select");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose]);

  const pages = Array.from(new Set(item.components.map((c) => c.page))).sort();
  const multiPage = pages.length > 1 && !item.specs;

  return (
    <div className="fixed inset-0 z-[60]" data-lenis-prevent>
      <button type="button" aria-label={t.d.close} tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-black/60" />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        className="drawer absolute inset-y-0 right-0 flex w-full max-w-[640px] flex-col overflow-y-auto overscroll-contain bg-ice text-black"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/15 bg-ice px-6 py-4 md:px-10">
          <p className="label text-[#5b6672]">{fam.label[lang]}</p>
          <button ref={closeBtn} type="button" onClick={onClose} className="label flex items-center gap-2 py-2 text-black">
            {t.d.close}
            <span aria-hidden className="text-[16px] leading-none">×</span>
          </button>
        </div>

        <div className="px-6 pb-10 pt-8 md:px-10">
          <p className="label text-electric">
            {t.ex.reference}: {lineLabel(line)}
          </p>
          <h3 id="detail-title" className="display mt-3 text-[clamp(40px,5vw,68px)] text-black">
            {itemTitle(item, lang)}
          </h3>
          {item.summary && <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-[#3c4650]">{item.summary[lang]}</p>}

          <div className={`tile mt-8 ${item.image ? (item.familyId === "analyzers" ? "tile-white" : "tile-black") : "tile-empty"}`}>
            {item.image ? (
              <img src={item.image.src} alt={`${itemTitle(item, lang)}, ${lineLabel(line)}`} />
            ) : (
              <>
                <span className="tile-num" aria-hidden>
                  {String(fam.order + 1).padStart(2, "0")}
                </span>
                <span className="label text-[#7b8792]">{t.ex.photoPending}</span>
              </>
            )}
          </div>

          <Block title={t.d.components}>
            <ul className="grid gap-0">
              {item.components.map((c) => (
                <li key={c.name.en + c.page} className="flex items-baseline justify-between gap-6 border-b border-black/10 py-3">
                  <span className="text-[15px] leading-snug text-[#1b2229]">
                    {c.name[lang]}
                    {c.qualifier && (
                      <span className="mt-1 block text-[13px] text-[#5b6672]">
                        {c.qualifier[lang]} <span className="text-[#7b8792]">({t.d.asStated})</span>
                      </span>
                    )}
                  </span>
                  {multiPage && <span className="label shrink-0 text-[#7b8792]">p.{c.page}</span>}
                </li>
              ))}
            </ul>
          </Block>

          {item.specs && (
            <Block title={t.d.specs}>
              <dl className="grid gap-0">
                {item.specs.map((s) => (
                  <div key={s.label.en} className="grid grid-cols-[1fr_1fr] gap-6 border-b border-black/10 py-3 text-[15px]">
                    <dt className="text-[#5b6672]">{s.label[lang]}</dt>
                    <dd className="text-[#1b2229]">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}

          {item.manufacturerPartNumbers && (
            <Block title={t.d.partNumbers}>
              <ul className="grid gap-0">
                {item.manufacturerPartNumbers.map((p) => (
                  <li key={p.pn} className="grid grid-cols-[88px_1fr] gap-4 border-b border-black/10 py-3 text-[15px]">
                    <span className="font-mono text-[13px] text-black">{p.pn}</span>
                    <span className="text-[#3c4650]">{p.label[lang]}</span>
                  </li>
                ))}
              </ul>
              {item.manufacturer && <p className="mt-4 text-[13px] leading-relaxed text-[#5b6672]">{t.d.manufacturer(item.manufacturer)}</p>}
            </Block>
          )}

          {!item.specs && (
            <Block title={t.d.applications}>
              <p className="text-[15px] text-[#1b2229]">{t.d.applicationsValue}</p>
              <p className="mt-1 text-[13px] text-[#7b8792]">({t.d.asStated})</p>
            </Block>
          )}

          <Block title={t.d.compat}>
            <p className="max-w-[56ch] text-[15px] leading-relaxed text-[#3c4650]">{t.d.compatValue}</p>
            {line.flags.includes("not-in-institutional-table") && (
              <p className="mt-3 max-w-[56ch] border-l-2 border-electric pl-3 text-[14px] leading-relaxed text-[#3c4650]">{t.d.flagNotInTable}</p>
            )}
          </Block>

          <Block title={t.d.source}>
            <p className="font-mono text-[13px] leading-relaxed text-[#1b2229]">
              {item.source.file} · {t.d.page(item.source.pages)} · {formatDate(item.source.date, lang)}
            </p>
          </Block>
        </div>

        <div className="sticky bottom-0 mt-auto flex flex-wrap items-center gap-3 border-t border-black/15 bg-ice px-6 py-4 md:px-10">
          <button type="button" onClick={onToggle} aria-pressed={inRfq} className={`cta ${inRfq ? "cta-line" : "cta-primary"}`}>
            <span aria-hidden>{inRfq ? "✓" : "+"}</span>
            {inRfq ? t.ex.added : t.ex.add}
          </button>
          <a href="#rfq" onClick={onClose} className="label py-3 text-[#3c4650] underline underline-offset-4 hover:text-black">
            {t.d.goRfq}
          </a>
        </div>
      </aside>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h4 className="label mb-3 text-[#5b6672]">{title}</h4>
      {children}
    </section>
  );
}
