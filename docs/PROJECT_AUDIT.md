# MPG Offshore · Project audit

Fase 01, Discovery & Intelligence Audit. Data: 08/12/2026. Autor: AERA.
Tudo aqui foi lido ou testado nesta sessão. O que não pôde ser verificado está marcado como tal.

## 1. O que existe na pasta

| Caminho | Conteúdo | Estado |
|---|---|---|
| `CLAUDE.md`, `README.md`, `PROMPT_INICIAL.md`, `docs/BRIEFING.md` | Briefing original, ainda com MPI como marca principal | Válidos como regras de verdade. A marca protagonista passa a ser MPG Offshore (instrução de 08/12 prevalece) |
| `source/pdfs/` | 12 PDFs: MPI Introduction (25/10/2025), 9 flyers de linha (14/07/2025), 2 fichas IMES (06/2023) | Lidos por texto e por preview |
| `source/extracted-text/` | Texto bruto por página | IMES sem texto (PDF rasterizado). Dados lidos visualmente nos previews |
| `source/page-previews/` | 34 páginas renderizadas | Usadas para conferência |
| `source/raw-images/` + `manifest.json` | 288 imagens extraídas | Todas "unreviewed". Ver seção 4 |
| `content/catalog.seed.json` | 11 linhas, 11 categorias, 76 itens | Todos em nível de família, nenhum com imagem |
| `reference/moodboard/` | 3 moodboards | O arquivo marcado "(GOSTEI MAIS)" é o verde com luz quente. Os dois azuis trazem a marca MPG |
| `HUMAN/` | 6 inteligências (Images, Motion, DNA, Team, Social, Carroussel) | Ver seção 5 |
| `new-3d-landbase/` | Clone da base AERA (Next 16.2.2, React 19.2.4, Tailwind 4, Lenis, Framer Motion) com dependências instaladas | É aqui que o app está sendo construído |
| `integrations/human-motion`, `integrations/new-3d-landingbase` | Vazias (só `.gitkeep`) | As inteligências reais estão em `HUMAN/` e `new-3d-landbase/` |
| `public/assets/*` | Pastas reservadas, vazias | A produção vai para `new-3d-landbase/public/assets/` |

Não encontrado:

- **Logo original MPG Offshore.** Não há arquivo de logo em nenhum formato. A marca só aparece desenhada dentro dos dois moodboards azuis, que são composições geradas. Não foi recortada nem redesenhada. O header usa um lockup tipográfico provisório.
- **Inteligência YUMA.** Nenhum arquivo ou menção em toda a pasta.
- Qualquer conteúdo de MPG, MPI, Gávea ou marine dentro de `HUMAN/` (campanhas e memória de lá são da One Tap).

Atenção de repositório: a pasta `MPG` está dentro do Git acidental da HOME. Nada foi commitado. O clone `new-3d-landbase` tem Git próprio, sem remote, com alterações locais não commitadas.

## 2. Material técnico

### Hierarquia de fontes
1. **MPI Introduction, 25/10/2025**: referência institucional. Declara que substitui versões anteriores.
2. **Flyers de linha, 14/07/2025**: referência de componentes por motor.
3. **Fichas IMES, 06/2023**: fabricante IMES GmbH. A MPI não fabrica estes equipamentos.

### Linhas com flyer dedicado
| Linha | Arquivo | Páginas | Contagem declarada na p.1 | Observação |
|---|---|---|---|---|
| Wärtsilä W20 | W20 FLYER.pdf | 3 | 2000+ | ok |
| Wärtsilä W26 | W26 FLYER.pdf | 3 | 3000+ **"for the Wartsila W32"** | Erro no original. Omitir a contagem |
| Wärtsilä W32 | W32 FLYER.pdf | 3 | 3000+ | ok |
| MaK M25 | MaK - M25 FLYER.pdf | 3 | 1000+ | ok |
| MaK M32 | MaK - M32 FLYER.pdf | 4 | 1000+ | Cita sede de 10.000 m² nos EAU e máquina de corte de juntas |
| MAN 23/30 e 23/30H | MAN 23-30 FLYER.pdf | 3 | 800+ | ok |
| MAN 28/32 e 28/32H | MAN 28-32 FLYER.pdf | 3 | 1000+ **"for the MAN 23/30"** | Erro no original. Omitir. Linha ausente da tabela institucional |
| Hyundai HiMSEN 21/32 e 25/33 | HIMSEN - FLYER.pdf | 3 | 500+ | Melhor qualidade de fotos entre os flyers |
| Yanmar | YANMAR FLYER.pdf | 2 | sem contagem | Tabela institucional diz "all engine models" |
| IMES EPM-XP plus NG | EPM-XP PLUS NG.pdf | 2 | n/a | Ficha de fabricante |
| IMES EPM-XP plus-vibro NG | EPM XP - PLUS VIBRO NG.pdf | 2 | n/a | Ficha de fabricante |

