// Ilustrações técnicas do showcase de serviços (V03).
// Desenho genérico de linha, sem medidas nem modelo específico: ocupa o lugar
// da fotografia do serviço até que fotos reais sejam fornecidas (ver ASSET_PLAN).
// O traço se desenha quando a aba é aberta (classe .draw + pathLength=1).
import type { ReactNode } from "react";
import type { Schematic } from "@/content/chapters";

const INK = "var(--ink)";
const SOFT = "rgba(11,19,29,0.35)";
const BLUE = "var(--electric)";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 800 600" role="img" aria-label={label} className="schematic h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* grade de prancheta */}
      <g stroke="rgba(11,19,29,0.06)" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="600" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 100} x2="800" y2={i * 100} />
        ))}
      </g>
      {children}
    </svg>
  );
}

/** rótulo com linha de chamada, estilo desenho de engenharia */
function Tag({ x, y, tx, ty, text, anchor = "start" }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: "start" | "end" }) {
  return (
    <g className="tag">
      <circle cx={x} cy={y} r="3.5" fill={BLUE} stroke="none" />
      <polyline points={`${x},${y} ${tx},${ty} ${tx + (anchor === "start" ? 28 : -28)},${ty}`} stroke={BLUE} strokeWidth="1" />
      <text
        x={tx + (anchor === "start" ? 36 : -36)}
        y={ty + 4}
        textAnchor={anchor}
        fill={INK}
        stroke="none"
        style={{ font: "500 13px var(--font-mono), monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}
      >
        {text}
      </text>
    </g>
  );
}

const P = { pathLength: 1 } as const;

function Propulsion({ t }: { t: string[] }) {
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6">
        <path className="draw" {...P} d="M60 110 H740" />
        <ellipse className="draw" {...P} cx="400" cy="122" rx="78" ry="14" />
        <path className="draw d2" {...P} d="M362 128 L350 330 M438 128 L450 330" />
        <rect className="draw d2" {...P} x="240" y="320" width="340" height="120" rx="60" />
        <rect className="draw d3" {...P} x="574" y="292" width="42" height="186" rx="9" />
        <ellipse className="draw d3" {...P} cx="596" cy="340" rx="11" ry="44" />
        <ellipse className="draw d3" {...P} cx="596" cy="430" rx="11" ry="44" />
        <circle className="draw d3" {...P} cx="596" cy="385" r="15" />
      </g>
      <line x1="170" y1="380" x2="720" y2="380" stroke={SOFT} strokeWidth="1" strokeDasharray="6 7" />
      <Tag x={470} y={120} tx={540} ty={70} text={t[1]} />
      <Tag x={300} y={430} tx={250} ty={510} text={t[2]} anchor="end" />
      <Tag x={606} y={318} tx={660} ty={250} text={t[3]} />
      <Tag x={200} y={380} tx={150} ty={530} text={t[4]} />
    </Frame>
  );
}

function Engines({ t }: { t: string[] }) {
  const cyl = Array.from({ length: 6 }, (_, i) => 150 + i * 78);
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6">
        <rect className="draw" {...P} x="86" y="440" width="560" height="36" rx="3" />
        <rect className="draw" {...P} x="110" y="300" width="512" height="140" rx="6" />
        <rect className="draw d2" {...P} x="128" y="206" width="476" height="94" rx="4" />
        {cyl.map((x) => (
          <g key={x}>
            <rect className="draw d2" {...P} x={x} y="168" width="58" height="38" rx="3" />
            <rect className="draw d3" {...P} x={x + 5} y="146" width="48" height="22" rx="6" />
            <rect className="draw d3" {...P} x={x + 4} y="338" width="50" height="62" rx="12" />
          </g>
        ))}
        <circle className="draw d2" {...P} cx="694" cy="188" r="44" />
        <circle className="draw d3" {...P} cx="694" cy="188" r="22" />
        <circle className="draw d2" {...P} cx="694" cy="386" r="64" />
        <circle className="draw d3" {...P} cx="694" cy="386" r="16" />
      </g>
      <Tag x={208} y={186} tx={150} ty={96} text={t[1]} anchor="end" />
      <Tag x={420} y={370} tx={470} ty={530} text={t[2]} />
      <Tag x={720} y={160} tx={720} ty={84} text={t[3]} anchor="end" />
      <Tag x={740} y={420} tx={760} ty={520} text={t[4]} anchor="end" />
    </Frame>
  );
}

