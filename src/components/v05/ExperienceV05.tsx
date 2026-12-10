"use client";

// V05 · Capítulo 04. Experiência comprovada.
// Separação rígida: operações (cases), clientes e fabricantes de equipamento.
// Cases e logos de terceiros só aparecem com REFERENCES_ON (ver cases.ts).

import { CHAPTERS } from "@/content/chapters";
import { CASES, REFERENCES_ON, SHOW_CASES } from "@/content/cases";
import { useApp } from "@/lib/app-state";
import { V5 } from "@/content/v05";

type Logo = { n: string; f: string; h: number };

const CLIENTS: Logo[] = [
  { n: "Petrobras", f: "clients/petrobras.svg", h: 26 },
  { n: "Eletronorte", f: "clients/eletronorte.png", h: 48 },
  { n: "Subsea7", f: "clients/subsea7.svg", h: 22 },
  { n: "Oceânica", f: "clients/oceanica.png", h: 22 },
  { n: "Ventura", f: "clients/ventura.png", h: 34 },
  { n: "OSM Thome", f: "clients/osm-thome.png", h: 52 },
];
const OEM: Logo[] = [
  { n: "Wärtsilä", f: "manufacturers/wartsila.svg", h: 30 },
  { n: "MAN", f: "manufacturers/man.svg", h: 34 },
  { n: "MaK", f: "manufacturers/mak.svg", h: 22 },
  { n: "Kawasaki", f: "manufacturers/kawasaki.svg", h: 18 },
  { n: "ABB", f: "manufacturers/abb.svg", h: 22 },
  { n: "Bergen Engines", f: "manufacturers/bergen-engines.svg", h: 30 },
];

function Logos({ list }: { list: Logo[] }) {
  return (
    <ul className="v5-logos">
      {list.map((l) => (
        <li key={l.n}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assets/brand/${l.f}`} alt={l.n} loading="lazy" style={{ height: l.h }} />
        </li>
      ))}
    </ul>
  );
}

export function ExperienceV05() {
  const { lang } = useApp();
  const v = V5[lang].experience;
  const g = CHAPTERS[lang].global;
  const cases = [...CASES].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 6);

  return (
    <section id="experience" className="v5-xp" aria-labelledby="v5-xp-title">
      <div className="v5-xp-head">
        <h2 id="v5-xp-title" className="v5-h2">
          {v.title[0]}
          <br />
          {v.title[1]}
        </h2>
      </div>

      <div className="v5-xp-grid">
        <div className="v5-xp-years">
          <p className="v5-big">
            15+<span>{v.years}</span>
          </p>
          <p className="v5-jv-years-l">{v.yearsLabel}</p>
          <ol className="v5-jv-time">
            {g.timeline.map((x) => (
              <li key={x.y}>
                <b>{x.y}</b>
                <span>{x.t}</span>
              </li>
            ))}
          </ol>
        </div>

        {SHOW_CASES && (
          <div className="v5-xp-cases">
            <p className="v5-brand-label">{v.cases}</p>
            <ul>
              {cases.map((c) => (
                <li key={c.id}>
                  <span className="v5-case-client">{c.client}</span>
                  <span className="v5-case-scope">{c.scope[lang]}</span>
                  <span className="v5-case-sector">{c.sector[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {REFERENCES_ON && (
        <div className="v5-jv-brands v5-xp-brands">
          <div>
            <p className="v5-brand-label">{v.clients}</p>
            <Logos list={CLIENTS} />
          </div>
          <div>
            <p className="v5-brand-label">
              {v.equipment} <span className="v5-brand-note">· {v.equipNote}</span>
            </p>
            <Logos list={OEM} />
          </div>
        </div>
      )}
    </section>
  );
}
