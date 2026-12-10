"use client";

// V05 · Capítulo 02. Joint venture como equação:
// GAVEA GROUP + Marine Power Services = MPG Offshore.

import { CHAPTERS } from "@/content/chapters";
import { useApp } from "@/lib/app-state";
import { V5 } from "@/content/v05";

export function JointVentureV05() {
  const { lang } = useApp();
  const jv = CHAPTERS[lang].jv;
  const v = V5[lang].jv;
  return (
    <section id="company" className="v5-jv" aria-labelledby="v5-jv-title">
      <div className="v5-jv-head">
        <h2 id="v5-jv-title" className="v5-h2">
          {v.title[0]}
          <br />
          {v.title[1]}
        </h2>
        <p className="v5-lede">{jv.lede}</p>
      </div>

      <div className="v5-jv-eq">
        <article className="v5-jv-part">
          <div className="v5-jv-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/scenes/jv-gavea-1800.webp" alt="" loading="lazy" />
          </div>
          <div className="v5-jv-id">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v5-jv-logo" src="/assets/brand/partners/gavea-group-ink.webp" alt="GAVEA GROUP" />
            <p className="v5-jv-role">{v.gaveaRole}</p>
            <p className="v5-jv-items">{jv.gavea.items.join(" · ")}</p>
          </div>
        </article>

        <span className="v5-jv-op" aria-hidden="true">
          +
        </span>

        <article className="v5-jv-part">
          <div className="v5-jv-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/scenes/jv-mps-1800.webp" alt="" loading="lazy" />
          </div>
          <div className="v5-jv-id">
            <p className="v5-jv-word">Marine Power Services</p>
            <p className="v5-jv-role">{v.mpsRole}</p>
            <p className="v5-jv-items">{jv.mps.items.join(" · ")}</p>
          </div>
        </article>

        <span className="v5-jv-op" aria-hidden="true">
          =
        </span>

        <article className="v5-jv-result">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="v5-jv-mpg" src="/assets/brand/mpg-offshore-white.png" alt="MPG Offshore" />
          <p className="v5-jv-result-title">{v.result}</p>
          <ol className="v5-jv-flow">
            {v.flow.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
