"use client";

// SECTION 03 · Product Explorer.
// Duas entradas equivalentes (por motor, por família) sobre a mesma grade filtrada.
// Estado dos filtros na URL: links compartilháveis em reunião.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  brandOfModel,
  brands,
  emptyFilters,
  families,
  familyById,
  filterItems,
  formatDate,
  items,
  filtersToQuery,
  hasFilters,
  itemById,
  itemTitle,
  lineById,
  lineLabel,
  lines,
  modelsFor,
  queryToFilters,
  scopeOnly,
  slug,
  type Filters,
  type Item,
} from "@/lib/catalog";
import { COPY } from "@/content/copy";
import { useApp } from "@/lib/app-state";
import { Eyebrow } from "@/components/sections/parts";
import { ProductDetail } from "@/components/catalog/ProductDetail";
import { DiagnosticsCompare } from "@/components/sections/DiagnosticsCompare";

type View = "engine" | "family";

function toggle(list: string[], v: string) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

export function ProductExplorer() {
  const { lang, addLine, removeLine, has, detailId: openId, openDetail, closeDetail } = useApp();
  const t = COPY[lang];
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [view, setView] = useState<View>("engine");
  const ready = useRef(false);

  // URL → estado (uma vez)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única da URL após a hidratação
    setFilters(queryToFilters(p));
    if (p.get("view") === "family") setView("family");
    const it = p.get("item");
    if (it && itemById.has(it)) openDetail(it);
    ready.current = true;
  }, [openDetail]);

  // outras seções podem pedir um filtro (ex.: Precision in motion)
  useEffect(() => {
    const onFilter = (e: Event) => {
      const d = (e as CustomEvent<Partial<Filters>>).detail ?? {};
      setFilters({ ...emptyFilters, ...d });
      setView("engine");
    };
    window.addEventListener("mpg:filter", onFilter);
    return () => window.removeEventListener("mpg:filter", onFilter);
  }, []);

  // estado → URL (preserva lang e hash)
  useEffect(() => {
    if (!ready.current) return;
    const cur = new URLSearchParams(window.location.search);
    const p = filtersToQuery(filters, {
      view: view === "family" ? "family" : undefined,
      item: openId ?? undefined,
      lang: cur.get("lang") ?? undefined,
    });
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [filters, view, openId]);

  const results = useMemo(() => filterItems(filters), [filters]);
  const familyCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const it of filterItems(filters, "families")) m.set(it.familyId, (m.get(it.familyId) ?? 0) + 1);
    return m;
  }, [filters]);
  const models = useMemo(() => modelsFor(filters.brands), [filters.brands]);

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>();
    for (const it of results) {
      const k = view === "engine" ? it.lineId : it.familyId;
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(it);
    }
    const order = view === "engine" ? lines.map((l) => l.id) : families.map((f) => f.id);
    return order.filter((k) => map.has(k)).map((k) => ({ key: k, items: map.get(k)! }));
  }, [results, view]);

  const setBrand = (b: string) =>
    setFilters((f) => {
      const nb = toggle(f.brands, b);
      // modelos de fabricantes desmarcados saem junto
      const nm = f.models.filter((m) => !nb.length || nb.includes(brandOfModel(m) ?? ""));
      return { ...f, brands: nb, models: nm };
    });
  const setModel = (m: string) =>
    setFilters((f) => {
      const nm = toggle(f.models, m);
      const b = brandOfModel(m);
      // escolher um modelo seleciona o fabricante dele
      const nb = b && nm.includes(m) && !f.brands.includes(b) ? [...f.brands, b] : f.brands;
      return { ...f, models: nm, brands: nb };
    });

  const rfqLineFor = useCallback((it: Item) => {
    const line = lineById.get(it.lineId)!;
    return {
      key: it.id,
      itemId: it.id,
      product: itemTitle(it, "en"),
      referenceBrand: line.brand,
      model: line.models.join(", "),
    };
  }, []);
  const toggleRfq = (it: Item) => (has(it.id) ? removeLine(it.id) : addLine(rfqLineFor(it)));

  const open = openDetail;
  const close = closeDetail;

  const chips: { label: string; onRemove: () => void }[] = [
    ...filters.brands.map((b) => ({ label: brands.find((x) => slug(x) === b) ?? b, onRemove: () => setBrand(b) })),
    ...filters.models.map((m) => ({
      label: models.find((x) => slug(x.model) === m)?.model ?? m,
      onRemove: () => setFilters((f) => ({ ...f, models: f.models.filter((x) => x !== m) })),
    })),
    ...filters.families.map((id) => ({
      label: familyById.get(id)!.label[lang],
      onRemove: () => setFilters((f) => ({ ...f, families: f.families.filter((x) => x !== id) })),
    })),
    ...(filters.q.trim() ? [{ label: `“${filters.q.trim()}”`, onRemove: () => setFilters((f) => ({ ...f, q: "" })) }] : []),
  ];

  const askAnyway = () => {
    const b = filters.brands.map((x) => brands.find((y) => slug(y) === x)).filter(Boolean).join(", ");
    const m = filters.models.map((x) => models.find((y) => slug(y.model) === x)?.model ?? x).join(", ");
    const fam = filters.families.map((id) => familyById.get(id)!.label.en).join(", ");
    addLine({
      key: `free-${Date.now()}`,
      product: [fam, filters.q.trim()].filter(Boolean).join(" · "),
      referenceBrand: b,
      model: m,
    });
    document.getElementById("rfq")?.scrollIntoView({ behavior: "smooth" });
  };

  // contexto ativo: um fabricante (modo A) ou uma família (modo B)
  const ctxBrand = view === "engine" && filters.brands.length === 1 ? brands.find((b) => slug(b) === filters.brands[0]) : undefined;
  const ctxFamily = view === "family" && filters.families.length === 1 ? familyById.get(filters.families[0]) : undefined;
  const showDx = filters.brands.includes("imes") || filters.families.includes("analyzers");
  const x = X[lang];

  const pickBrand = (b: string) => setFilters((f) => ({ ...f, brands: f.brands.length === 1 && f.brands[0] === b ? [] : [b], models: [] }));
  const pickFamily = (id: string) => setFilters((f) => ({ ...f, families: f.families.length === 1 && f.families[0] === id ? [] : [id] }));

  return (
    <section id="products" className="bg-ice text-black" aria-labelledby="explorer-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-24 pt-[120px] md:pb-32 md:pt-[148px]">
        {/* abertura compacta: título, busca e modo */}
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <Eyebrow n={t.ex.label.split(" · ")[0]}>{t.ex.label.split(" · ")[1]}</Eyebrow>
            <h1 id="explorer-title" className="display mt-5 text-[clamp(40px,4.8vw,84px)] text-ink">
              {t.ex.title[0]}
              <br />
              <span className="text-ink-3">{t.ex.title[1]}</span>
            </h1>
          </div>
          <div className="md:col-span-6">
            <p className="max-w-[54ch] text-[15px] leading-relaxed text-ink-2">{x.origin}</p>
            <p className="mt-2 max-w-[60ch] text-[13px] leading-relaxed text-ink-3">{t.ex.notStock}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="search search-lg flex-1">
            <span className="sr-only">{t.ex.search}</span>
            <svg aria-hidden width="18" height="18" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            <input type="search" value={filters.q} onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))} placeholder={t.ex.search} autoComplete="off" />
          </label>
          <div className="seg" role="group" aria-label="View">
            {(["engine", "family"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="seg-btn">
                {v === "engine" ? t.ex.byEngine : t.ex.byFamily}
              </button>
            ))}
          </div>
        </div>

        {/* acesso rápido: fabricantes (A) ou famílias (B) */}
        {view === "engine" ? (
          <ul className="pick-grid pick-brands mt-8" aria-label={x.chooseBrand}>
            {brands.map((b) => {
              const s = slug(b);
              const ls = lines.filter((l) => l.brand === b);
              const n = items.filter((i) => ls.some((l) => l.id === i.lineId)).length;
              const on = filters.brands.includes(s);
              return (
                <li key={b}>
                  <button type="button" aria-pressed={on} onClick={() => pickBrand(s)} className="pick">
                    <span className="pick-name">{b}</span>
                    <span className="pick-meta">
                      {ls.flatMap((l) => l.models).join(" · ") || x.allModels}
                    </span>
                    <span className="pick-n">{n}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="pick-grid pick-families mt-8" aria-label={x.chooseFamily}>
            {families
              .filter((f) => f.id !== "separators")
              .map((f) => {
                const n = familyCounts.get(f.id) ?? 0;
                const on = filters.families.includes(f.id);
                const img = items.find((i) => i.familyId === f.id && i.image)?.image?.src;
                return (
                  <li key={f.id}>
                    <button type="button" aria-pressed={on} disabled={n === 0 && !on} onClick={() => pickFamily(f.id)} className="pick pick-fam">
                      <span className="pick-thumb" aria-hidden>
                        {img ? <img src={img} alt="" loading="lazy" decoding="async" /> : <FamilyGlyph id={f.id} />}
                      </span>
                      <span className="pick-name">{f.label[lang]}</span>
                      <span className="pick-n">{n}</span>
                    </button>
                  </li>
                );
              })}
          </ul>
        )}

        {/* contexto do fabricante ou da família escolhida */}
        {ctxBrand && <BrandContext brand={ctxBrand} filters={filters} onModel={setModel} onFamily={(id) => setFilters((c) => ({ ...c, families: toggle(c.families, id) }))} />}
        {ctxFamily && <FamilyContext id={ctxFamily.id} filters={filters} onBrand={setBrand} onModel={setModel} />}

        {/* filtros ativos, contagem, limpar */}
        <div className="mt-10 flex min-h-[40px] flex-wrap items-center gap-2 border-t border-ink/15 pt-5">
          <p className="label mr-3 text-ink" aria-live="polite">
            {hasFilters(filters) ? t.ex.results(results.length) : x.prompt}
          </p>
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={c.onRemove} className="chip chip-active" aria-label={`${t.ex.remove}: ${c.label}`}>
              {c.label}
              <span aria-hidden className="ml-1">×</span>
            </button>
          ))}
          {hasFilters(filters) && (
            <button type="button" onClick={() => setFilters(emptyFilters)} className="label ml-1 py-2 text-ink-3 underline underline-offset-4 hover:text-ink">
              {t.ex.clear}
            </button>
          )}
        </div>

        {/* resultados: só o que é relevante para a seleção (divulgação progressiva) */}
        {!hasFilters(filters) ? null : results.length === 0 ? (
          <div className="mt-12 border border-dashed border-ink/25 p-10 md:p-16">
            <h3 className="display text-[clamp(30px,3.4vw,56px)] text-ink">{t.ex.emptyTitle}</h3>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">{t.ex.emptyBody}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={askAnyway} className="cta cta-primary">
                {t.ex.emptyAsk}
                <span className="arrow" aria-hidden>→</span>
              </button>
              <button type="button" onClick={() => setFilters(emptyFilters)} className="cta cta-line">
                {t.ex.clear}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-14">
            {groups.map((g) => {
              const line = view === "engine" ? lineById.get(g.key)! : null;
              const fam = view === "family" ? familyById.get(g.key)! : null;
              return (
                <div key={g.key}>
                  <div className="flex items-baseline justify-between gap-6 border-b border-ink pb-3">
                    <h2 className="display text-[clamp(26px,2.6vw,42px)] text-ink">{line ? lineLabel(line) : fam!.label[lang]}</h2>
                    <span className="label shrink-0 text-ink-3">{String(g.items.length).padStart(2, "0")}</span>
                  </div>
                  <ul>
                    {g.items.map((it, n) => (
                      <Card key={it.id} index={n + 1} item={it} primary={view === "engine" ? "family" : "line"} inRfq={has(it.id)} onOpen={open} onToggle={() => toggleRfq(it)} />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* IMES: comparação dos analisadores quando o contexto pede */}
      {showDx && <DiagnosticsCompare />}

      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-24">
        {/* escopo institucional sem ficha */}
        <div className="grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="display text-[clamp(24px,2.2vw,34px)] text-ink">{t.ex.scopeTitle}</h3>
            <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-ink-3">{t.ex.scopeBody}</p>
          </div>
          <dl className="grid gap-6 text-[14px] md:col-span-8 md:grid-cols-3">
            <div>
              <dt className="label text-ink-3">{t.ex.scopeEngines}</dt>
              <dd className="mt-3 grid gap-1.5 text-ink">
                {scopeOnly.engines.map((e) => (
                  <span key={e.brand}>
                    <strong className="font-medium">{e.brand}</strong> <span className="text-ink-3">{e.models.length ? e.models.join(", ") : t.ex.scopeAll}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label text-ink-3">{t.ex.scopeTurbo}</dt>
              <dd className="mt-3 text-ink">{scopeOnly.turbochargers.join(" · ")}</dd>
            </div>
            <div>
              <dt className="label text-ink-3">{t.ex.scopeSep}</dt>
              <dd className="mt-3 text-ink">{scopeOnly.separators.join(" · ")}</dd>
            </div>
          </dl>
        </div>
        <p className="mt-12 max-w-[90ch] border-l-2 border-electric pl-4 text-[13px] leading-relaxed text-ink-2">{t.ex.disclaimer}</p>
      </div>

      {openId && itemById.has(openId) && (
        <ProductDetail item={itemById.get(openId)!} inRfq={has(openId)} onToggle={() => toggleRfq(itemById.get(openId)!)} onClose={close} />
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- contexto */
const X = {
  en: {
    origin: "Engine lines and component families documented by Marine Power International (MPI), the catalogue source. Choose a manufacturer or a component family, or search.",
    chooseBrand: "Choose a manufacturer",
    chooseFamily: "Choose a component family",
    prompt: "Choose a manufacturer or a component family, or search",
    allModels: "Engine components",
    lines: "Documented lines",
    families: "Component families",
    models: "Engine models",
    refineBrand: "Refine by manufacturer",
    source: "Source",
    items: (n: number) => `${n} documented ${n === 1 ? "item" : "items"}`,
    photo: "Photo from the source document",
    noPhoto: "No verified photo for this selection yet. Images are added only from source documents.",
    all: "All",
  },
  pt: {
    origin: "Linhas de motor e famílias de componentes documentadas pela Marine Power International (MPI), fonte do catálogo. Escolha um fabricante ou uma família de componentes, ou pesquise.",
    chooseBrand: "Escolha um fabricante",
    chooseFamily: "Escolha uma família de componentes",
    prompt: "Escolha um fabricante ou uma família de componentes, ou pesquise",
    allModels: "Componentes de motor",
    lines: "Linhas documentadas",
    families: "Famílias de componentes",
    models: "Modelos de motor",
    refineBrand: "Refinar por fabricante",
    source: "Fonte",
    items: (n: number) => `${n} ${n === 1 ? "item documentado" : "itens documentados"}`,
    photo: "Foto do documento de origem",
    noPhoto: "Ainda sem foto verificada para esta seleção. Imagens entram só a partir dos documentos de origem.",
    all: "Todos",
  },
};

/** Imagem de referência publicada pelo próprio fabricante (crédito no selo). */
const EQUIP: Record<string, { src: string; credit: string; model: string }> = {
  "Wärtsilä": { src: "/assets/equipment/wartsila.webp", credit: "wartsila.com", model: "Wärtsilä 20" },
  MAN: { src: "/assets/equipment/man.webp", credit: "everllence.com", model: "MAN L23/30H Mk3" },
  MaK: { src: "/assets/equipment/mak.webp", credit: "cat.com", model: "MaK M 32 E" },
  "Hyundai HiMSEN": { src: "/assets/equipment/himsen.webp", credit: "hyundai-engine.com", model: "HiMSEN H21/32" },
  IMES: { src: "/assets/equipment/imes.webp", credit: "imes.de", model: "EPM Next Generation" },
  "fam:turbo": { src: "/assets/equipment/turbo.webp", credit: "everllence.com", model: "TCA turbocharger" },
};
const EQ_NOTE = {
  en: (m: string) => `Reference image published by the manufacturer (${m}). Shown for identification only.`,
  pt: (m: string) => `Imagem de referência publicada pelo fabricante (${m}). Apenas para identificação.`,
};

function EquipFigure({ k }: { k: string }) {
  const { lang } = useApp();
  const eq = EQUIP[k];
  if (!eq) return null;
  return (
    <figure>
      <div className="equip-plate">
        <img src={eq.src} alt={eq.model} loading="lazy" decoding="async" />
        <span className="photo-tag">{eq.credit}</span>
      </div>
      <figcaption className="mt-2 text-[12px] text-ink-3">{EQ_NOTE[lang](eq.model)}</figcaption>
    </figure>
  );
}

function Gallery({ list, fallback }: { list: Item[]; fallback: React.ReactNode }) {
  const { lang } = useApp();
  const shots = list.filter((i) => i.image).slice(0, 3);
  if (!shots.length)
    return (
      <div className="ctx-plate ctx-empty">
        {fallback}
        <p className="absolute bottom-4 left-4 right-4 text-[12px] leading-snug text-ink-3">{X[lang].noPhoto}</p>
      </div>
    );
  return (
    <figure>
      <div className={`ctx-gallery ctx-n${shots.length}`}>
        {shots.map((i) => (
          <div key={i.id} className={`ctx-plate ${i.familyId === "analyzers" ? "bg-white" : "bg-black"}`}>
            <img src={i.image!.src} alt={`${itemTitle(i, lang)}, ${lineLabel(lineById.get(i.lineId)!)}`} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-[12px] text-ink-3">{X[lang].photo}</figcaption>
    </figure>
  );
}

function BrandContext({
  brand,
  filters,
  onModel,
  onFamily,
}: {
  brand: string;
  filters: Filters;
  onModel: (m: string) => void;
  onFamily: (id: string) => void;
}) {
  const { lang } = useApp();
  const x = X[lang];
  const ls = lines.filter((l) => l.brand === brand);
  const its = items.filter((i) => ls.some((l) => l.id === i.lineId));
  const famIds = families.filter((f) => its.some((i) => i.familyId === f.id));
  const models = ls.flatMap((l) => l.models);
  return (
    <div className="ctx mt-10 grid gap-10 lg:grid-cols-12" key={brand}>
      <div className="min-w-0 lg:col-span-5">
        <p className="text-[13px] text-ink-3">{x.items(its.length)}</p>
        <h2 className="display mt-2 text-[clamp(44px,5vw,88px)] text-ink">{brand}</h2>
        <p className="mt-6 text-[13px] text-ink-3">{x.lines}</p>
        <ul className="mt-2 border-t border-rule">
          {ls.map((l) => (
            <li key={l.id} className="flex flex-col gap-1 border-b border-rule py-3 text-[15px] text-ink sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="font-medium">{lineLabel(l)}</span>
              <span className="text-[12px] text-ink-3">
                {x.source}: {l.source.file.replace(".pdf", "")} · {formatDate(l.source.date, lang)}
              </span>
            </li>
          ))}
        </ul>
        {models.length > 1 && (
          <>
            <p className="mt-6 text-[13px] text-ink-3">{x.models}</p>
            <div className="chip-row mt-2">
              {models.map((m) => (
                <button key={m} type="button" aria-pressed={filters.models.includes(slug(m))} onClick={() => onModel(slug(m))} className={`chip ${filters.models.includes(slug(m)) ? "chip-on" : ""}`}>
                  {m}
                </button>
              ))}
            </div>
          </>
        )}
        {famIds.length > 1 && (
          <>
            <p className="mt-6 text-[13px] text-ink-3">{x.families}</p>
            <div className="chip-row mt-2">
              {famIds.map((f) => {
                const n = filterItems({ ...filters, families: [] }).filter((i) => i.familyId === f.id).length;
                const on = filters.families.includes(f.id);
                return (
                  <button key={f.id} type="button" aria-pressed={on} disabled={!n && !on} onClick={() => onFamily(f.id)} className={`chip ${on ? "chip-on" : ""}`}>
                    {f.label[lang]}
                    <span className="chip-n">{n}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
      <div className="min-w-0 lg:col-span-7">
        {EQUIP[brand] ? (
          <>
            <EquipFigure k={brand} />
            {its.some((i) => i.image) && (
              <div className="mt-6">
                <Gallery list={its} fallback={null} />
              </div>
            )}
          </>
        ) : (
          <Gallery list={its} fallback={<span className="ctx-word">{models.join(" · ") || brand}</span>} />
        )}
      </div>
    </div>
  );
}

function FamilyContext({
  id,
  filters,
  onBrand,
  onModel,
}: {
  id: string;
  filters: Filters;
  onBrand: (b: string) => void;
  onModel: (m: string) => void;
}) {
  const { lang } = useApp();
  const x = X[lang];
  const fam = familyById.get(id)!;
  const its = items.filter((i) => i.familyId === id);
  const bs = brands.filter((b) => its.some((i) => lineById.get(i.lineId)!.brand === b));
  const ms = modelsFor(filters.brands).filter(({ model }) => its.some((i) => lineById.get(i.lineId)!.models.includes(model)));
  return (
    <div className="ctx mt-10 grid gap-10 lg:grid-cols-12" key={id}>
      <div className="min-w-0 lg:col-span-5">
        <p className="text-[13px] text-ink-3">{x.items(its.length)}</p>
        <h2 className="display mt-2 text-[clamp(40px,4.4vw,76px)] text-ink">{fam.label[lang]}</h2>
        {bs.length > 1 && (
          <>
            <p className="mt-6 text-[13px] text-ink-3">{x.refineBrand}</p>
            <div className="chip-row mt-2">
              {bs.map((b) => (
                <button key={b} type="button" aria-pressed={filters.brands.includes(slug(b))} onClick={() => onBrand(slug(b))} className={`chip ${filters.brands.includes(slug(b)) ? "chip-on" : ""}`}>
                  {b}
                </button>
              ))}
            </div>
          </>
        )}
        {ms.length > 1 && (
          <>
            <p className="mt-6 text-[13px] text-ink-3">{x.models}</p>
            <div className="chip-row mt-2">
              {ms.map(({ brand, model }) => (
                <button key={brand + model} type="button" aria-pressed={filters.models.includes(slug(model))} onClick={() => onModel(slug(model))} className={`chip ${filters.models.includes(slug(model)) ? "chip-on" : ""}`}>
                  {filters.brands.length === 1 ? model : `${brand} ${model}`}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="min-w-0 lg:col-span-7">
        {EQUIP[`fam:${id}`] ? (
          <>
            <EquipFigure k={`fam:${id}`} />
            {its.some((i) => i.image) && (
              <div className="mt-6">
                <Gallery list={its} fallback={null} />
              </div>
            )}
          </>
        ) : (
          <Gallery list={its} fallback={<FamilyGlyph id={id} large />} />
        )}
      </div>
    </div>
  );
}

/** Marca gráfica neutra por família quando não há foto: número e nome, sem desenhar peça. */
function FamilyGlyph({ id, large = false }: { id: string; large?: boolean }) {
  const f = familyById.get(id)!;
  return <span className={`fam-glyph ${large ? "fam-glyph-lg" : ""}`}>{String(f.order).padStart(2, "0")}</span>;
}

function Card({
  item,
  index,
  primary,
  inRfq,
  onOpen,
  onToggle,
}: {
  item: Item;
  index: number;
  primary: "family" | "line";
  inRfq: boolean;
  onOpen: (id: string, el: HTMLElement | null) => void;
  onToggle: () => void;
}) {
  const { lang } = useApp();
  const t = COPY[lang];
  const line = lineById.get(item.lineId)!;
  const fam = familyById.get(item.familyId)!;
  const title = primary === "family" ? itemTitle(item, lang) : lineLabel(line);
  const kicker = primary === "family" ? `${t.ex.reference}: ${lineLabel(line)}` : fam.label[lang];
  const shown = item.components.slice(0, 4);
  const rest = item.components.length - shown.length;
  const btn = useRef<HTMLButtonElement>(null);

  // Linha editorial em vez de card: a maioria dos itens ainda não tem foto
  // utilizável, e uma grade de quadros vazios não ajuda ninguém numa reunião.
  return (
    <li className="group row">
      <button
        ref={btn}
        type="button"
        onClick={() => onOpen(item.id, btn.current)}
        className="row-main text-left"
        aria-label={`${t.ex.details}: ${itemTitle(item, lang)}, ${lineLabel(line)}`}
      >
        <span className="row-media">
          {item.image ? (
            <span className={`thumb ${item.familyId === "analyzers" ? "tile-white" : "tile-black"}`}>
              {/* foto real extraída do documento de origem, só reenquadrada */}
              <img src={item.image.src} alt="" loading="lazy" decoding="async" />
            </span>
          ) : (
            <span className="row-num" aria-hidden>
              {String(index).padStart(2, "0")}
            </span>
          )}
        </span>
        <span className="block min-w-0">
          <span className="label block text-[#5b6672]">{kicker}</span>
          <span className="display mt-2 block text-[clamp(26px,2.3vw,36px)] text-black transition-colors group-hover:text-electric" style={{ lineHeight: 0.98 }}>
            {title}
          </span>
        </span>
      </button>
      <p className="row-comps text-[14px] leading-relaxed text-[#3c4650]">
        {shown.map((c) => c.name[lang]).join(" · ")}
        {rest > 0 && <span className="text-[#7b8792]"> · {t.ex.more(rest)}</span>}
      </p>
      <div className="row-actions">
        <button type="button" onClick={() => onOpen(item.id, btn.current)} className="label py-2 text-[#3c4650] underline underline-offset-4 hover:text-black" tabIndex={-1} aria-hidden>
          {t.ex.details}
        </button>
        <button type="button" onClick={onToggle} aria-pressed={inRfq} className={`mini ${inRfq ? "mini-on" : ""}`}>
          <span aria-hidden>{inRfq ? "✓" : "+"}</span>
          {inRfq ? t.ex.added : t.ex.add}
        </button>
      </div>
    </li>
  );
}
