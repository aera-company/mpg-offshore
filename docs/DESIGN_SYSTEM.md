# MPG Offshore · Design system

## V03 · light-first (09/12/2026), substitui a V01 onde houver conflito

| Token | Hex | Uso | Proporção-alvo |
|---|---|---|---|
| Ice White `--ice` | #F5F6F7 | Base da página | 45% |
| Mineral Grey `--mineral` | #DDE1E5 | Planos (joint venture), placas | 25% |
| Mist `--mist` | #ECEEF1 | Placas de imagem, bloco MPI | |
| Deep Graphite `--black` / `--ink` | #0B131D | Hero, Precision, fechamento; texto no claro | 20% |
| Engineering Blue `--electric` | #175BC4 | Botão principal, número do capítulo, linhas da MPS | 10% |
| Blue on dark `--electric-hi` | #5B9BF0 | Azul sobre grafite | pontual |
| Ink 2 / Ink 3 | #3B4652 / #5D6874 | Texto secundário e rótulos no claro | |

Tipografia:
- **Geist** (OFL) para títulos e texto. Títulos (`.display`) em caixa normal, peso 500, entrelinha 0,98, tracking −0,042em. Segunda linha do título em cinza (`text-ink-3`).
- **Barlow Condensed** em caixa alta (`.display-x`) só na hero e no fechamento.
- **IBM Plex Mono** só em rótulos de capítulo (`.eyebrow`: número azul + nome) e etiquetas de desenho técnico.
- Botões em Geist 15px, caixa normal, raio 3px. Principal azul, secundário contornado.

Componentes novos: abas do showcase de serviços (`.svc-tab`), ilustração técnica com traço que se desenha (`.schematic`), mapa de convergência da JV (`.jv-lines`), linha do tempo (`.tl`), alternador de jornada (`.req-tabs`), escolha de urgência (`.choice`), header claro com logo colorido depois da hero (`.header-solid`), rodapé claro.

Contraste (calculado): Ink sobre Ice 17,3:1; Ink 3 sobre Ice 5,3:1; branco sobre Engineering Blue 6,3:1; Engineering Blue sobre branco 6,3:1. Ink 3 sobre Mineral dá 4,3:1, abaixo do AA: no fundo mineral os rótulos usam Ink 2 (7,3:1).

---


Fase 02. Proposta, não identidade oficial. Tokens implementados em `new-3d-landbase/src/app/globals.css`.

## Cor
| Token | Hex | Uso | Proporção alvo |
|---|---|---|---|
| `--black` Industrial Black | #080C10 | Fundo dos capítulos escuros | 55% |
| `--navy` Deep Navy | #061324 | Profundidade, gradiente de palco | 10% |
| `--marine` Marine Blue | #092C56 | Halo atrás do produto | 5% |
| `--ice` Ice White | #F3F5F7 | Texto sobre escuro, fundo das ferramentas | 22% |
| `--titanium` Titanium | #A4ADB7 | Texto secundário sobre escuro | 5% |
| `--electric` Electric Blue | #247BC1 | Acento: CTA primário, ponto final, numeração | 3% |
| `--electric-hi` | #4AA3EA | Traço técnico e labels sobre fundo escuro | pontual |
| `--warm` | #FF8A3A | Só como luz dentro de imagem e 3D. Nunca em UI | 0% em UI |
| `--muted` | #7F8A96 | Labels terciários | pontual |
| `--line` | Ice 14% | Linhas de 1 px | pontual |

Contraste calculado (WCAG 2.1):
- Ice sobre Black: 17,9:1. Titanium sobre Black: 8,6:1. Muted sobre Black: 5,6:1. Electric-hi sobre Black: 7,2:1.
- Branco sobre Electric (CTA primário): 4,49:1. Fica um fio abaixo do AA para texto pequeno (4,5:1). **Decisão pendente:** escurecer o fundo do CTA para #1F6FB0 (5,3:1) ou manter o azul exato do moodboard. Recomendo escurecer.
- Electric sobre Ice (numeração no claro): 4,1:1. Uso decorativo. Para texto no claro, usar Marine Blue (12,8:1) ou o cinza #5B6672 (5,4:1).

Regras:
1. Um acento por tela. Se há CTA azul, não há outro azul competindo.
2. Azul nunca tinge fotografia. As imagens mantêm metal neutro.
3. Luz quente aparece no máximo em uma borda do objeto.

## Tipografia
| Papel | Família | Peso | Licença | Uso |
|---|---|---|---|---|
| Display | Barlow Condensed | 600 (500 opcional) | SIL OFL | Frases da marca, títulos de seção |
| Texto | Inter | 400, 500 | SIL OFL | Parágrafos, formulários |
| Técnico | IBM Plex Mono | 400, 500 | SIL OFL | Labels, numeração, fonte de documento, botões |

