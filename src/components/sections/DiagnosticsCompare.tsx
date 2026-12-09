"use client";

// SECTION 05 · Engine performance intelligence.
// Os dois analisadores IMES lado a lado. Tudo aqui vem das fichas do fabricante
// (06/2023): fotos reais, dados técnicos e part numbers. Nenhuma tela simulada:
// a única imagem de software é a reproduzida da própria ficha.
import { useRef } from "react";
import { itemById, type Item } from "@/lib/catalog";
import { COPY } from "@/content/copy";
import { useApp } from "@/lib/app-state";

const PLUS = "imes-epm-xp-plus";
const VIBRO = "imes-epm-xp-plus-vibro";

// quatro dados em destaque; rótulos e valores completos vêm do catálogo
const HEADLINE: { key: string; big: string; unit: string }[] = [
  { key: "Measuring range", big: "300", unit: "bar" },
  { key: "Accuracy (incl. HTT sensor)", big: "±0.5", unit: "% FS" },
  { key: "Sampling resolution", big: "0.1", unit: "°CA" },
  { key: "Battery", big: "20+", unit: "h" },
];

export function DiagnosticsCompare() {
  const { lang, addLine, removeLine, has, openDetail } = useApp();
  const t = COPY[lang];
  const plus = itemById.get(PLUS)!;
  const vibro = itemById.get(VIBRO)!;
  const specs = plus.specs ?? [];
  const featured = HEADLINE.map((h) => ({ ...h, spec: specs.find((s) => s.label.en === h.key)! }));
  const rest = specs.filter((s) => !HEADLINE.some((h) => h.key === s.label.en));

  const toggle = (it: Item) =>
    has(it.id)
      ? removeLine(it.id)
      : addLine({ key: it.id, itemId: it.id, product: it.title!.en, referenceBrand: "IMES", model: it.title!.en.replace("Engine analyser ", "") });

  return (
    <section id="diagnostics" className="bg-black text-ice" aria-labelledby="dx-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal className="label flex items-center gap-3 text-titanium">
              <span className="inline-block h-px w-10 bg-electric" />
              {t.dx.label}
            </p>
            <h2 data-reveal id="dx-title" className="display mt-6 text-[clamp(44px,6.4vw,112px)] text-ice">
              {t.dx.title[0]}
              <br />
              {t.dx.title[1]}
              <span className="text-electric">.</span>
            </h2>
          </div>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-titanium md:col-span-5">{t.dx.intro}</p>
        </div>

        {/* os dois aparelhos */}
        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2">
          <Device item={plus} inRfq={has(PLUS)} onToggle={() => toggle(plus)} onOpen={openDetail} extra={t.dx.vibroOption} measures={[t.dx.pressure]} />
          <Device item={vibro} inRfq={has(VIBRO)} onToggle={() => toggle(vibro)} onOpen={openDetail} measures={[t.dx.pressure, t.dx.vibro]} />
        </div>

        {/* comparação explícita */}
        <div className="mt-20">
          <h3 className="label border-b border-line pb-3 text-titanium">{t.dx.compare}</h3>
          <div role="table" className="text-[15px]">
            <div role="row" className="dx-row label text-muted">
              <span role="columnheader" />
              <span role="columnheader">EPM-XP plus NG</span>
              <span role="columnheader">EPM-XP plus-vibro NG</span>
            </div>
            {[
              [t.dx.rows.pressure, t.dx.yes, t.dx.yes],
              [t.dx.rows.vibro, t.dx.optional, t.dx.yes],
              [t.dx.rows.sensors, t.dx.sensorsPlus, t.dx.sensorsVibro],
              [t.dx.rows.pn, plus.manufacturerPartNumbers![0].pn, vibro.manufacturerPartNumbers![0].pn],
            ].map(([label, a, b], i) => (
              <div key={label} role="row" className="dx-row">
                <span role="rowheader" className="text-titanium">{label}</span>
                <span role="cell" className={i === 3 ? "font-mono text-[13px]" : ""}>{a}</span>
                <span role="cell" className={i === 3 ? "font-mono text-[13px]" : i === 1 ? "text-electric-hi" : ""}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* dados comuns */}
        <div className="mt-20">
          <h3 className="label border-b border-line pb-3 text-titanium">{t.dx.common}</h3>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 lg:grid-cols-4">
            {featured.map((f) => (
              <div key={f.key}>
                <dd className="display text-[clamp(56px,7.2vw,128px)] text-ice">
                  {f.big}
                  <span className="ml-2 text-[0.32em] tracking-normal text-titanium">{f.unit}</span>
                </dd>
                <dt className="mt-3 text-[14px] leading-snug text-titanium">
                  {f.spec.label[lang]}
                  <span className="mt-1 block text-[13px] text-muted">{f.spec.value}</span>
                </dt>
              </div>
            ))}
          </dl>
          <dl className="mt-14 grid gap-x-10 md:grid-cols-2">
            {rest.map((s) => (
              <div key={s.label.en} className="grid grid-cols-[1fr_1fr] gap-6 border-b border-line py-3 text-[15px]">
                <dt className="text-titanium">{s.label[lang]}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* tela reproduzida da ficha do fabricante */}
        <figure className="mt-20 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="bg-white p-2 md:col-span-8">
            <img
              src="/assets/products/imes-software-data-sheet.webp"
              alt={t.dx.figure}
              width={1186}
              height={695}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="md:col-span-4">
            <p className="max-w-[40ch] text-[14px] leading-relaxed text-titanium">{t.dx.figure}</p>
            <p className="mt-4 max-w-[44ch] border-l-2 border-electric pl-3 text-[13px] leading-relaxed text-muted">{t.dx.attribution}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Device({
  item,
  inRfq,
  onToggle,
  onOpen,
  measures,
  extra,
}: {
  item: Item;
  inRfq: boolean;
  onToggle: () => void;
  onOpen: (id: string, el?: HTMLElement | null) => void;
  measures: string[];
  extra?: string;
}) {
  const { lang } = useApp();
  const t = COPY[lang];
  const btn = useRef<HTMLButtonElement>(null);
  const name = item.title!.en.replace("Engine analyser ", "");
  return (
    <article data-reveal className="flex flex-col">
      <div className="dx-photo">
        {/* foto real da ficha do fabricante, só reenquadrada */}
        <img src={item.image!.src} alt={item.title![lang]} loading="lazy" decoding="async" />
      </div>
      <p className="label mt-6 text-electric-hi">
        IMES · {item.manufacturerPartNumbers![0].pn}
      </p>
      <h3 className="display mt-3 text-[clamp(36px,4vw,64px)] text-ice">{name}</h3>
      <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-titanium">{item.summary![lang]}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="label mr-1 text-muted">{t.dx.measures}</span>
        {measures.map((m) => (
          <span key={m} className="dx-tag">{m}</span>
        ))}
      </div>
      {extra && <p className="mt-3 text-[13px] text-muted">{extra}</p>}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="button" onClick={onToggle} aria-pressed={inRfq} className={`cta ${inRfq ? "cta-ghost" : "cta-primary"}`}>
          <span aria-hidden>{inRfq ? "✓" : "+"}</span>
          {inRfq ? t.ex.added : t.ex.add}
        </button>
        <button ref={btn} type="button" onClick={() => onOpen(item.id, btn.current)} className="label py-3 text-titanium underline underline-offset-4 hover:text-ice">
          {t.ex.details}
        </button>
      </div>
    </article>
  );
}