function Turbo({ t }: { t: string[] }) {
  const blades = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6" transform="translate(400 300)">
        <path className="draw" {...P} d="M0 -230 A230 230 0 1 1 -200 -112 L-250 -150 L-300 -120" />
        <circle className="draw" {...P} r="170" />
        <circle className="draw d2" {...P} r="150" />
        {blades.map((a) => (
          <path key={a} className="draw d3" {...P} transform={`rotate(${a})`} d="M0 -44 Q 38 -96 18 -148" />
        ))}
        <circle className="draw d2" {...P} r="44" />
        <circle className="draw d3" {...P} r="14" />
      </g>
      <line x1="120" y1="300" x2="680" y2="300" stroke={SOFT} strokeWidth="1" strokeDasharray="6 7" />
      <Tag x={512} y={192} tx={600} ty={110} text={t[1]} />
      <Tag x={400} y={286} tx={260} ty={470} text={t[2]} anchor="end" />
      <Tag x={560} y={410} tx={640} ty={500} text={t[3]} />
      <Tag x={150} y={300} tx={90} ty={540} text={t[4]} />
    </Frame>
  );
}

function Automation({ t }: { t: string[] }) {
  const rails = [140, 238, 336];
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6">
        <rect className="draw" {...P} x="190" y="56" width="420" height="488" rx="4" />
        <line className="draw" {...P} x1="400" y1="56" x2="400" y2="544" />
        {rails.map((y, r) => (
          <g key={y}>
            <line className="draw d2" {...P} x1="214" y1={y + 56} x2="386" y2={y + 56} />
            {Array.from({ length: r === 0 ? 5 : 7 }, (_, i) => (
              <rect key={i} className="draw d3" {...P} x={218 + i * (r === 0 ? 34 : 24)} y={y} width={r === 0 ? 28 : 18} height="52" rx="2" />
            ))}
          </g>
        ))}
        <rect className="draw d2" {...P} x="430" y="96" width="150" height="96" rx="3" />
        <polyline className="draw d3" {...P} points="442,170 470,150 494,160 520,124 546,138 568,112" stroke={BLUE} />
        {[240, 290, 340, 390].map((y) => (
          <g key={y}>
            <circle className="draw d3" {...P} cx="452" cy={y} r="9" />
            <line className="draw d3" {...P} x1="474" y1={y} x2="580" y2={y} />
          </g>
        ))}
        <path className="draw d2" {...P} d="M230 544 V590 M300 544 V590 M500 544 V590 M570 544 V590" />
      </g>
      <Tag x={238} y={160} tx={150} ty={90} text={t[1]} anchor="end" />
      <Tag x={300} y={420} tx={250} ty={575} text={t[2]} />
      <Tag x={580} y={144} tx={650} ty={84} text={t[3]} />
      <Tag x={540} y={340} tx={660} ty={420} text={t[4]} />
    </Frame>
  );
}

function Logistics({ t }: { t: string[] }) {
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6">
        <rect className="draw" {...P} x="50" y="380" width="400" height="92" rx="2" />
        <path className="draw d2" {...P} d="M200 380 V128 M200 134 L540 182 M200 134 L112 148 M120 148 V172" />
        <path className="draw d2" {...P} d="M486 174 V300" />
        <rect className="draw d3" {...P} x="466" y="300" width="40" height="26" rx="2" />
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => <rect key={`${c}${r}`} className="draw d3" {...P} x={272 + c * 56} y={326 - r * 30} width="52" height="28" rx="1" />),
        )}
        <path className="draw" {...P} d="M462 424 H770 L744 486 H492 Z" />
        <rect className="draw d2" {...P} x="652" y="350" width="82" height="74" rx="2" />
        <path className="draw d2" {...P} d="M676 350 V320 H712 V350" />
      </g>
      <path d="M30 498 Q 80 488 130 498 T 230 498 T 330 498 T 430 498 T 530 498 T 630 498 T 730 498 T 790 498" stroke={SOFT} strokeWidth="1" />
      <Tag x={160} y={420} tx={110} ty={540} text={t[1]} anchor="end" />
      <Tag x={486} y={240} tx={560} ty={250} text={t[2]} />
      <Tag x={700} y={440} tx={720} ty={540} text={t[3]} anchor="end" />
      <Tag x={330} y={300} tx={300} ty={220} text={t[4]} anchor="end" />
    </Frame>
  );
}

