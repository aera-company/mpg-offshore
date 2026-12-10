// Base de cases (V03). Fonte única: apresentação MPG Offshore · GAVEA GROUP, p.3.
// Cada registro guarda só o que a página diz. Sem resultados, métricas, datas
// ou imagens. Empresa executora e autorização: a confirmar caso a caso.
//
// PRIVACIDADE: os nomes de clientes NÃO ficam no repositório (ele é público).
// Os dados entram só pela variável NEXT_PUBLIC_PRIVATE_CASES (JSON em base64,
// gerada a partir de MPG/docs-private/cases.private.json): .env.local na máquina
// e variável de ambiente na Vercel. Fora do código versionado.
// Exibição: NEXT_PUBLIC_PRIVATE_PREVIEW=1 (prévia, com aviso) ou
// NEXT_PUBLIC_SHOW_REFERENCES=1 (site publicado, por decisão do Tiago em 09/12/2026).
import type { Lang } from "@/lib/catalog";

type L10n = Record<Lang, string>;

export type Case = {
  id: string;
  client: string; // como aparece no material
  sector: L10n;
  scope: L10n; // texto da apresentação, sem complemento
  equipment?: string; // referência de equipamento citada, quando houver
  featured: boolean;
  source: { file: string; page: number };
  executedBy: "to-be-confirmed";
  authorization: "pending";
};

/** Referências de clientes e logos de terceiros ligadas. */
export const REFERENCES_ON =
  process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === "1" || process.env.NEXT_PUBLIC_SHOW_REFERENCES === "1";

type PrivateCases = { cases: Case[]; clients: string[] };

function load(): PrivateCases {
  const raw = process.env.NEXT_PUBLIC_PRIVATE_CASES;
  if (!REFERENCES_ON || !raw) return { cases: [], clients: [] };
  try {
    const bin = atob(raw);
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    return JSON.parse(json) as PrivateCases;
  } catch {
    return { cases: [], clients: [] };
  }
}

const data = load();

export const CASES: Case[] = data.cases;
export const CLIENTS_NAMED: string[] = data.clients;

// Fabricantes citados como referência de equipamento (não são clientes).
export const OEM_REFERENCED = ["Wärtsilä", "MaK", "MAN", "Bergen Engines", "ABB", "Kawasaki", "Schottel"];

export const SHOW_CASES = REFERENCES_ON && CASES.length > 0;
