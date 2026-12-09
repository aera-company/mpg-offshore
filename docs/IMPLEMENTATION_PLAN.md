# MPG Offshore · Plano técnico de implementação

## Onde está o app
`new-3d-landbase/` dentro da pasta do projeto (clone da base AERA com Git próprio, sem remote).

```bash
npm --prefix new-3d-landbase run dev -- -p 3140
```

```bash
npm --prefix new-3d-landbase run build
```

```bash
npm --prefix new-3d-landbase run lint
```

Porta 3140 reservada para este projeto. `.claude/launch.json` na raiz já aponta para ela.

## Stack
| Camada | Escolha | Situação | Motivo |
|---|---|---|---|
| Framework | Next.js 16.2.2, App Router, React 19.2.4, TypeScript | Instalado | Base AERA, estático, compatível com Vercel |
| Estilo | Tailwind 4 + tokens CSS | Instalado | Tokens em `:root`, utilitários para layout |
| Scroll suave | Lenis 1.3 | Instalado | Padrões seguros para Safari, desligado em reduced motion |
| Reveals | Framer Motion 12 | Instalado | Já usado pelos componentes `ui/` da base |
| 3D | three 0.187 + three-bvh-csg 0.0.19 | **Adicionado nesta fase** | Só na hero, em módulo isolado com import dinâmico |
| React Three Fiber | Não usar | | Uma cena só, imperativa. R3F somaria peso sem ganho |
| GSAP e ScrollTrigger | Não usar por enquanto | | O scroll da hero é um cálculo de progresso em rAF. Reavaliar só se a seção 04 pedir timeline complexa |
| Dados | JSON local tipado | A fazer | Sem CMS, sem backend na V1 |
| i18n | Dicionário local EN e PT-BR com parâmetro `lang` na URL | Parcial (hero) | Sem dependência. Migrar para rotas `/en` e `/pt` só se SEO pedir |

Regra aprendida nesta fase: classes próprias (`.cta`, `.display`, `.label`) ficam fora de layer e vencem utilitários Tailwind. Breakpoints como `hidden sm:block` vão sempre num wrapper sem essas classes.

`turbopack.root` já está fixado em `next.config.ts` (necessário por causa do `package-lock.json` na HOME).

## Estrutura
```
new-3d-landbase/
  src/app/                      layout, page, globals.css
  src/app/portfolio/[slug]/     detalhe linkável (Fase 05)
  src/components/sections/      CinematicHero (feito), CriticalOperations, ProductExplorer,
                                PrecisionScene, DiagnosticsCompare, Services, GlobalCapability,
                                Industries, RfqBuilder, Closing, Footer
  src/components/three/         HeroScene.ts (feito)
  src/components/catalog/       ProductCard, ProductDetail, Filters, InquiryTray
  src/components/ui/            base AERA (Button, SectionLabel, ScrollRevealText...)
  src/content/                  catalog.json, copy.en.ts, copy.pt.ts
  src/lib/                      catalog.ts (filtros puros e testáveis), rfq.ts (adaptadores), i18n.ts
  public/assets/                hero, products, industry, services, brand
content/, source/, reference/   ficam na raiz do projeto e nunca são servidos
```

## Fases
| Fase | Entrega | Depende de | Pronto quando |
|---|---|---|---|
| 01 Discovery | `PROJECT_AUDIT.md` | | **Feito** |
| 02 Creative direction | `CREATIVE_DIRECTION.md`, `DESIGN_SYSTEM.md` | | **Feito, aguardando aprovação** |
| 03 Hero V01 | Hero navegável em tempo real | | **Feito, aguardando aprovação** |
| 04 Asset production | H-03 e demais do `ASSET_PLAN.md` | Aprovação da direção e do gasto | Frames aprovados antes de qualquer vídeo |
| 05 Product Explorer | Dados reclassificados, Explorer, detalhe, bandeja, RFQ demo | Decisão de taxonomia | **Feito em 08/12** |
| 06 Full landing | Seções 02 e 04 a 10 | Textos e números validados | **Estrutura e texto feitos em 08/12** (375 e 1440 conferidos). Faltam imagens C-01 a C-03 e validação de redação |
| 07 Motion e refinamento | Frame-sequence final, transições, performance | Assets da Fase 04 | Metas abaixo cumpridas em aparelho real |
| 08 Deploy | Vercel, prévia protegida | Pendências de `VALIDATION_PENDING.md` fechadas | Aprovação formal de marca, contatos e dados |

Ordem sugerida depois da aprovação: 05 em paralelo com 04 (uma é código, a outra é produção de imagem), depois 06 e 07.

## Performance
| Métrica | Meta | Situação na V01 |
|---|---|---|
| LCP | abaixo de 2,5 s em 4G | **1,06 s desktop e 0,95 s celular** em Chrome headless com 4G lento e CPU 4× (08/12). Falta aparelho real |
| JS inicial | abaixo de 180 kB gzip sem three | Não medido. three entra por import dinâmico |
| 3D | 60 fps em notebook, 30 fps ou mais em celular médio | Fluido no teste em desktop. **Não medido em aparelho real nem em Safari** |
| CLS | abaixo de 0,05 | Palco com altura fixa de 100svh |
| Peso de frames (final) | abaixo de 12 MB desktop, 6 MB mobile | A produzir |

Técnicas já aplicadas: DPR limitado a 2 (1,75 no mobile), um único draw por rAF, renderização pausada fora da tela, DOM atualizado por ref e não por estado React, sem sombras em tempo real, CSG calculado uma vez na carga, ambiente de luz procedural (nenhum HDRI baixado).

A fazer na Fase 07: medir a carga do CSG em celular médio e, se passar de 150 ms, exportar a geometria pronta em GLB comprimido; medir jank no WebKit; lazy load de tudo abaixo da dobra; AVIF e WebP com `sizes`.

## Acessibilidade e SEO
- Teclado em toda a página, foco preso no drawer, ESC, retorno de foco.
- `prefers-reduced-motion` respeitado (já na hero).
- Um `h1`, hierarquia por seção, `alt` em fotos reais com nome da família e do documento.
- Metadata e Open Graph por idioma. **`robots: noindex` ligado** até a Fase 08.
- Sem schema de Product com oferta ou preço.

## Segurança e dados
- Nenhuma chave de API no frontend nem no repositório. Geração de assets acontece fora do app.
- PDFs e textos brutos ficam fora de `public/`. PDF para download só com autorização.
- RFQ demo não envia nada e não grava dados pessoais.
- Contatos da MPI que aparecem nos flyers não entram no site como contatos da MPG.

## Testes previstos
| Tipo | O quê |
|---|---|
| Unitário | Funções de filtro e busca, serialização do RFQ, verificação de rastreabilidade do catálogo |
| Fluxo no navegador | Filtros combinados, estado vazio, deep link, troca de idioma preservando filtro e bandeja, RFQ demo, drawer por teclado |
| Visual | 360, 768, 1440, reduced motion, sem WebGL |
| Aparelho real | iPhone (Safari), Android médio, notebook em projetor |

## Git e deploy
- Nada foi commitado. A pasta `MPG` está sob o Git acidental da HOME: **não commitar ali**.
- Quando autorizado: criar repositório próprio para o app (padrão AERA `aera-company/...`) e mover `docs/` e `content/` para dentro dele, deixando `source/` e `reference/` fora do repositório público.
- Deploy na Vercel só com ordem expressa, com proteção por senha enquanto houver pendência de marca.
