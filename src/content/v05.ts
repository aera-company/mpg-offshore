// V05 · Copy da home (EN/PT). Fonte: MPG Offshore · GAVEA GROUP presentation.
// Sem números, clientes ou compatibilidades além do que o material documenta.
import type { Lang } from "@/lib/catalog";
import type { ServiceId } from "@/content/chapters";

const en = {
  nav: { solutions: "Solutions", products: "Products", company: "Company", contact: "Contact", request: "Request a solution" },
  hero: {
    kicker: "Marine · Offshore · Energy",
    title: ["Engineered", "to perform."],
    sub: "Integrated solutions for critical operations. Propulsion, engines, turbochargers, automation, logistics and operational management, delivered as one operation.",
    cta: "Request a solution",
    products: "Explore products",
    jv: "A joint venture of",
    model: "Azimuth thruster · conceptual model",
  },
  jv: {
    title: ["Two forces.", "One operation."],
    gaveaRole: "Operational infrastructure.",
    mpsRole: "Technical expertise.",
    result: "Integrated engineering & operational solutions.",
    flow: ["Planning", "Mobilisation", "Technical execution", "Operational base", "Performance documentation"],
  },
  services: {
    title: ["Expertise across", "every operation."],
    lede: "Diagnosis, execution and operational support. Six areas of service, from the propeller to the shorebase, under one integrated operation.",
    tabs: "Service areas",
    request: "Request this service",
    scope: "Full technical scope",
    close: "Close",
    note: "Scope, eligibility and timing are confirmed in each request.",
    lines: {
      propulsion: "From the propeller to the steering column.",
      engines: "High, medium and low speed. Workshop and onboard.",
      turbo: "Overhaul, balancing and testing in one sequence.",
      automation: "The systems that tell the engine what to do.",
      logistics: "The quay, the base and the supply chain behind every job.",
      management: "One plan, one schedule, one record of the work.",
    } as Record<ServiceId, string>,
  },
  experience: {
    title: ["Proven where", "downtime is not an option."],
    lede: "More than fifteen years of Marine Power Services in naval, offshore and energy operations.",
    years: "years",
    yearsLabel: "of Marine Power Services in naval, offshore and energy operations.",
    cases: "Selected operations",
    clients: "Clients",
    equipment: "Equipment we work on",
    equipNote: "Manufacturers are equipment references, not clients or partners.",
  },
  portfolio: {
    title: ["The right part.", "The right performance."],
    lede: "Engine lines and component families for Wärtsilä, MAN, MaK, Hyundai HiMSEN and Yanmar, plus IMES engine performance analysers. Search, filter and build a request for quotation.",
    origin: "Catalogue documented by Marine Power International (MPI).",
    cta: "Explore products",
    items: ["Cylinder heads", "Pistons", "Connecting rods", "Performance analysers"],
  },
  contact: {
    title: ["Keep your operation", "moving."],
    lede: "Tell us the asset, the equipment and the need.",
    cta: "Request a solution",
    panelTitle: "Request a solution",
  },
};

const pt: typeof en = {
  nav: { solutions: "Soluções", products: "Produtos", company: "Empresa", contact: "Contato", request: "Solicitar solução" },
  hero: {
    kicker: "Naval · Offshore · Energia",
    title: ["Engenharia", "para performar."],
    sub: "Soluções integradas para operações críticas. Propulsão, motores, turbochargers, automação, logística e gestão operacional, entregues como uma só operação.",
    cta: "Solicitar solução",
    products: "Explorar produtos",
    jv: "Uma joint venture de",
    model: "Propulsor azimutal · modelo conceitual",
  },
  jv: {
    title: ["Duas forças.", "Uma operação."],
    gaveaRole: "Infraestrutura operacional.",
    mpsRole: "Especialização técnica.",
    result: "Soluções integradas de engenharia e operação.",
    flow: ["Planejamento", "Mobilização", "Execução técnica", "Base operacional", "Documentação de performance"],
  },
  services: {
    title: ["Especialização em", "cada operação."],
    lede: "Diagnóstico, execução e suporte operacional. Seis áreas de serviço, da hélice à shorebase, em uma operação integrada.",
    tabs: "Áreas de serviço",
    request: "Solicitar este serviço",
    scope: "Escopo técnico completo",
    close: "Fechar",
    note: "Escopo, elegibilidade e prazo são confirmados em cada solicitação.",
    lines: {
      propulsion: "Da hélice à coluna de giro.",
      engines: "Alta, média e baixa rotação. Em oficina e a bordo.",
      turbo: "Revisão, balanceamento e teste em uma só sequência.",
      automation: "Os sistemas que dizem ao motor o que fazer.",
      logistics: "O cais, a base e a cadeia de suprimentos por trás de cada serviço.",
      management: "Um plano, um cronograma, um registro do trabalho.",
    },
  },
  experience: {
    title: ["Comprovada onde", "parar não é opção."],
    lede: "Mais de quinze anos da Marine Power Services em operações navais, offshore e de energia.",
    years: "anos",
    yearsLabel: "da Marine Power Services em operações navais, offshore e de energia.",
    cases: "Operações selecionadas",
    clients: "Clientes",
    equipment: "Equipamentos que atendemos",
    equipNote: "Fabricantes são referências de equipamento, não clientes nem parceiros.",
  },
  portfolio: {
    title: ["A peça certa.", "A performance certa."],
    lede: "Linhas de motor e famílias de componentes para Wärtsilä, MAN, MaK, Hyundai HiMSEN e Yanmar, além dos analisadores de desempenho IMES. Pesquise, filtre e monte uma solicitação de cotação.",
    origin: "Catálogo documentado pela Marine Power International (MPI).",
    cta: "Explorar produtos",
    items: ["Cabeçotes", "Pistões", "Bielas", "Analisadores de desempenho"],
  },
  contact: {
    title: ["Mantenha sua operação", "em movimento."],
    lede: "Conte o ativo, o equipamento e a necessidade.",
    cta: "Solicitar solução",
    panelTitle: "Solicitar solução",
  },
};

export const V5: Record<Lang, typeof en> = { en, pt };

/** Abre o painel de solicitação (opcionalmente já com o serviço escolhido). */
export function openRequest(service?: ServiceId) {
  window.dispatchEvent(new CustomEvent("mpg:open-request", { detail: { service } }));
  window.dispatchEvent(new CustomEvent("mpg:request", { detail: { tab: "service", service } }));
}
