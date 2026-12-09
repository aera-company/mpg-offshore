// Peças compartilhadas pelos capítulos (V03).
import type { CSSProperties, ReactNode } from "react";

/** atraso escalonado das entradas no scroll */
export const rd = (i: number, step = 80) => ({ "--d": `${i * step}ms` }) as CSSProperties;

/** rótulo de capítulo, usado nos capítulos escuros */
export function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p data-reveal className={`label flex items-center gap-3 ${light ? "text-ink-3" : "text-titanium"}`}>
      <span className="inline-block h-px w-10 bg-electric" />
      {children}
    </p>
  );
}

/** rótulo de capítulo claro: número em azul + nome */
export function Eyebrow({ n, children, dark = false }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <p data-reveal className={`eyebrow ${dark ? "text-titanium" : "text-ink-3"}`}>
      <b>{n}</b>
      <span>{children}</span>
    </p>
  );
}

export function Title({
  lines,
  id,
  light = false,
  className = "",
}: {
  lines: string[];
  id?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2
      data-reveal
      style={rd(1)}
      id={id}
      className={`display mt-6 text-[clamp(40px,5.4vw,92px)] ${light ? "text-ink" : "text-ice"} ${className}`}
    >
      {lines[0]}
      <br />
      <span className={light ? "text-ink-3" : "text-titanium"}>{lines[1]}</span>
    </h2>
  );
}

export function Detail({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/assets/motion/${name}.avif`} />
      <img src={`/assets/motion/${name}.webp`} alt={alt} loading="lazy" decoding="async" className={className} />
    </picture>
  );
}

/** pede um serviço: o bloco de solicitação abre na aba de serviço com a categoria escolhida */
export function requestService(service?: string, need?: string) {
  window.dispatchEvent(new CustomEvent("mpg:request", { detail: { tab: "service", service, need } }));
  document.getElementById("rfq")?.scrollIntoView({ behavior: "smooth" });
}

/** abre uma aba do showcase de serviços */
export function showService(service: string) {
  window.dispatchEvent(new CustomEvent("mpg:service", { detail: { service } }));
  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
}
