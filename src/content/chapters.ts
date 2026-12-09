// Textos das seções 02, 04, 06, 07, 08, 10 e do rodapé.
// Regras: nada que os documentos não sustentem; números só da MPI, datados e
// atribuídos; serviços como documentados pela MPI, escopo da MPG a confirmar.
import type { Lang } from "@/lib/catalog";

const en = {
  about: {
    label: "02 · Built for critical operations",
    statement:
      "When an engine stops, everything behind it stops. MPG Offshore exists to keep four-stroke engines, turbochargers and separators running: the right part, the technical service and the measurement to prove it.",
    jv: "A joint venture of Gávea and Marine Power.",
    pillars: [
      { n: "01", t: "OE spare parts", b: "Engine lines and component families documented by Marine Power International.", href: "#products", cta: "Open the explorer" },
      { n: "02", t: "Technical services", b: "Workshop and on board, for engines and turbochargers.", href: "#services", cta: "See the services" },
      { n: "03", t: "Engine performance", b: "Handheld analysers for combustion pressure measurement.", href: "#diagnostics", cta: "Compare the analysers" },
    ],
  },
  motion: {
    label: "04 · Precision in motion",
    title: ["Precision", "in motion"],
    intro: "An engine is a set of surfaces that have to meet, seal and move, thousands of times a minute. Three places where that happens.",
    steps: [
      { n: "01", t: "Surfaces that seal.", b: "Pistons, rings and liners close the combustion chamber.", family: "rings", cta: "Piston rings" },
      { n: "02", t: "Bearings that carry.", b: "Main and connecting rod bearings take the load of every stroke.", family: "bearings", cta: "Bearings & bushes" },
      { n: "03", t: "Injection that times it.", b: "Pumps, injectors and nozzles decide when combustion starts.", family: "fuel", cta: "Fuel injection" },
    ],
    concept: "Concept visual. Not a specific part.",
  },
  services: {
    label: "06 · Technical services",
    title: ["Service where", "the engine is"],
    intro: "Workshop service and service on board rigs, vessels, barges and power plants.",
    groups: [
      {
        t: "Engine services",
        items: [
          "2 and 4-stroke engine top and major overhaul",
          "Cylinder head seat pocket rebuilding",
          "Crankshaft in-situ machining",
          "Line boring and laser alignment",
          "Vibration dampers and couplings",
          "Engine condition monitoring",
          "Troubleshooting and riding squads",
        ],
      },
      {
        t: "Turbocharger services",
        items: [
          "Standard overhaul and rotor balancing",
          "Compressor wheel hardness testing",
          "Reconditioning of turbine blades and re-blading",
          "Repair of bearing journals",
          "Repair of shaft ends (threads and spigot)",
        ],
      },
      {
        t: "Workshop support",
        items: [
          "Fuel injection equipment",
          "Ultrasonic cleaning",
          "Geislinger vibration damper and coupling repairs",
          "Tailor-made gaskets",
          "Technical advice, engine performance analysis and training",
        ],
      },
    ],
    exchangeTitle: "Exchange program",
    exchange: "Cylinder heads, fuel pumps, injectors, water pumps, lube oil pumps and turbocharger cartridges. Subject to eligibility confirmation.",
    source: "Services as documented by Marine Power International (introduction of 25/10/2025 and flyers of 14/07/2025). The scope offered by MPG Offshore is confirmed in your request.",
    cta: "Request a service",
    rfqLine: "Technical service",
  },
  global: {
    label: "07 · Global capabilities",
    title: ["Backed by Marine", "Power International"],
    intro: "The figures below are Marine Power International's, as published in its introduction of 25 October 2025.",
    figures: [
      { big: "20+", unit: "years", l: "providing OE spares and services" },
      { big: "30,000+", unit: "", l: "spare parts stocked" },
      { big: "€25M+", unit: "", l: "worth of stock" },
      { big: "40+", unit: "years", l: "of experience of the ex-chief engineers who head MPI" },
    ],
    facts: [
      { t: "Warehouses", b: "ERP-enabled warehouses in the United Arab Emirates and the Netherlands." },
      { t: "Certification", b: "ISO 9001, ISO 14001 and ISO 45001, as stated by Marine Power International." },
      { t: "Warranty", b: "Spares backed by warranty similar to OEMs, subject to terms." },
      { t: "Responsibility", b: "One point of responsibility for spare parts and services." },
    ],
    source: "MPI institutional figures, October 2025.",
  },
  industries: {
    label: "08 · Industries",
    title: ["Where it", "works"],
    items: [
      { t: "Marine", b: "Service on board vessels and barges.", img: "marine" },
      { t: "Offshore oil and gas", b: "Service on board rigs.", img: "offshore" },
      { t: "Power generation", b: "Service at power plants.", img: "power" },
    ],
    concept: "Concept images. Not real vessels, installations or plants.",
  },
  closing: {
    title: ["Keep your", "operation moving"],
    quote: "Request a quote",
    specialist: "Talk to a specialist",
    rfqLine: "Talk to a specialist",
  },
  footer: {
    disclaimer: "MPI does not represent any of the engine builders or OE parts manufacturers stated above. These are for reference only.",
    preview: "Concept preview for internal review. Brand, figures and contacts pending approval.",
    nav: ["Products", "Engine performance", "Services", "Request a quote"],
  },
};

