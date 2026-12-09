# MPG Offshore · Product Explorer e RFQ, arquitetura funcional

Fase 05 (planejamento). Fonte de dados: `content/catalog.seed.json`, expandido só com evidência dos PDFs.

> **Implementado em 08/12.** O que mudou em relação a este plano: 15 famílias (entrou Engine systems & ancillaries), lista editorial no lugar da grade de cards, detalhe por `?item=` no lugar de rota dedicada, RFQ sem impressão. Dados em `new-3d-landbase/src/content/catalog.json`, gerados por `scripts/build-catalog.py`. Ver `CHANGELOG.md`.

## Princípio
O Explorer mostra **linhas de motor e famílias de componentes documentadas**, não SKUs. Não existe preço, estoque, prazo nem part number, com uma exceção: os part numbers IMES impressos na ficha do fabricante.

## Modelo de dados
```ts
type Lang = "en" | "pt-BR";
type L10n = Record<Lang, string>;

type SourceRef = { file: string; page: number; date: string }; // ex.: W32 FLYER.pdf, 1, 2025-07-14

type Line = {
  id: string;                 // "wartsila-w32"
  referenceBrand: string;     // "Wärtsilä" (referência, não parceria)
  models: string[];           // ["W32"]
  kind: "engine-components" | "diagnostics";
  source: SourceRef;
  scopeNote: L10n;            // "Reference only; confirm applicability by RFQ"
  documented: "flyer" | "institutional-table"; // tabela = sem itens
  flags?: ("count-omitted" | "not-in-institutional-table")[];
};

type Family = { id: string; label: L10n; order: number };

type Item = {
  id: string;                 // "wartsila-w32-pistons"
  lineId: string;
  familyId: string;
  name: L10n;
  description: L10n;          // só o que o flyer diz
  components: L10n[];         // lista literal do flyer: "Piston complete", "Liner"
  qualifiers?: { text: L10n; asStatedIn: SourceRef }[]; // "EIAPP compliant", "With BV certification"
  image?: { src: string; alt: L10n; origin: "source-pdf"; sourceImage: string; verified: boolean };
  specs?: { label: L10n; value: string }[];              // só IMES
  manufacturerPartNumbers?: { pn: string; label: L10n }[]; // só IMES
  source: SourceRef;
  status: "family-level" | "verified" | "needs-review";
};

type RfqLine = {
  itemId?: string;            // vazio em linha livre
  product: string;
  referenceBrand: string;
  model: string;
  partNumber?: string;        // digitado pelo cliente, nunca sugerido
  quantity: number;
  note?: string;
};
```

Campos novos em relação ao seed: `components`, `qualifiers`, `documented`, `flags`, `specs`, `manufacturerPartNumbers`, `image.verified`. O seed atual tem `name`, `description`, `source`, `image: null`, `status`.

## Taxonomia: 12 famílias do briefing × 11 categorias do seed
| Família (briefing 08/12) | Categoria no seed | Ação |
|---|---|---|
| Cylinder heads | `heads` | Manter, tirando válvulas |
| Valves | dentro de `heads` | **Criar** a partir de "valves, seats, guides and rotators", safety, indicator e starting air valves |
| Pistons & liners | `pistons` | Manter, tirando anéis |
| Piston rings | dentro de `pistons` | **Criar** (piston rings, anti-polishing rings) |
| Connecting rods | `rods` | Manter |
| Fuel injection | `fuel` | Manter |
| Bearings & bushes | `bearings` | Manter |
| Water & oil pumps | `pumps` | Manter |
| Filters & seals | `filters` + `seals` | **Fundir** |
| Turbocharger components | `turbo` | Manter |
| Separators | (não existe) | **Sem itens.** Só escopo institucional (Alfa Laval, Mitsubishi, GEA Westfalia). Exibir como "scope listed, no data sheet" |
| Engine performance analyzers | itens IMES | **Criar** e mover os 2 itens IMES para cá |
| (fora do briefing) Sensors & instrumentation | `sensors` | Decidir: manter como 13ª família ou esconder. Há conteúdo documentado |
| (fora do briefing) Tools & special items | `tools` | Idem |

Recomendação: manter as duas extras. Estão nos flyers e são pedidos comuns.

## Navegação
Três entradas equivalentes, todas chegam à mesma grade filtrada:
1. **Por fabricante de referência e modelo**: Wärtsilä (W20, W26, W32), MaK (M25, M32), MAN (23/30, 23/30H, 28/32, 28/32H), Hyundai HiMSEN (21/32, 25/33), Yanmar, IMES.
2. **Por família**.
3. **Busca** por nome de produto, componente, modelo ou fabricante, em EN e PT. Sem busca por part number enquanto não houver dado.

Estado na URL: `/?brand=wartsila&model=w32&family=pistons&q=liner&lang=pt#products`. Compartilhável em reunião. O idioma preserva filtros e bandeja.