### Escopo só na tabela institucional (sem flyer)
Wärtsilä VASA 32/LN/DF/V34SG e W32E; MAN 16/24, 21/31, 27/38; MaK M20; Bergen séries K, C, B; Caterpillar e Cummins ("all engine models"); turbocompressores ABB, KBB, MAN; separadoras Alfa Laval, Mitsubishi, GEA Westfalia. Entram no Explorer como "escopo informado, sem ficha", nunca como itens.

### Divergências que precisam de decisão
| Tema | Fonte A | Fonte B | Tratamento na V01 |
|---|---|---|---|
| Peças em estoque | 25.000+ (flyers, jul/2025) | 30.000+ (institucional, out/2025) | Usar só 30.000+, datado |
| Contagem W26 | cita W32 | | Omitir |
| Contagem MAN 28/32 | cita 23/30 | | Omitir |
| MAN 28/32 | tem flyer | não está na tabela | Exibir como linha documentada, disponibilidade a confirmar |
| Datas com erro de digitação | "14/07/2025e", "14/072025" | | Normalizar para 14/07/2025 |

### Afirmações sensíveis dos flyers
Aparecem no original e só devem ir ao ar com a redação "conforme documento de origem" e validação: "Genuine spares with a better price and warranty", "Certified", "With BV Certification", "EIAPP compliant", "U.S. Tested", "2500 bar tested", "Class certified", "undersizes available ex-stock". Garantia: o institucional diz "warranty similar to OEMs", nunca idêntica.

### IMES, dados lidos nos previews
Comuns aos dois modelos: faixa 0 a 300 bar; exatidão ±0,5% do fundo de escala (estática, com sensor HTT); resolução de amostragem 0,1 °CA; temperatura máxima na célula 300 °C (1 minuto a 350 °C); armazenamento 5 motores com 20 medições cada; medição online via USB ou Ethernet; interface USB 2.0; 4 pilhas NiMH AAA 930 mAh, mais de 20 horas; 1100 g com sensor e adaptador; 210 × 100 × 80 mm com capa; motores 2T de 40 a 950 RPM e 4T de 200 a 1800 RPM; correção de TDC; cálculo de IPOWER, IMEP e Pcomp; início de ignição; sensor HTT-06.
Diferença: o plus-vibro traz sensor vibroacústico (1 m de cabo) e monitoramento vibroacústico. O plus tem opção de upgrade de firmware para plus-vibro com sensor.
Part numbers do fabricante impressos na ficha: IW-1711 (plus), IW-1716 (plus-vibro), IW-1713 (upgrade), IW-8050 (software IPE), IW-1574, IW-1571. São os únicos part numbers documentados em todo o material.

## 3. Catálogo seed
- 76 itens, 74 com status "category-level; technical review required" e 2 (IMES) com "verify current specifications".
- Distribuição: W32 11, M25 11, M32 11, W26 8, W20 7, MAN 23/30 7, MAN 28/32 7, Yanmar 7, HiMSEN 5, IMES 2.
- As 11 categorias do seed não coincidem com as 12 famílias do briefing de 08/12. O mapeamento proposto está em `PRODUCT_ARCHITECTURE.md`.
- Nenhum item tem imagem associada. O vínculo imagem ↔ item ainda precisa ser feito à mão, conferindo no preview da página.

## 4. Imagens extraídas
- 288 arquivos. **224 têm menos de 300 px de largura**, 43 ficam entre 300 e 599 px, só 21 passam de 600 px.
- Fundos pretos chapados em boa parte (máscaras do PDF perdidas na extração). Algumas vieram quebradas (ex.: `himsen/p02-xref57`).
- Melhores para uso direto: IMES (`imes-epm-xp-plus/p01-xref791` 1080×1080, `p02-xref92` 809×848; `imes-epm-xp-plus-vibro/p01-xref800` 1001×1001). Aceitáveis para card com tratamento: HiMSEN (camisa, cabeçote, pistão, comando, bomba), bielas MAN 23/30 e 28/32, cabeçotes MaK M25 e M32.
- Conclusão: servem para thumbnails e drawers depois de recorte, limpeza de fundo e padronização. **Não servem para a hero** nem para imagens grandes. Pedir à MPI os originais em alta é a pendência de maior impacto no catálogo.

## 5. Inteligências disponíveis