const pt: typeof en = {
  about: {
    label: "02 · Built for critical operations",
    statement:
      "Quando um motor para, tudo atrás dele para. A MPG Offshore existe para manter motores quatro tempos, turbocompressores e separadoras em operação: a peça certa, o serviço técnico e a medição que comprova.",
    jv: "Uma joint venture entre Gávea e Marine Power.",
    pillars: [
      { n: "01", t: "Peças OE", b: "Linhas de motor e famílias de componentes documentadas pela Marine Power International.", href: "#products", cta: "Abrir o explorer" },
      { n: "02", t: "Serviços técnicos", b: "Em oficina e a bordo, para motores e turbocompressores.", href: "#services", cta: "Ver os serviços" },
      { n: "03", t: "Desempenho do motor", b: "Analisadores portáteis para medição de pressão de combustão.", href: "#diagnostics", cta: "Comparar os analisadores" },
    ],
  },
  motion: {
    label: "04 · Precision in motion",
    title: ["Precisão em", "movimento"],
    intro: "Um motor é um conjunto de superfícies que precisam se encontrar, vedar e se mover milhares de vezes por minuto. Três lugares onde isso acontece.",
    steps: [
      { n: "01", t: "Superfícies que vedam.", b: "Pistões, anéis e camisas fecham a câmara de combustão.", family: "rings", cta: "Anéis de pistão" },
      { n: "02", t: "Mancais que sustentam.", b: "Bronzinas de mancal e de biela recebem a carga de cada curso.", family: "bearings", cta: "Bronzinas, mancais e buchas" },
      { n: "03", t: "Injeção que dá o tempo.", b: "Bombas, injetores e bicos definem quando a combustão começa.", family: "fuel", cta: "Injeção de combustível" },
    ],
    concept: "Visual conceitual. Não representa uma peça específica.",
  },
  services: {
    label: "06 · Technical services",
    title: ["Serviço onde", "o motor está"],
    intro: "Serviço em oficina e a bordo de sondas, embarcações, balsas e usinas de energia.",
    groups: [
      {
        t: "Serviços de motor",
        items: [
          "Revisão de topo e geral de motores 2 e 4 tempos",
          "Reconstrução de alojamento de sede no cabeçote",
          "Usinagem in-situ de virabrequim",
          "Line boring e alinhamento a laser",
          "Amortecedores de vibração e acoplamentos",
          "Monitoramento de condição do motor",
          "Diagnóstico de falhas e equipes embarcadas",
        ],
      },
      {
        t: "Serviços de turbocompressor",
        items: [
          "Revisão padrão e balanceamento de rotor",
          "Ensaio de dureza da roda compressora",
          "Recondicionamento e troca de palhetas de turbina",
          "Reparo de munhões de mancal",
          "Reparo de pontas de eixo (roscas e espiga)",
        ],
      },
      {
        t: "Apoio de oficina",
        items: [
          "Equipamento de injeção de combustível",
          "Limpeza ultrassônica",
          "Reparo de amortecedores de vibração e acoplamentos Geislinger",
          "Juntas sob medida",
          "Assessoria técnica, análise de desempenho do motor e treinamento",
        ],
      },
    ],
    exchangeTitle: "Programa de troca",
    exchange: "Cabeçotes, bombas de combustível, injetores, bombas de água, bombas de óleo lubrificante e cartuchos de turbocompressor. Sujeito a confirmação de elegibilidade.",
    source: "Serviços conforme documentado pela Marine Power International (apresentação de 25/10/2025 e flyers de 14/07/2025). O escopo oferecido pela MPG Offshore é confirmado na sua consulta.",
    cta: "Solicitar um serviço",
    rfqLine: "Serviço técnico",
  },
  global: {
    label: "07 · Global capabilities",
    title: ["Com a Marine Power", "International por trás"],
    intro: "Os números abaixo são da Marine Power International, publicados na apresentação de 25 de outubro de 2025.",
    figures: [
      { big: "20+", unit: "anos", l: "fornecendo peças OE e serviços" },
      { big: "30.000+", unit: "", l: "peças em estoque" },
      { big: "€25M+", unit: "", l: "em valor de estoque" },
      { big: "40+", unit: "anos", l: "de experiência dos ex-chefes de máquinas que lideram a MPI" },
    ],
    facts: [
      { t: "Armazéns", b: "Armazéns com ERP nos Emirados Árabes Unidos e na Holanda." },
      { t: "Certificação", b: "ISO 9001, ISO 14001 e ISO 45001, conforme informado pela Marine Power International." },
      { t: "Garantia", b: "Peças com garantia similar à dos OEMs, sujeita a termos." },
      { t: "Responsabilidade", b: "Ponto único de responsabilidade para peças e serviços." },
    ],
    source: "Números institucionais da MPI, outubro de 2025.",
  },
  industries: {
    label: "08 · Industries",
    title: ["Onde isso", "trabalha"],
    items: [
      { t: "Marítimo", b: "Serviço a bordo de embarcações e balsas.", img: "marine" },
      { t: "Óleo e gás offshore", b: "Serviço a bordo de sondas.", img: "offshore" },
      { t: "Geração de energia", b: "Serviço em usinas de energia.", img: "power" },
    ],
    concept: "Imagens conceituais. Não representam embarcações, instalações ou usinas reais.",
  },
  closing: {
    title: ["Mantenha sua operação", "em movimento"],
    quote: "Solicitar cotação",
    specialist: "Falar com um especialista",
    rfqLine: "Falar com um especialista",
  },
  footer: {
    disclaimer: "A MPI não representa os fabricantes de motores ou de peças OE aqui citados. Marcas e modelos são apresentados apenas para referência.",
    preview: "Prévia de conceito para revisão interna. Marca, números e contatos pendentes de aprovação.",
    nav: ["Produtos", "Desempenho do motor", "Serviços", "Solicitar cotação"],
  },
};

export const CHAPTERS: Record<Lang, typeof en> = { en, pt };
