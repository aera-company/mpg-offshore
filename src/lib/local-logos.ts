// Só no servidor: lista os logos de terceiros que existem no disco
// (public/assets/brand/clients e manufacturers). Sem as referências ligadas,
// a lista vem vazia e a página usa os nomes em texto.
import fs from "node:fs";
import path from "node:path";
import type { LocalLogos } from "@/components/sections/Chapters";

function read(dir: string) {
  const out: Record<string, string> = {};
  if (process.env.NEXT_PUBLIC_PRIVATE_PREVIEW !== "1" && process.env.NEXT_PUBLIC_SHOW_REFERENCES !== "1") return out;
  const abs = path.join(process.cwd(), "public/assets/brand", dir);
  try {
    for (const f of fs.readdirSync(abs)) {
      const m = f.match(/^(.+)\.(svg|png|webp)$/i);
      if (m) out[m[1].toLowerCase().replace(/[^a-z0-9]/g, "")] = `/assets/brand/${dir}/${f}`;
    }
  } catch {
    /* pasta ausente: sem logos */
  }
  return out;
}

export function localLogos(): LocalLogos {
  return { clients: read("clients"), manufacturers: read("manufacturers") };
}
