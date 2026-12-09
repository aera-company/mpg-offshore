# MPG Offshore · Asset production plan

Fase 04 (planejamento). **Nenhuma geração paga foi feita.** Produção só começa depois da aprovação da direção e, para vídeo, depois da aprovação dos frames (portão da HUMAN Motion).

## Regras
1. Real e conceitual nunca se misturam. Pastas, nomes e rótulos separados.
2. Peça real: só recorte, limpeza de fundo, correção de cor e nitidez. Nada de geração, relight ou upscale criativo que altere geometria, furos, roscas, marcações ou proporções.
3. Conceitual: sempre rotulado no site. Nunca apresentado como instalação, equipe, cliente ou produto real. Sem logos, sem texto na imagem, sem rosto identificável.
4. Uma variável por iteração. Mesma imagem de referência em todas as chamadas de um lote.
5. Simular custo no Magnific antes de cada lote e registrar no CHANGELOG.

## Ferramentas (verificadas em 08/12/2026)
| Tarefa | Ferramenta | Motivo |
|---|---|---|
| Still conceitual | Magnific, Nano Banana 2.1 | Aceita imagem de referência, bom em produto e metal |
| Still com tipografia ou diagrama | Magnific, GPT 2.6 | Só se necessário. Texto fica em HTML |
| Image-to-video | Magnific, Kling 2.5 em 1080p | Frame inicial e final travados. Em 720p não há frame final |
| Upscale de hero | Magnific upscale | Só em conceituais |
| Recorte de produto real | Remoção de fundo (Magnific ou Adobe) + revisão manual | Sem alterar a peça |
| Frames de referência | Hero V01 em tempo real | Exportar stills das cenas, custo zero |
| Higgsfield | Indisponível (plano free, 0,5 crédito) | Só com recarga |

## Fórmula de prompt (método HUMAN Images)
Blocos fixos, em inglês, até 1.500 caracteres, descrevendo física e não adjetivos. Palavras proibidas: cinematic, epic, 8k, hyperrealistic.

Bloco de estilo comum a todos os conceituais (repetir idêntico em imagem e vídeo):

```
CAMERA: ARRI Alexa 35, locked off, eye level with the subject centre.
LIGHT: One long narrow softbox at 5600K, 70 degrees camera-left, grazing the metal. A thin overhead strip drawing the top edges. A single 2800K rim from behind camera-right touching one edge only. No frontal fill. Shadows fall to near black with a faint blue floor bounce.
BACKGROUND: Seamless matte black studio, no horizon line, no props.
POST BEHAVIOR: Visible fine film grain, neutral metal with no colour cast, highlights held below clipping.
LOCKS: No text, no logos, no brand marks, no people. The object never changes shape or proportion.
```

## Grupo A · Hero
| ID | Arquivo | Cena | Objetivo | Origem / referência | Ferramenta | Resolução | AR | Animação | Upscale | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| H-00 | `hero/v01-realtime` (código) | 01 a 06 | Previz e plano B | Procedural | Three.js | Vetorial | Livre | Scroll | Não | **Feito** |
| H-01 | `hero/h01-surface-macro.webp` | 01 | Macro de alumínio torneado, canaletas de anel | Still da V01 em macro | Nano Banana 2.1 | 4K | 16:9 | Frame inicial de H-02 | Sim | A produzir |
| H-02 | `hero/h02-reveal.mp4` → frames | 02 | Recuo contínuo da macro ao conjunto | H-01 início, H-03 fim | Kling 2.5 1080p, 5 s | 1920×1080 | 16:9 | Frame-sequence, cerca de 60 frames | Não | Depende de H-01 e H-03 |
| H-03 | `hero/h03-hero-pose.webp` | 02, 06 | Conjunto inteiro inclinado, a imagem-chave | Still da V01 cena 02 | Nano Banana 2.1 | 4K | 16:9 | Poster e LCP | Sim | **Feito.** Variação A escolhida em 08/12, upscale 2x (5504×3072) em `docs/hero-v01/h03-final/h03-a-4k.jpg`, integrada como quadro de repouso da hero |
| H-04 | `hero/h04-turn.mp4` → frames | 03 | Giro de 120° com varredura de luz | H-03 início, still V01 a 120° fim | Kling 2.5 1080p, 5 s | 1920×1080 | 16:9 | Frame-sequence | Não | Depende de H-03 |
| H-05 | (tempo real) | 04 | Exploded view com labels | Modelo V01 refinado | Three.js | n/a | Livre | Scroll | Não | Refinar material |
| H-06 | `hero/h06-return.mp4` → frames | 06 | Retorno à pose inicial | Fim de H-04, H-03 | Kling 2.5 1080p, 5 s | 1920×1080 | 16:9 | Frame-sequence | Não | Depende de H-04 |
| H-07 | `hero/h03-hero-pose-9x16.webp` | Mobile | Corte vertical dedicado | H-03 como referência | Nano Banana 2.1 | 2K | 9:16 | Poster mobile | Não | **Feito.** `h07-9x16-1.png` (1536×2752), integrado |
| H-08 | `hero/h08-engine-room.webp` | 05 | Sala de máquinas, motor em linha, sem marca | Moodboard preferido | Nano Banana 2.1 | 4K | 16:9 | Dissolvência a partir do traço técnico | Sim | A produzir |
| H-09 | `hero/poster.webp` + `.avif` | Fallback | Poster sem WebGL e imagem de LCP | H-03 | Conversão | 1920 e 960 | 16:9 e 9:16 | Nenhuma | Não | **Feito.** AVIF e WebP em `public/assets/hero/` (592 kB no total, o menor AVIF tem 14 kB) |