Todas via `next/font` (self-host automático, sem chamada externa em produção).

Escala:
| Estilo | Tamanho | Entrelinha | Tracking | Caixa |
|---|---|---|---|---|
| Display XL (hero) | clamp(64px, 12.4vw, 224px) | 0.84 | -0.012em | Alta |
| Display L (cena) | clamp(40px, 5.6vw, 92px) | 0.84 | -0.012em | Alta |
| Display M (seção clara) | clamp(44px, 6vw, 104px) | 0.84 | -0.012em | Alta |
| Display S (lista) | clamp(26px, 2.6vw, 40px) | 0.95 | -0.012em | Alta |
| Body L | 17px | 1.6 | 0 | Normal |
| Body | 15px | 1.6 | 0 | Normal |
| Label | 11px | 1.4 | 0.16em | Alta |
| Botão | 12px | 1 | 0.14em | Alta |

Largura de leitura: 38 a 44 caracteres ao lado de títulos, 62 no máximo em texto longo.

## Grid e espaço
- 12 colunas, largura máxima 1680 px.
- Margem lateral `--gutter`: clamp(20px, 4vw, 64px).
- Espaço vertical entre seções: 96 px no mobile, 144 px no desktop.
- Linhas técnicas de 1 px marcam o topo (abaixo do header, 72 px) e a base do palco (64 px).
- Cantos retos. Raio 0 em botões e cards. Só pontos de âncora são redondos.

## Componentes definidos na V01
| Componente | Especificação |
|---|---|
| Header | 72 px, transparente sobre a hero. Lockup à esquerda, navegação em label, idioma EN / PT, CTA contornado de 40 px (some abaixo de 640 px) |
| CTA primário | 52 px de altura, fundo Electric, label mono, seta que avança 4 px no hover. Hover inverte para Ice com texto Black |
| CTA secundário | Mesma medida, contorno de 1 px Ice 28% |
| Label de seção | Traço de 40 px Electric seguido de label mono |
| Label de peça | Ponto de 6 px, linha de 80 px (20 px no mobile), número em Electric-hi e nome em Ice |
| Rodapé do palco | Contador "03 / 06", nome da cena, aviso conceitual, indicador de scroll |
| Barra de progresso | 2 px na base do palco, Electric |
| Lista editorial | Linhas separadas por 1 px, número em mono, título em Display S, nota em Body |

A especificar na Fase 05: card de produto, drawer de detalhe, chips de filtro, campo de busca, bandeja de consulta, campos do RFQ, tabela comparativa IMES.

## Motion
| Uso | Duração | Curva |
|---|---|---|
| Entrada de texto da hero | 900 ms, atraso escalonado de 100 a 450 ms | cubic-bezier(0.2, 0.7, 0.1, 1) |
| Abertura da câmera (macro para revelação) | 3,2 s | expo out |
| Troca de texto entre cenas | atrelada ao scroll, janela de 5 a 7% do percurso | smoothstep |
| Hover de botão | 250 ms | ease |
| Fade do canvas | 1,2 s | linear |

Regras: nada bloqueia o scroll; `prefers-reduced-motion` desliga abertura, respiro e scroll suave e renderiza quadro a quadro só quando o scroll muda; sem autoplay de áudio.

## Imagem
| Tipo | Tratamento |
|---|---|
| Produto real (catálogo) | Recorte, fundo Ice ou transparente, sombra de contato suave, mesma altura de câmera aparente por família. Sem geração sobre a peça |
| Conceitual (hero, capítulos) | Preto profundo, luz lateral, grão visível, sempre rotulado como conceitual |
| Operação e indústria | Larga, cinematográfica, dessaturada para o azul nas sombras, sem pessoas com rosto identificável nem logos |

## Acessibilidade
- Um único `h1` (título da hero). Cenas seguintes em `h2`.
- Foco visível de 2 px Electric-hi com offset de 3 px.
- Canvas com `aria-hidden`. Toda informação da hero existe em HTML.
- Labels do exploded view são decorativos (`aria-hidden`). A lista de famílias real vive no Explorer.
- Áreas de toque de 40 px ou mais.

## Marca
Lockup provisório: "MPG Offshore" em Barlow Condensed 600 e, a partir de 1024 px, "JV · Gávea | Marine Power" em label. **Substituir pelo logo aprovado assim que o arquivo vetorial chegar.** O símbolo de engrenagem dos moodboards não foi reproduzido.
