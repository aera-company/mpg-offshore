"use client";

// Estado compartilhado da página: idioma e lista de consulta (RFQ).
// Persistência local guarda só os itens da lista. Nenhum dado pessoal é gravado.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/catalog";

export type RfqLine = {
  key: string; // itemId ou id de linha livre
  itemId?: string;
  product: string;
  referenceBrand: string;
  model: string;
  partNumber: string;
  quantity: number;
  note: string;
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  rfq: RfqLine[];
  addLine: (l: Omit<RfqLine, "partNumber" | "quantity" | "note"> & Partial<RfqLine>) => void;
  updateLine: (key: string, patch: Partial<RfqLine>) => void;
  removeLine: (key: string) => void;
  clearLines: () => void;
  has: (key: string) => boolean;
  /** Item aberto no painel de detalhe (qualquer seção pode abrir). */
  detailId: string | null;
  openDetail: (id: string, trigger?: HTMLElement | null) => void;
  closeDetail: () => void;
};

const AppCtx = createContext<Ctx | null>(null);
const STORE = "mpg.rfq.lines.v1";

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [rfq, setRfq] = useState<RfqLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const openDetail = useCallback((id: string, el?: HTMLElement | null) => {
    trigger.current = el ?? null;
    setDetailId(id);
  }, []);
  const closeDetail = useCallback(() => {
    setDetailId(null);
    trigger.current?.focus(); // devolve o foco a quem abriu
  }, []);

  // hidratação a partir da URL e do armazenamento local (uma vez)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    // idioma: URL primeiro; sem parâmetro, o último escolhido nesta aba (home ↔ /products)
    let l = p.get("lang");
    try {
      if (!l) l = window.sessionStorage.getItem("mpg.lang");
    } catch {
      /* ignore */
    }
    let stored: RfqLine[] = [];
    try {
      const rawStore = window.localStorage.getItem(STORE);
      if (rawStore) stored = JSON.parse(rawStore) as RfqLine[];
    } catch {
      /* armazenamento indisponível: segue sem persistir */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única de estado externo (URL e localStorage) após a hidratação
    if (l === "pt" || l === "en") setLangState(l);
    if (Array.isArray(stored) && stored.length) setRfq(stored);
    setLoaded(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    try {
      window.sessionStorage.setItem("mpg.lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORE, JSON.stringify(rfq));
    } catch {
      /* ignore */
    }
  }, [rfq, loaded]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.sessionStorage.setItem("mpg.lang", l);
    } catch {
      /* ignore */
    }
    // troca de idioma preserva filtros e lista: só o parâmetro lang muda
    const p = new URLSearchParams(window.location.search);
    if (l === "en") p.delete("lang");
    else p.set("lang", l);
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      rfq,
      addLine: (l) =>
        setRfq((cur) =>
          cur.some((x) => x.key === l.key)
            ? cur
            : [...cur, { partNumber: "", quantity: 1, note: "", ...l }],
        ),
      updateLine: (key, patch) => setRfq((cur) => cur.map((x) => (x.key === key ? { ...x, ...patch } : x))),
      removeLine: (key) => setRfq((cur) => cur.filter((x) => x.key !== key)),
      clearLines: () => setRfq([]),
      has: (key) => rfq.some((x) => x.key === key),
      detailId,
      openDetail,
      closeDetail,
    }),
    [lang, setLang, rfq, detailId, openDetail, closeDetail],
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp fora do AppStateProvider");
  return c;
}