Prompt H-03 (SUBJECT e composição; somar o bloco de estilo comum):

```
LENS: 85mm, f/5.6, whole object in focus.
SUBJECT: @img1 A large marine engine piston with its connecting rod attached, hanging in the air with no support, tilted 23 degrees from vertical with the crown towards the upper right. Turned aluminium piston with four ring grooves and visible concentric machining lines. Forged steel connecting rod with a shot-peened matte surface and an I-section shank. A bronze bush is visible inside the small end. Two dark steel bolts at the big end cap.
COMPOSITIONAL GEOMETRY: Object occupies the right 40 percent of the frame, top of the crown 8 percent below the top edge. The left 55 percent is empty black for typography.
MOOD & ART DIRECTION: Studio product photograph of an engineering object treated as sculpture. Restrained, exact, quiet.
```

Prompt H-02 (image-to-video, método HUMAN Motion):

```
One continuous camera move, no cuts. Start frame: extreme close view of turned aluminium ring grooves. The camera pulls straight back and slightly down in a smooth decelerating move until the whole piston and connecting rod are in frame, matching the end frame exactly. The subject, its materials, its proportions and the lighting setup never change. Only the camera moves. No text, no logos, no sparks, no smoke.
```

Meta de peso da frame-sequence: 100 a 170 frames WebP de 1920 px, qualidade 80, total abaixo de 12 MB no desktop. Mobile com corte central e metade dos frames.

## Grupo B · Produto (fotos reais)
| ID | Arquivo | Destino | Origem | Tratamento | Resolução | Status |
|---|---|---|---|---|---|---|
| P-01 | `products/imes-epm-xp-plus.webp` | Seção 05, Explorer | `imes-epm-xp-plus/p01-xref791.jpeg` (1080×1080) | Recorte, fundo transparente | 1080 | Pronta para tratar |
| P-02 | `products/imes-epm-xp-plus-vibro.webp` | Seção 05, Explorer | `imes-epm-xp-plus-vibro/p01-xref800.jpeg` (1001×1001) | Idem | 1000 | Pronta para tratar |
| P-03 | `products/imes-case.webp` | Seção 05 | `imes-epm-xp-plus/p02-xref92.jpeg` (809×848) | Idem | 800 | Pronta para tratar |
| P-04 | `products/himsen-liner.webp` | Explorer | `himsen/p01-xref49.jpeg` | Recorte sobre fundo preto original | cerca de 560 | Conferir na página |
| P-05 | `products/himsen-cylinder-head.webp` | Explorer | `himsen/p01-xref47.jpeg` | Idem | cerca de 560 | Conferir |
| P-06 | `products/himsen-piston.webp` | Explorer | `himsen/p01-xref20.jpeg` (554×556) | Idem | 550 | Conferir |
| P-07 | `products/himsen-camshaft.webp` | Explorer | `himsen/p02-xref80.jpeg` (775×582) | Idem | 770 | Conferir |
| P-08 | `products/man-connecting-rod.webp` | Explorer | `man-23-30/p01-xref44.jpeg`, `man-28-32/p01-xref37.jpeg` | Idem. Verificar se é a mesma foto nos dois flyers | cerca de 480 | Conferir |
| P-09 | `products/mak-m25-cylinder-head.webp` | Explorer | `mak-m25/p01-xref35.jpeg` | Idem | cerca de 480 | Conferir |
| P-10 | `products/mak-m32-cylinder-head.webp` | Explorer | `mak-m32/p01-xref71.jpeg` | Idem | cerca de 480 | Conferir |
| P-xx | demais famílias | Explorer | 224 imagens abaixo de 300 px | **Insuficiente** | n/a | Pedir originais à MPI. Enquanto não vierem, placeholder editorial neutro |

Padrão de packshot: fundo Ice, peça ocupando 70% do quadro, sombra de contato suave, proporção 4:5 no card e 1:1 no drawer.

