// Catálogo editorial: linhas e famílias documentadas, nunca SKU, estoque ou preço.
// Dados gerados por scripts/build-catalog.py a partir dos flyers.
import raw from "@/content/catalog.json";

export type Lang = "en" | "pt";
export type L10n = Record<Lang, string>;

export type Component = { name: L10n; qualifier?: L10n; page: number };
export type Family = { id: string; label: L10n; order: number };
export type Line = {
  id: string;
  brand: string;
  models: string[];
  kind: string;
  documented: string;
  flags: string[];
  source: { file: string; pages: number; date: string };
};
export type Item = {
  id: string;
  lineId: string;
  familyId: string;
  components: Component[];
  title?: L10n;
  summary?: L10n;
  specs?: { label: L10n; value: string }[];
  manufacturerPartNumbers?: { pn: string; label: L10n }[];
  manufacturer?: string;
  image?: { src: string; sourceImage: string; origin: string };
  source: { file: string; pages: number[]; date: string };
  status: string;
};
export type ScopeOnly = {
  source: { file: string; pages: number[]; date: string };
  engines: { brand: string; models: string[] }[];
  turbochargers: string[];
  separators: string[];
};

export const families = raw.families as Family[];
export const lines = raw.lines as Line[];
export const items = raw.items as Item[];
export const scopeOnly = raw.scopeOnly as ScopeOnly;

export const lineById = new Map(lines.map((l) => [l.id, l]));
export const familyById = new Map(families.map((f) => [f.id, f]));
export const itemById = new Map(items.map((i) => [i.id, i]));

/** Fabricantes de referência na ordem do briefing. */
export const brands = ["Wärtsilä", "MaK", "MAN", "Hyundai HiMSEN", "Yanmar", "IMES"].filter((b) =>
  lines.some((l) => l.brand === b),
);

export const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function lineLabel(line: Line) {
  return line.models.length ? `${line.brand} ${line.models.join(" · ")}` : line.brand;
}

export function itemTitle(item: Item, lang: Lang) {
  if (item.title) return item.title[lang];
  return familyById.get(item.familyId)!.label[lang];
}

/** Texto pesquisável de cada item (EN + PT), calculado uma vez. */
const haystack = new Map<string, string>(
  items.map((it) => {
    const line = lineById.get(it.lineId)!;
    const fam = familyById.get(it.familyId)!;
    const parts = [
      line.brand,
      ...line.models,
      line.models.map((m) => m.replace(/[^a-z0-9]/gi, "")).join(" "),
      fam.label.en,
      fam.label.pt,
      it.title?.en ?? "",
      it.title?.pt ?? "",
      ...it.components.flatMap((c) => [c.name.en, c.name.pt]),
    ];
    return [it.id, fold(parts.join(" | "))];
  }),
);

export type Filters = {
  brands: string[]; // slugs
  models: string[]; // slugs
  families: string[]; // ids
  q: string;
};

export const emptyFilters: Filters = { brands: [], models: [], families: [], q: "" };

export function hasFilters(f: Filters) {
  return f.brands.length + f.models.length + f.families.length > 0 || f.q.trim() !== "";
}

/** Dentro do mesmo grupo: OU. Entre grupos: E. Busca: todos os termos. */
export function filterItems(f: Filters, ignore?: "families" | "brands" | "models"): Item[] {
  const terms = fold(f.q).split(/\s+/).filter(Boolean);
  return items.filter((it) => {
    const line = lineById.get(it.lineId)!;
    if (ignore !== "brands" && f.brands.length && !f.brands.includes(slug(line.brand))) return false;
    if (ignore !== "models" && f.models.length && !line.models.some((m) => f.models.includes(slug(m)))) return false;
    if (ignore !== "families" && f.families.length && !f.families.includes(it.familyId)) return false;
    if (terms.length) {
      const h = haystack.get(it.id)!;
      if (!terms.every((t) => h.includes(t))) return false;
    }
    return true;
  });
}

/** Modelos disponíveis para os fabricantes selecionados (ou todos). */
export function modelsFor(brandSlugs: string[]) {
  const out: { brand: string; model: string }[] = [];
  for (const l of lines) {
    if (brandSlugs.length && !brandSlugs.includes(slug(l.brand))) continue;
    for (const m of l.models) if (l.kind === "engine-components") out.push({ brand: l.brand, model: m });
  }
  return out;
}

export function brandOfModel(modelSlug: string) {
  const l = lines.find((x) => x.models.some((m) => slug(m) === modelSlug));
  return l ? slug(l.brand) : undefined;
}

export function filtersToQuery(f: Filters, extra: Record<string, string | undefined> = {}) {
  const p = new URLSearchParams();
  if (f.brands.length) p.set("brand", f.brands.join(","));
  if (f.models.length) p.set("model", f.models.join(","));
  if (f.families.length) p.set("family", f.families.join(","));
  if (f.q.trim()) p.set("q", f.q.trim());
  for (const [k, v] of Object.entries(extra)) if (v) p.set(k, v);
  return p;
}

export function queryToFilters(p: URLSearchParams): Filters {
  const list = (k: string) => (p.get(k) ?? "").split(",").filter(Boolean);
  const famIds = new Set(families.map((x) => x.id));
  return {
    brands: list("brand").filter((b) => brands.some((x) => slug(x) === b)),
    models: list("model"),
    families: list("family").filter((x) => famIds.has(x)),
    q: p.get("q") ?? "",
  };
}

export function formatDate(d: string, lang: Lang) {
  const [y, m, day] = d.split("-");
  if (!day) return lang === "pt" ? `${m}/${y}` : `${m}/${y}`;
  return `${day}/${m}/${y}`;
}