function Management({ t }: { t: string[] }) {
  const bars = [
    [180, 200, false],
    [300, 160, true],
    [400, 220, false],
    [520, 120, true],
    [560, 170, false],
  ] as const;
  return (
    <Frame label={t[0]}>
      <g stroke={INK} strokeWidth="1.6">
        <rect className="draw" {...P} x="150" y="90" width="590" height="420" rx="3" />
        <line className="draw" {...P} x1="150" y1="140" x2="740" y2="140" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} className="draw d2" {...P} x1={248 + i * 82} y1="90" x2={248 + i * 82} y2="510" stroke="rgba(11,19,29,0.18)" />
        ))}
        {bars.map(([x, w, blue], i) => (
          <rect key={i} className="draw d3" {...P} x={x} y={176 + i * 62} width={w} height="26" rx="13" stroke={blue ? BLUE : INK} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect className="draw d2" {...P} x="60" y={172 + i * 62} width="30" height="30" rx="3" />
            {i < 3 && <polyline className="draw d3" {...P} points={`${68},${188 + i * 62} ${74},${194 + i * 62} ${84},${180 + i * 62}`} stroke={BLUE} />}
          </g>
        ))}
      </g>
      <Tag x={240} y={188} tx={210} ty={60} text={t[1]} anchor="end" />
      <Tag x={90} y={234} tx={60} ty={560} text={t[2]} />
      <Tag x={620} y={314} tx={690} ty={560} text={t[3]} anchor="end" />
      <Tag x={740} y={115} tx={770} ty={50} text={t[4]} anchor="end" />
    </Frame>
  );
}

const TAGS: Record<"en" | "pt", Record<Schematic, string[]>> = {
  en: {
    propulsion: ["Azimuth thruster, technical illustration", "Slewing ring", "Pod", "Propeller", "Shaft line"],
    engines: ["Inline engine, technical illustration", "Cylinder head", "Crankcase door", "Turbocharger", "Flywheel"],
    turbo: ["Turbocharger rotor, technical illustration", "Turbine wheel", "Hub", "Casing", "Balancing plane"],
    automation: ["Control cabinet, technical illustration", "Modules", "Terminal rail", "Monitoring", "Breakers"],
    logistics: ["Shorebase, technical illustration", "Quay", "Handling", "Vessel", "Storage"],
    management: ["Operation plan, technical illustration", "Schedule", "QHSE", "Milestone", "Report"],
  },
  pt: {
    propulsion: ["Thruster azimutal, ilustração técnica", "Anel de giro", "Pod", "Hélice", "Linha de eixo"],
    engines: ["Motor em linha, ilustração técnica", "Cabeçote", "Porta do cárter", "Turbocompressor", "Volante"],
    turbo: ["Rotor de turbocompressor, ilustração técnica", "Roda da turbina", "Cubo", "Carcaça", "Plano de balanceamento"],
    automation: ["Painel de controle, ilustração técnica", "Módulos", "Trilho de bornes", "Monitoramento", "Disjuntores"],
    logistics: ["Shorebase, ilustração técnica", "Cais", "Movimentação", "Embarcação", "Armazenagem"],
    management: ["Plano de operação, ilustração técnica", "Cronograma", "QHSE", "Marco", "Relatório"],
  },
};

export function ServiceSchematic({ id, lang }: { id: Schematic; lang: "en" | "pt" }) {
  const t = TAGS[lang][id];
  switch (id) {
    case "propulsion":
      return <Propulsion t={t} />;
    case "engines":
      return <Engines t={t} />;
    case "turbo":
      return <Turbo t={t} />;
    case "automation":
      return <Automation t={t} />;
    case "logistics":
      return <Logistics t={t} />;
    case "management":
      return <Management t={t} />;
  }
}