## Grupo C · Indústria e serviços (conceituais)
| ID | Arquivo | Seção | Objetivo | Ferramenta | Resolução | AR | Animação | Status |
|---|---|---|---|---|---|---|---|---|
| C-01 | `industry/marine.webp` | 08 | Casco e hélice em doca seca ou proa em mar calmo, sem nome de navio | Nano Banana 2.1 | 4K | 21:9 | Loop lento opcional (Kling 5 s) | **Feito em 08/12** (`c01-marine-2`, 4:3, 2K, integrada) |
| C-02 | `industry/offshore.webp` | 08 | Estrutura offshore ao amanhecer, à distância, sem marca | Nano Banana 2.1 | 4K | 21:9 | Idem | **Feito em 08/12** (`c02-offshore-1`, 4:3, 2K, integrada) |
| C-03 | `industry/power.webp` | 08 | Sala de geradores a diesel, perspectiva longa | Nano Banana 2.1 | 4K | 21:9 | Idem | **Feito em 08/12** (`c03-power-2`, 4:3, 2K, integrada) |
| C-04 | `services/workshop.webp` | 06 | Bancada com componente em medição, mãos com luvas, sem rosto | Nano Banana 2.1 | 2K | 4:5 | Nenhuma | A produzir, rotulado conceitual |
| C-05 | `services/in-situ.webp` | 06 | Detalhe de virabrequim com equipamento de usinagem, sem marca | Nano Banana 2.1 | 2K | 4:5 | Nenhuma | A produzir, rotulado conceitual |
| C-06 | `industry/warehouse.webp` | 07 | **Não gerar.** Armazém é instalação real declarada pela MPI | Foto institucional | n/a | n/a | n/a | Pedir à MPI |

Alternativa sem geração para C-01 a C-03: banco licenciado do Magnific (Freepik). Avaliar antes de gerar, lembrando que o briefing pede fugir de banco genérico.

## Grupo D · Motion e gráficos (feitos em código)
| ID | Item | Seção | Técnica | Status |
|---|---|---|---|---|
| D-01 | Traço técnico da linha de cilindros | 01 cena 05 | Three.js, arestas | Feito na V01 |
| D-02 | Labels ancorados em peças | 01 cena 04 | Projeção 3D para HTML | Feito na V01 |
| D-03 | Contador de cena e barra de progresso | 01 | HTML e CSS | Feito na V01 |
| D-04 | Números institucionais animados | 07 | Contagem por scroll, com fonte e data | A fazer |
| D-05 | Curva de pressão ilustrativa | 05 | SVG desenhado, rotulado "illustrative". Não simula medição real | A decidir. Só se não confundir com dado |
| D-06 | Mapa EAU e Holanda | 07 | SVG, sem pinos de endereço | A fazer |
| D-07 | Texto que se revela no scroll | 02 | `ScrollRevealText` da base | Pronto na base |
| D-08 | Open Graph 1200×630 | Meta | A partir de H-03 | Feito sem texto (`og-1200x630.jpg`). Versão com título quando o logo chegar |

## Ordem de produção proposta
1. H-03 (imagem-chave), 4 variações, escolher uma. É o primeiro gasto e o que valida o visual fotorreal.
2. H-01 e H-08 com H-03 como referência.
3. Aprovação dos frames. Só então H-02, H-04, H-06 em vídeo.
4. P-01 a P-10 (sem custo de geração).
5. C-01 a C-05.
6. H-07, H-09, D-08.

Volume estimado: cerca de 14 stills com 2 a 4 variações cada e 3 clipes de 5 s com 2 tentativas cada. Custo em créditos a simular antes de aprovar o lote.

## Grupo V03 · assets claros (proposta, nenhum gerado)

Direção: luz natural, fundo claro, fotografia editorial, baixa saturação, escala humana, pouco processamento aparente. Ferramenta proposta: Seedream 5.5 ou Nano Banana 2.1 no Magnific; custo simulado antes de cada lote. **Nada disso substitui foto real**: onde houver registro real da MPS ou da Gávea, ele tem prioridade.

| ID | Destino | Conteúdo | Observação |
|---|---|---|---|
| V3-S1 | Serviço 01 | Thruster azimutal suspenso em oficina clara, técnico de costas em escala | Hoje: ilustração técnica |
| V3-S2 | Serviço 02 | Cabeçote em bancada, luz de janela, ferramentas de medição | idem |
| V3-S3 | Serviço 03 | Rotor de turbocompressor em máquina de balanceamento | idem |
| V3-S4 | Serviço 04 | Painel elétrico aberto, mão com luva e multímetro, sem marcas | idem |
| V3-S5 | Serviço 05 | Pátio de shorebase de dia, contêineres, guindaste, embarcação de apoio ao fundo | idem |
| V3-S6 | Serviço 06 | Mesa de planejamento com desenho técnico e relatório fotográfico, sem texto legível | idem |
| V3-I1 a I3 | Indústrias | Versões diurnas de marine, offshore e power generation | Hoje: imagens do entardecer de 08/12 |
| V3-P1 | Product explorer e IMES | Packshots claros das famílias sem foto | Só com foto real da peça como base; nunca peça inventada |

Estimativa: 9 imagens × 2 variações × 65 créditos ≈ 1.170 créditos. Simular antes.
