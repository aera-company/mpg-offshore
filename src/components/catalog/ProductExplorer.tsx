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
import { ProductDetail } from "@/components/catalog/ProductDetail";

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

  return (
    <section id="products" className="bg-ice text-black" aria-labelledby="explorer-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] pb-24 pt-24 md:pb-36 md:pt-36">
        {/* cabeçalho editorial */}
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal className="label flex items-center gap-3 text-[#5b6672]">
              <span className="inline-block h-px w-10 bg-electric" />
              {t.ex.label}
            </p>
            <h2 data-reveal id="explorer-title" className="display mt-6 text-[clamp(44px,6.4vw,112px)] text-black">
              {t.ex.title[0]}
              <br />
              {t.ex.title[1]}
              <span className="text-electric">.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-[#3c4650]">{t.ex.intro}</p>
            <p className="mt-4 max-w-[52ch] text-[13px] leading-relaxed text-[#5b6672]">{t.ex.notStock}</p>
          </div>
        </div>

        {/* controles */}
        <div className="mt-14 border-t border-black/15 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="seg" role="group" aria-label="View">
              {(["engine", "family"] as const).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="seg-btn">
                  {v === "engine" ? t.ex.byEngine : t.ex.byFamily}
                </button>
              ))}
            </div>
            <label className="search">
              <span className="sr-only">{t.ex.search}</span>
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
                <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <input
                type="search"
                value={filters.q}
                onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                placeholder={t.ex.search}
                autoComplete="off"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-5">
            <FilterRow label={t.ex.brand}>
              {brands.map((b) => (
                <Chip key={b} on={filters.brands.includes(slug(b))} onClick={() => setBrand(slug(b))}>
                  {b}
                </Chip>
              ))}
            </FilterRow>
            {models.length > 0 && (
              <FilterRow label={t.ex.model}>
                {models.map(({ brand, model }) => (
                  <Chip key={brand + model} on={filters.models.includes(slug(model))} onClick={() => setModel(slug(model))}>
                    {filters.brands.length === 1 ? model : `${brand} ${model}`}
                  </Chip>
                ))}
              </FilterRow>
            )}
            <FilterRow label={t.ex.family}>
              {families
                .filter((f) => f.id !== "separators")
                .map((f) => {
                  const n = familyCounts.get(f.id) ?? 0;
                  const on = filters.families.includes(f.id);
                  return (
                    <Chip
                      key={f.id}
                      on={on}
                      disabled={n === 0 && !on}
                      onClick={() => setFilters((cur) => ({ ...cur, families: toggle(cur.families, f.id) }))}
                    >
                      {f.label[lang]}
                      <span className="chip-n">{n}</span>
                    </Chip>
                  );
                })}
            </FilterRow>
          </div>

          <div className="mt-6 flex min-h-[40px] flex-wrap items-center gap-2 border-t border-black/15 pt-5">
            <p className="label mr-3 text-black" aria-live="polite">
              {t.ex.results(results.length)}
            </p>
            {chips.map((c) => (
              <button key={c.label} type="button" onClick={c.onRemove} className="chip chip-active" aria-label={`${t.ex.remove}: ${c.label}`}>
                {c.label}
                <span aria-hidden className="ml-1">×</span>
              </button>
            ))}
            {hasFilters(filters) && (
              <button type="button" onClick={() => setFilters(emptyFilters)} className="label ml-1 py-2 text-[#5b6672] underline underline-offset-4 hover:text-black">
                {t.ex.clear}
              </button>
            )}
          </div>
        </div>

        {/* resultados */}
        {results.length === 0 ? (
          <div className="mt-12 border border-dashed border-black/25 p-10 md:p-16">
            <h3 className="display text-[clamp(30px,3.4vw,56px)] text-black">{t.ex.emptyTitle}</h3>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-[#3c4650]">{t.ex.emptyBody}</p>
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
          <div className="mt-12 grid gap-16">
            {groups.map((g) => {
              const line = view === "engine" ? lineById.get(g.key)! : null;
              const fam = view === "family" ? familyById.get(g.key)! : null;
              return (
                <div key={g.key}>
                  <div className="flex items-baseline justify-between gap-6 border-b border-black pb-3">
                    <h3 className="display text-[clamp(30px,3.2vw,52px)] text-black" style={{ lineHeight: 0.95 }}>
                      {line ? lineLabel(line) : fam!.label[lang]}
                    </h3>
                    <span className="label shrink-0 text-[#5b6672]">
                      {line ? `${line.source.file.replace(".pdf", "")}` : ""} {String(g.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul>
                    {g.items.map((it, n) => (
                      <Card
                        key={it.id}
                        index={n + 1}
                        item={it}
                        primary={view === "engine" ? "family" : "line"}
                        inRfq={has(it.id)}
                        onOpen={open}
                        onToggle={() => toggleRfq(it)}
                      />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {/* escopo institucional sem ficha */}
        <div className="mt-24 grid gap-8 border-t border-black/15 pt-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="display text-[clamp(26px,2.4vw,38px)] text-black" style={{ lineHeight: 0.95 }}>
              {t.ex.scopeTitle}
            </h3>
            <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-[#5b6672]">{t.ex.scopeBody}</p>
          </div>
          <dl className="grid gap-6 text-[14px] md:col-span-8 md:grid-cols-3">
            <div>
              <dt className="label text-[#5b6672]">{t.ex.scopeEngines}</dt>
              <dd className="mt-3 grid gap-1.5 text-[#1b2229]">
                {scopeOnly.engines.map((e) => (
                  <span key={e.brand}>
                    <strong className="font-medium">{e.brand}</strong>{" "}
                    <span className="text-[#5b6672]">{e.models.length ? e.models.join(", ") : t.ex.scopeAll}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label text-[#5b6672]">{t.ex.scopeTurbo}</dt>
              <dd className="mt-3 text-[#1b2229]">{scopeOnly.turbochargers.join(" · ")}</dd>
            </div>
            <div>
              <dt className="label text-[#5b6672]">{t.ex.scopeSep}</dt>
              <dd className="mt-3 text-[#1b2229]">{scopeOnly.separators.join(" · ")}</dd>
            </div>
          </dl>
        </div>

        <p className="mt-12 max-w-[90ch] border-l-2 border-electric pl-4 text-[13px] leading-relaxed text-[#3c4650]">
          {t.ex.disclaimer}
        </p>
      </div>

      {openId && itemById.has(openId) && (
        <ProductDetail
          item={itemById.get(openId)!}
          inRfq={has(openId)}
          onToggle={() => toggleRfq(itemById.get(openId)!)}
          onClose={close}
        />
      )}
    </section>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[200px_1fr] md:items-start">
      <p className="label pt-2 text-[#5b6672]">{label}</p>
      <div className="chip-row">{children}</div>
    </div>
  );
}

function Chip({
  on,
  disabled,
  onClick,
  children,
}: {
  on: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" aria-pressed={on} disabled={disabled} onClick={onClick} className={`chip ${on ? "chip-on" : ""}`}>
      {children}
    </button>
  );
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
