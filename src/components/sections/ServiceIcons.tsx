// Ícones das abas de serviço: desenho de linha próprio, mesma grade (64×48),
// mesmo traço (1.5) e um único detalhe em azul por ícone. O traço se desenha
// quando a aba é aberta (.ln com pathLength=1).
import type { ServiceId } from "@/content/chapters";

const L = { pathLength: 1, className: "ln" } as const;
const A = { pathLength: 1, className: "ln acc" } as const;

const ICONS: Record<ServiceId, React.ReactNode> = {
  // thruster azimutal: casco, haste, pod e bocal com hélice
  propulsion: (
    <>
      <path {...L} d="M6 9H58" />
      <path {...L} d="M29 9V19M35 9V19M27 19H37" />
      <rect {...L} x="16" y="19" width="26" height="11" rx="5.5" />
      <rect {...L} x="42" y="13" width="7" height="23" rx="2.5" />
      <path {...A} d="M42 24.5H49" />
      <circle {...A} cx="45.5" cy="24.5" r="1.6" />
      <path className="dash" d="M8 41H56" strokeDasharray="2 3" />
    </>
  ),
  // motor em linha: bloco, cabeçotes, volante e virabrequim
  engines: (
    <>
      <rect {...L} x="8" y="23" width="40" height="13" rx="2" />
      <path {...L} d="M12 23V16H18V23M20 23V16H26V23M28 23V16H34V23M36 23V16H42V23" />
      <circle {...L} cx="54" cy="30" r="6.5" />
      <path {...A} d="M12 30H54" />
      <circle {...A} cx="54" cy="30" r="1.6" />
      <path {...L} d="M6 41H58" />
    </>
  ),
  // turbo: voluta com rotor, entrada e saída
  turbo: (
    <>
      <path {...L} d="M27 39A14 14 0 1 1 41 25H47V18" />
      <circle {...L} cx="27" cy="25" r="8" />
      <path {...L} d="M27 17Q31 21 27 25M35 25Q31 29 27 25M27 33Q23 29 27 25M19 25Q23 21 27 25" />
      <circle {...A} cx="27" cy="25" r="2.2" />
      <path {...A} d="M47 18H56" />
      <path {...L} d="M6 21H12M6 29H12" />
    </>
  ),
  // automação: painel com disjuntores, tela e sinal
  automation: (
    <>
      <rect {...L} x="14" y="5" width="36" height="35" rx="2" />
      <path {...L} d="M32 5V40" />
      <path {...L} d="M18 11H28M18 17H28M18 23H28M18 29H28" />
      <rect {...L} x="35.5" y="10" width="11" height="9" rx="1" />
      <path {...A} d="M37 17L40 14L42 16L45 12" />
      <path {...L} d="M37 26H45M37 31H42" />
      <path {...L} d="M19 40V44M45 40V44" />
    </>
  ),
  // shorebase: guindaste no cais, navio e contêiner içado
  logistics: (
    <>
      <path {...L} d="M5 37H59" />
      <path {...L} d="M13 37V9H37M13 15L19 9" />
      <path {...L} d="M31 9V17" />
      <rect {...A} x="27" y="17" width="8" height="5" rx="0.5" />
      <path {...L} d="M34 31H58L54 37H37Z" />
      <path {...L} d="M40 31V26H47V31M47 28H52V31" />
      <path {...L} d="M8 42Q12 40 16 42T24 42T32 42" />
    </>
  ),
  // gestão: quadro de planejamento com etapas e marco
  management: (
    <>
      <rect {...L} x="8" y="7" width="48" height="34" rx="2" />
      <path {...L} d="M8 14H56M20 14V41" />
      <path {...L} d="M12 19H16M12 25H16M12 31H16" />
      <path {...L} d="M24 19H34" />
      <path {...A} d="M30 25H44" />
      <path {...L} d="M40 31H51" />
      <path className="dash" d="M47 14V41" strokeDasharray="2 2.5" />
    </>
  ),
};

export function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 64 48" className="svc-icon h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[id]}
    </svg>
  );
}
