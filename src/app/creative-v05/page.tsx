import { HeroV05, type HeadlineKey } from "@/components/v05/HeroV05";
import { ServicesShowcase } from "@/components/v05/ServicesShowcase";
import { JointVentureV05 } from "@/components/v05/JointVentureV05";
import { ExperienceV05 } from "@/components/v05/ExperienceV05";
import { RequestPanel } from "@/components/v05/ClosingV05";

// V05 · Creative reset. Três styleframes + sistema tipográfico e cromático.
// Prévia isolada: a home publicada (/) não muda até a direção ser aprovada.

const SWATCHES = [
  { n: "Warm white", hex: "#F7F7F5", role: "Dominant surface", share: "≈ 60%", ink: "#101820" },
  { n: "Titanium", hex: "#D8DCE0", role: "Secondary surfaces, hairlines, stages", share: "≈ 22%", ink: "#101820" },
  { n: "Graphite", hex: "#101820", role: "Type, result panels, rare dark moments", share: "≈ 14%", ink: "#F7F7F5" },
  { n: "Cobalt", hex: "#123DA0", role: "Action and signal only", share: "≈ 4%", ink: "#F7F7F5" },
];

function Label({ n, title, note, children }: { n: string; title: string; note: string; children?: React.ReactNode }) {
  return (
    <div className="v5-review">
      <p>
        <b>{n}</b> {title}
      </p>
      <p className="v5-review-note">{note}</p>
      {children}
    </div>
  );
}

export default async function CreativeV05({
  searchParams,
}: {
  searchParams: Promise<{ headline?: string }>;
}) {
  const sp = await searchParams;
  const variant: HeadlineKey = sp.headline === "b" ? "b" : "a";

  return (
    <main className="v5-main">
      <section className="v5-cover" aria-label="Creative V05">
        <div className="v5-cover-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/mpg-offshore-color.png" alt="MPG Offshore" className="v5-cover-logo" />
          <p className="v5-meta">Creative V05 · Styleframes · Private review</p>
        </div>
        <h1 className="v5-cover-title">
          Precision
          <br />
          without compromise.
        </h1>
        <div className="v5-cover-grid">
          <p className="v5-lede">
            The creative territory for MPG Offshore. A marine engineering company presented with the calm, the scale and
            the exactness of an industrial technology brand. Light surfaces, monumental objects, one accent colour.
          </p>
          <ol className="v5-cover-index">
            <li>
              <a href="#sf-system">System</a>
            </li>
            <li>
              <a href="#sf-01">01 · Hero</a>
            </li>
            <li>
              <a href="#sf-02">02 · Integrated services</a>
            </li>
            <li>
              <a href="#sf-03">03 · Joint venture &amp; credibility</a>
            </li>
          </ol>
        </div>
      </section>

      <div id="sf-system" />
      <Label n="00" title="Type and colour" note="One grotesque family, four colours with fixed roles." />
      <section className="v5-system" aria-label="Type and colour">
        <div className="v5-type">
          <p className="v5-type-spec">Host Grotesk · Display 500 · tracking −4%</p>
          <p className="v5-type-display">Engineered to perform.</p>
          <div className="v5-type-row">
            <div>
              <p className="v5-type-spec">Section · 500</p>
              <p className="v5-type-h2">Expertise across every operation.</p>
            </div>
            <div>
              <p className="v5-type-spec">Text · 400 · 18/28</p>
              <p className="v5-type-body">
                Overhaul, preventive and corrective maintenance, performance tests, failure analysis and in-situ
                machining. Workshop and onboard.
              </p>
            </div>
            <div>
              <p className="v5-type-spec">Geist Mono · metadata only</p>
              <p className="v5-meta">Azimuth thruster · conceptual model</p>
            </div>
          </div>
        </div>
        <ul className="v5-swatches">
          {SWATCHES.map((s) => (
            <li key={s.hex} style={{ background: s.hex, color: s.ink }}>
              <span className="v5-sw-share">{s.share}</span>
              <span className="v5-sw-name">{s.n}</span>
              <span className="v5-sw-hex">{s.hex}</span>
              <span className="v5-sw-role">{s.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <div id="sf-01" />
      <Label
        n="01"
        title="Hero"
        note="Protagonist: a ducted azimuth thruster, modelled in real time. It sweeps on its own axis, follows the cursor and opens into an exploded view as you scroll."
      >
        <p className="v5-review-switch">
          Headline:{" "}
          <a href="?headline=a#sf-01" aria-current={variant === "a"}>
            Engineered to perform
          </a>{" "}
          ·{" "}
          <a href="?headline=b#sf-01" aria-current={variant === "b"}>
            Engineering without limits
          </a>
        </p>
      </Label>
      <HeroV05 variant={variant} />

      <div id="sf-02" />
      <Label
        n="02"
        title="Integrated services"
        note="Select an area: the stage, the surface tone and the visual mode change with it. Objects for equipment, photography for operations."
      />
      <ServicesShowcase />

      <div id="sf-03" />
      <Label
        n="03"
        title="Joint venture & credibility"
        note="An equation instead of a diagram. Clients and equipment manufacturers are kept apart, never mixed."
      />
      <JointVentureV05 />
      <ExperienceV05 />

      <RequestPanel />
      <footer className="v5-end">
        <p className="v5-end-title">Keep your operation moving.</p>
        <a href="/products#rfq" className="v5-btn v5-btn-inv">
          Request a solution
        </a>
      </footer>
    </main>
  );
}