### HUMAN (em `HUMAN/`)
| Módulo | O que oferece de fato | Uso neste projeto |
|---|---|---|
| Human Images | Método de direção fotográfica. Prompt em blocos fixos (CAMERA, LENS, LIGHT, SUBJECT, FOREGROUND, MIDGROUND, BACKGROUND, POST, COMPOSITIONAL GEOMETRY, MOOD), até 1.500 caracteres, "física, não adjetivos", sem texto nem logo na imagem, uma variável por iteração. Script `scripts/render_image.py` via Higgsfield CLI (`nano_banana_2`) ou Magnific MCP | Fórmula de prompt de todos os stills conceituais |
| Human Motion | Imagem primeiro, vídeo depois. **Portão: nenhum vídeo antes de frame aprovado.** Locks de consistência ("o sujeito, materiais, proporções e luz nunca mudam, só a câmera"). Dois frames aprovados como início e fim. Scripts via Higgsfield (`gpt_image_2`, `seedance_2_0`) | Regra de produção da hero filmada e dos loops |
| Human DNA | Estrutura de DNA.md (identidade, princípio editorial, sistema visual, foto e vídeo, tom de voz, audiência, aplicações) | Base do design system e, depois, do DNA da MPG |
| Human Team | Squad de 10 agentes com 6 checkpoints (brief, pesquisa, conceito, roteiro, storyboard, final). Não produz vídeo | Modelo de portões desta entrega |
| Human Social, Human Carroussel | Desdobramento para redes | Fora do escopo agora. Útil no lançamento |

Não há template de product shot ou macro pronto nos prompts da HUMAN. Os prompts do `ASSET_PLAN.md` foram escritos para este projeto seguindo a fórmula.

### new-3d-landbase
Hero de frame-sequence por scroll (canvas 2D percorrendo imagens pré-renderizadas), Lenis, Framer Motion, componentes de UI e um pipeline criativo com checklist de qualidade. **Não tinha Three.js, R3F nem GSAP.** A inteligência da base orienta que a hero final seja frame-sequence, não WebGL. Esta regra foi respeitada como destino de produção. Ver `HERO_STORYBOARD.md`.
`public/frames/` está vazia e `src/lib/hero.ts` ainda aponta para 169 frames que não existem.

### Referência Riotters (observada no navegador)
- Fundo branco, texto quase preto (#0A0B16). Fonte Helvetica própria em dois cortes: texto e micro.
- Títulos em caixa normal, 48 a 56 px, peso 400 a 500, tracking negativo forte. Micro labels de 9 px em caixa alta.
- Ordem: hero de frase única, faixa de clientes com números, reel emoldurado com controles (pause, unmute, expand), trabalhos selecionados com contador "05 \ 09", números grandes com legenda mínima, depoimentos, capacidades, estúdio, lab, CTA.
- **O "3D" deles é vídeo pré-renderizado**: giros de produto em MP4 1024×672 a 60 fps. Há um único canvas na página.
- O que levamos: ritmo, moldura de reel, contadores, números gigantes com legenda mínima, micro labels técnicos, 3D pré-renderizado. O que não levamos: layout, fundo branco como base, tipografia, textos.

## 6. Ferramentas de produção, verificadas hoje
| Ferramenta | Situação | Conclusão |
|---|---|---|
| **Magnific** (MCP conectado) | Plano Plus, **14.335 créditos**. Pelo MCP toda geração gasta crédito (o modo Relax só vale no site) | Hub viável de imagem, vídeo e upscale |
| Magnific, imagem | Nano Banana 2.1, GPT 2.6, Magnific One, até 4K, com imagem de referência | Disponível. Seedream não apareceu na lista recomendada. Confirmar por busca antes de prometer |
| Magnific, vídeo | Kling 2.5 (5 ou 10 s, 720p ou 1080p, frame inicial e final; frame final indisponível em 720p), Kling 3.0 e 4.0 | Disponível. "KLING 2.5 720" atende image-to-video simples. Para travar início e fim, usar 1080p |
| Magnific, acabamento | Upscale, relight, remoção de fundo | Disponível. Proibido em foto técnica de peça real quando alterar geometria |
| **Higgsfield** (MCP conectado, CLI instalada) | Plano free, **0,5 crédito** | Inviável hoje. Os scripts da HUMAN que dependem da CLI não rodam sem recarga |
| ElevenLabs, Figma, Adobe | Conectados | Não necessários nesta fase |

Nenhuma geração paga foi executada. Custos por asset devem ser simulados no Magnific antes de cada lote.

## 7. O que foi construído nesta fase
- Hero V01 navegável em `new-3d-landbase` (porta 3140), com 6 cenas, EN e PT, desktop e mobile.
- Nove documentos em `docs/` e capturas em `docs/hero-v01/`.
- Build de produção passou. Lint: sem erros nos arquivos novos. Restam 2 erros antigos da base (`ScrollRevealText.tsx`, `VideoMedia.tsx`), não tocados.