Regras de filtro:
- Dentro do mesmo grupo: OU (W20 ou W32). Entre grupos: E.
- Selecionar fabricante limita a lista de modelos. Modelo sem fabricante seleciona o fabricante sozinho.
- Chips removíveis, contador de resultados, "Clear all".
- Estado vazio útil: sugere remover o último filtro e oferece "Request it anyway" (linha livre no RFQ).
- Famílias sem item numa linha aparecem desabilitadas, com contagem zero, em vez de sumir.

## Superfícies
| Superfície | Conteúdo |
|---|---|
| Barra do Explorer | Alternador "By engine" e "By family", busca, chips, contador |
| Card editorial | Foto real tratada ou placeholder neutro, família em label, nome, "Reference: Wärtsilä W32", uma linha de descrição, "Add to request" |
| Detalhe (drawer no desktop, página `/portfolio/[slug]` no mobile) | Foto maior, família, lista literal de componentes, qualificadores "as stated in source", aplicações documentadas (marine, offshore oil and gas, power plants), nota de compatibilidade, fonte ("W32 FLYER, p.1, 14/07/2025"), CTA |
| Linha sem ficha | Cartão simples de escopo: "Listed in the institutional scope, October 2025. No data sheet available. Ask us." |
| Aviso fixo | "MPG Offshore / MPI does not represent any of the engine builders or OE parts manufacturers stated above. These are for reference only." (redação final a validar) |

Drawer: foco preso, ESC fecha, foco volta ao card, URL muda para deep link.

Card não é vitrine de e-commerce: sem preço, sem estrela, sem "comprar", sem badge de estoque. Grade assimétrica com um card largo a cada linha para quebrar a repetição.

## Seção IMES (dados documentados)
Comparação lado a lado, com as fotos reais.

| | EPM-XP plus NG | EPM-XP plus-vibro NG |
|---|---|---|
| Medição | Pressão de combustão | Pressão de combustão e vibroacústica |
| Sensor | HTT-06 | HTT-06 e sensor vibroacústico |
| Upgrade | Opção de firmware para plus-vibro | n/a |
| Part number do fabricante | IW-1711 | IW-1716 |
| Comum | 0 a 300 bar · ±0,5% FS · 0,1 °CA · 2T 40 a 950 RPM · 4T 200 a 1800 RPM · mais de 20 h de bateria · 1100 g · USB 2.0 · correção de TDC · IPOWER, IMEP, Pcomp | idem |

Fonte: fichas IMES 06/2023. Rótulo obrigatório: "Manufactured by IMES GmbH. Specifications per manufacturer data sheet, June 2023. Verify current version."
Sem tela de software simulando medição. A captura do software que está na ficha pode aparecer como imagem da ficha, com legenda.

## RFQ builder (V01 local, sem envio)
Fluxo:
1. "Add to request" em card ou detalhe. A bandeja aparece no canto com contador.
2. Bandeja: editar quantidade, part number (se o cliente souber), observação técnica. Remover. Adicionar linha livre.
3. Dados de contato: empresa, responsável, e-mail, telefone (opcional), embarcação ou unidade (opcional).
4. Revisão.
5. Saída demo: copiar resumo em texto, baixar `.json` e imprimir. Mensagem clara: "Demo mode. Nothing was sent."

Persistência: só as linhas de item em `localStorage`. **Dados pessoais não são gravados.**

Arquitetura pronta para integração: uma função `submitRfq(payload): Promise<Result>` com adaptador `demo` hoje e `email`, `crm` ou `webhook` depois. O formulário não muda quando o adaptador mudar. Envio real exige consentimento, validação no servidor, antispam, política de privacidade e contato aprovado.

Payload:
```json
{
  "version": 1,
  "createdAt": "ISO-8601",
  "lang": "en",
  "lines": [{ "itemId": "wartsila-w32-pistons", "product": "Pistons & liners", "referenceBrand": "Wärtsilä", "model": "W32", "partNumber": "", "quantity": 2, "note": "" }],
  "contact": { "company": "", "name": "", "email": "", "phone": "", "vessel": "" },
  "message": ""
}
```

## Rastreabilidade
Cada item carrega `source.file`, `source.page` e a data do documento. O detalhe mostra a fonte ao visitante. Um script de verificação (`scripts/check-catalog`) deve falhar o build se algum item não tiver fonte, se alguma imagem estiver com `verified: false` em produção, ou se aparecer preço, estoque ou prazo em qualquer campo.

## Trabalho de dados antes de construir
1. Reclassificar os 76 itens nas novas famílias.
2. Preencher `components` com a lista literal de cada flyer (o texto já está em `source/extracted-text/`).
3. Vincular imagens: cerca de 10 utilizáveis hoje (ver `ASSET_PLAN.md`, grupo B). O resto fica com placeholder até a MPI enviar originais.
4. Revisão técnica por alguém da MPG ou MPI antes de publicar.
