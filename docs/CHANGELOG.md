# MPG Offshore · Changelog

## 2026-12-08 · Primeira execução (Fases 01 a 03)

### Decisões
| Área | Decisão | Motivo |
|---|---|---|
| Marca | MPG Offshore é a protagonista. MPI é a origem documentada do portfólio | Instrução de 08/12 prevalece sobre `CLAUDE.md` e `BRIEFING.md`, que tratavam MPI como marca principal |
| Marca | Logo não redesenhado. Lockup tipográfico provisório | Não há arquivo de logo. A marca só existe dentro dos moodboards |
| Direção | Síntese: composição e luz do moodboard preferido, paleta azul do moodboard MPG, âmbar só como luz | Evita o "tudo azul" e mantém a riqueza cinematográfica |
| Direção | Hero sem navio, com um único componente como escultura | Briefing e diferenciação |
| Tipografia | Barlow Condensed, Inter, IBM Plex Mono (todas OFL) | Sugeridas no `CLAUDE.md`, licença livre |
| Tipografia | Caixa alta só no display | Segue o briefing. Ponto aberto para validação |
| Hero | Tempo real em Three.js na V01, como previz e plano B. Destino recomendado: híbrido com frame-sequence | Custo zero agora, respeita a regra da base e resolve consistência dos vídeos gerados |
| Hero | Abertura por tempo (cenas 01 e 02), scroll nas cenas 03 a 06, cerca de uma tela por cena | Impacto antes de qualquer interação, sem prender o scroll |
| Hero | Cena 05 em traço técnico de linha de cilindros | Não há imagem de aplicação aprovada e não se gerou nada pago |
| Stack | three e three-bvh-csg adicionados. Sem R3F e sem GSAP | Uma cena imperativa não justifica mais dependências |
| App | Construído em `new-3d-landbase/`, porta 3140 | Clone da base já instalado dentro do projeto, padrão dos outros projetos AERA |
| Produção | Magnific como hub. Higgsfield fora | Magnific Plus com 14.335 créditos. Higgsfield em plano free com 0,5 crédito |
| Dados | Contagens de W26 e MAN 28/32 omitidas. Só 30.000+ (outubro), nunca 25.000+ | Erros e divergências nos originais |
| SEO | `robots: noindex` | Prévia não aprovada |

### Arquivos criados
- `docs/PROJECT_AUDIT.md`, `CREATIVE_DIRECTION.md`, `DESIGN_SYSTEM.md`, `HERO_STORYBOARD.md`, `ASSET_PLAN.md`, `PRODUCT_ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `VALIDATION_PENDING.md`, `CHANGELOG.md`
- `docs/hero-v01/` (7 capturas)
- `.claude/launch.json`
- `new-3d-landbase/src/components/three/HeroScene.ts`
- `new-3d-landbase/src/components/sections/CinematicHero.tsx`

### Arquivos alterados
- `new-3d-landbase/src/app/layout.tsx` (fontes, metadata, noindex)
- `new-3d-landbase/src/app/globals.css` (tokens MPG, tipografia, CTA, palco)
- `new-3d-landbase/src/app/page.tsx` (hero e índice das próximas seções)
- `new-3d-landbase/package.json`, `package-lock.json` (three, three-bvh-csg, three-mesh-bvh, @types/three)

### Não alterados
`CLAUDE.md`, `README.md`, `PROMPT_INICIAL.md`, `docs/BRIEFING.md`, `content/catalog.seed.json`, `source/`, `reference/`, `HUMAN/`. A hero de frame-sequence original da base (`sections/Hero.tsx`, `lib/hero.ts`) foi mantida para a fase final.

### Verificação
- `tsc --noEmit`: sem erros.
- `next build`: passou.
- `eslint`: sem erros nos arquivos novos. 2 erros antigos da base permanecem (`ui/ScrollRevealText.tsx`, `ui/VideoMedia.tsx`).
- Navegador embutido: 6 cenas conferidas em 1440×900 e 375×812, EN. Sem erros no console. Sem scroll horizontal em 375 px.
- Chrome headless (1440×900): quadro de abertura conferido de forma independente.
- Troca para PT conferida na cena 04. Demais cenas em PT não foram vistas uma a uma.
- Não verificado: Safari, iOS e Android reais, medição de fps e LCP, modo sem WebGL, reduced motion na prática.
- Observação de ambiente: no painel de preview do app a página às vezes congela o primeiro quadro após recarregar (título e 3D não aparecem até a aba ser trazida à frente). No Chrome o quadro inicial renderiza normalmente.

### Não feito, de propósito
- Nenhuma geração paga de imagem ou vídeo.
- Nenhum commit, push ou deploy.
- Landing completa, catálogo e RFQ (aguardam aprovação da direção).

### Próximo passo
Aprovação da direção. Em seguida, still H-03 no Magnific e início do Product Explorer em paralelo.

## 2026-12-08 · H-03, primeiro still fotorreal (Fase 04, início)

- Aprovado pelo Tiago: gerar o H-03 no Magnific.
- Custo simulado antes e confirmado depois: **260 créditos** (4 imagens × 65), Nano Banana 2.1, 16:9, 2K. Saldo anterior: 14.335.
- Referência usada: quadro limpo da Hero V01 (`h03-reference-previz.jpg`), exportado pelo novo modo `?still` (http://localhost:3140/?still), que esconde a interface e deixa só o palco 3D. Serve para exportar os quadros inicial e final dos próximos planos.
- Resultado: 4 variações em `docs/hero-v01/h03-candidates/` (`h03-a` a `h03-d`, PNG 2752×1536, mais prévias JPG). As quatro mantiveram pose, inclinação e posição no quadro da previz.
- Diferença em relação à previz: nas quatro o bronze aparece na bronzina da cabeça da biela, e não na bucha do olhal. A e B trazem capa com quatro parafusos; C e D, dois.
- Nada foi integrado ao site ainda. Falta escolher a variação, fazer upscale para 4K e derivar poster, corte 9:16 e Open Graph.
- Alteração de código: `CinematicHero.tsx` ganhou o modo `?still`.

## 2026-12-08 · H-03 escolhido e integrado

- Escolha do Tiago: **variação A**.
- Gasto desta etapa, sempre simulado antes: upscale 2x da A em modo fiel (270 créditos) e duas opções de corte vertical 9:16 a partir da A (130 créditos). **Total do dia no Magnific: 660 créditos** (260 + 270 + 130).
- Corte vertical: usada a opção 1, que manteve o alumínio claro da A. A opção 2 voltou para o aspecto da previz e foi descartada (arquivo guardado em `docs/hero-v01/h03-final/`).
- Derivados em `new-3d-landbase/public/assets/hero/`: `h03-1600/2560/3840` e `h07-750/1125` em AVIF e WebP, `og-1200x630.jpg`.

### Como a hero funciona agora
- **Repouso (abertura e fechamento):** a foto H-03. É a imagem de LCP, o fallback sem WebGL e o quadro de reduced motion.
- **Cenas 01 e 02:** a foto abre ampliada na região dos anéis e recua até o conjunto inteiro em 3,2 s.
- **Cenas 03 a 05:** ao rolar, a foto cede lugar ao conjunto 3D em tempo real (giro, exploded view, linha de cilindros).
- **Cena 06:** o 3D volta exatamente à pose de abertura e a foto retorna. O fim é o começo.
- O 3D foi reenquadrado para casar com a foto (desktop e retrato) e as bronzinas passaram a bronze, como na A.

### Decisões
| Decisão | Motivo |
|---|---|
| Foto como repouso, 3D só no scroll | Impacto fotorreal antes de qualquer interação e LCP leve, sem perder o exploded view interativo |
| Enquadramento da foto pela altura do palco, igual ao 3D | Evita salto na troca foto ⇄ 3D em telas mais largas que 16:9 |
| Foto sem animação de opacidade | A imagem aparece mesmo se a animação não rodar |
| Open Graph sem título por enquanto | Aguardando logo aprovado |

### Pontos de atenção
- A foto traz **gravações ilegíveis na saia do pistão**, criadas pelo modelo. Não são marcações reais. Recomendo retocar antes de publicar para ninguém ler como número de peça.
- A peça da foto tem capa com quatro parafusos e o modelo 3D tem dois. Na troca aparece um leve fantasma por uma fração do scroll. Solução definitiva: remodelar a capa ou trocar as cenas 03 e 06 por frame-sequence.
- Entre 9:10 e 3:2 de proporção (tablets em pé e janelas estreitas) o alinhamento foto ⇄ 3D é aproximado.
- Verificado: build, tipos, lint dos arquivos novos, Chrome headless em 1440×900 e painel do app em 375×812 nas trocas de 3,6% e 95% do scroll. Não verificado: Safari, aparelhos reais, tablet.

## 2026-12-08 · Product Explorer e RFQ builder (Fase 05)

Aprovado pelo Tiago. Sem gasto de crédito.

### Entregue
- **Catálogo rastreável:** `new-3d-landbase/scripts/build-catalog.py` gera `src/content/catalog.json` com 11 linhas, **112 itens e 300 componentes**, transcritos dos flyers. Cada item e cada componente carrega arquivo, página e data. O script falha se faltar fonte, tradução ou se aparecer campo de preço, estoque ou prazo. O `content/catalog.seed.json` original não foi alterado.
- **Explorer (seção 03):** duas visões equivalentes (por motor, por família), busca em EN e PT sem acento, filtros combináveis (OU dentro do grupo, E entre grupos), chips removíveis, contador, limpar, famílias sem item desabilitadas com contagem, estado vazio com "Request it anyway".
- **Links compartilháveis:** `?brand=`, `?model=`, `?family=`, `?q=`, `?view=family`, `?item=`, `?lang=pt`. A troca de idioma preserva filtros, item aberto e lista.
- **Detalhe:** painel lateral (tela cheia no celular) com componentes literais, qualificadores marcados "as stated in source", aplicações documentadas, nota de compatibilidade e documento de origem. Foco preso, ESC fecha, foco volta ao item.
- **IMES:** dois itens com dados técnicos e part numbers do fabricante, rotulados "Manufactured by IMES GmbH".
- **Escopo institucional sem ficha:** motores, turbos e separadoras citados só na tabela da MPI aparecem em bloco próprio, sem itens.
- **RFQ builder (seção 09):** lista editável (quantidade, part number digitado pelo cliente, observação), linha livre, contato, revisão, copiar resumo e baixar `.json`. Modo demo: nada é enviado. Só os itens ficam no armazenamento local; dados de contato não são gravados. `src/lib/rfq.ts` é o ponto único para o adaptador de envio futuro.
- **Fotos reais:** 9 itens com foto extraída dos PDFs, conferida contra a página e só reenquadrada (HiMSEN cabeçote, pistão e comando; MaK M25 e M32 cabeçote; MAN 23/30 e 28/32 biela; os dois IMES).

### Decisões
| Decisão | Motivo |
|---|---|
| Taxonomia com 15 famílias | As 12 do briefing, mais Sensors & instrumentation, Tools e **Engine systems & ancillaries** (comando, amortecedores, acoplamentos, motor de partida, foles, termostatos, articulações). Sem essa última, 47 dos 300 componentes citados nos flyers ficariam sem lugar |
| "Valves" virou "Valves & valve train" e "Connecting rods" virou "Connecting rods & fasteners" | É como os flyers agrupam |
| Separators sem itens | Só há marcas de referência, nenhuma lista de componentes |
| "Engine performance analyzers" citado nos flyers de motor fica em Tools | A família Analyzers ficou só com os dois IMES, que têm ficha |
| **Lista editorial em vez de grade de cards** | 103 dos 112 itens ainda não têm foto utilizável. Uma grade de quadros "photo pending" ficava vazia e lenta de ler. A lista mostra miniatura quando há foto e número quando não há |
| Detalhe por `?item=` em vez de rota `/portfolio/[slug]` | Mesmo efeito de link direto, sem duplicar a página. Rota dedicada entra se o SEO pedir |
| Sem "imprimir" no RFQ | Copiar e baixar cobrem a demo. Impressão pede folha de estilo própria |
| Header com fundo sólido fora da hero | As seções seguintes são claras |

### Correção de base
- O bloco `.grain::after` (grão de filme) tem um data URL que faz o processador de CSS **descartar todas as regras escritas depois dele**. Foi movido para o fim de `globals.css`, com aviso. Era a causa de estilos novos "não aplicarem".

### Verificação
- `tsc`, `next build`: ok. `eslint`: sem erros nos arquivos novos (2 avisos de `<img>` em fotos locais; 2 erros antigos da base permanecem).
- Navegador embutido, 1440×900 e 375×812: link direto com filtros, contagem, abrir e fechar detalhe, adicionar e remover, persistência da lista, troca EN/PT preservando filtros, lista e contato, busca "bronzinas" em PT, estado vazio (Yanmar + turbo), visão por família, sem scroll horizontal, sem erros no console.
- Não verificado: Safari e aparelhos reais, leitor de tela, o download do `.json` e a cópia para a área de transferência (só a geração do resumo foi conferida), navegação completa por teclado na lista.

### Pendente nesta frente
- Revisão técnica dos 112 itens por alguém da MPG ou MPI.
- Fotos originais para os outros 103 itens.
- O atalho flutuante da consulta cobre o canto inferior direito da lista no celular.
- Capturas em `docs/explorer-v01/`.

## 2026-12-08 · Logo oficial aplicado

- Tiago enviou as duas versões do logo MPG Offshore (branca e colorida, WebP 2000×856 com transparência).
- Originais guardados em `reference/brand/`. Cópias web (720 px, WebP e PNG) em `new-3d-landbase/public/assets/brand/`. **Só redimensionamento proporcional**: nada foi redesenhado, recortado ou recolorido.
- Header: o lockup tipográfico provisório saiu. Entra a versão branca, com 48 px de altura no desktop e 38 px no celular. Rodapé: versão branca com 96 px.
- A versão colorida está guardada para superfícies claras e ainda não é usada (header e rodapé são escuros).
- Conferido em 1440×900 e 375×812, sem scroll horizontal.

### Pontos de atenção
- Na altura do header a linha "JV - GAVEA | MARINE POWER" fica ilegível (cerca de 4 px). É limite do formato empilhado. Uma versão horizontal ou só com símbolo e nome resolveria; depende de quem cuida da marca.
- Favicon e Open Graph ainda não levam o logo. Fazer o favicon exigiria recortar o símbolo, o que conta como alterar a marca e precisa de aprovação.
- Não recebi manual de marca: área de respiro e tamanho mínimo foram escolhidos por bom senso.

### Ambiente
- O servidor de desenvolvimento passou a servir CSS antigo depois de eu rodar `next build` com ele ligado. Resolvido parando o servidor, apagando `.next/dev` e subindo de novo. Regra: não rodar o build com o dev server no ar.

## 2026-12-08 · Seção 05, Engine performance intelligence (IMES)

Aprovado pelo Tiago. Sem gasto de crédito.

- Nova seção escura entre o Explorer e o RFQ (`#diagnostics`), em `src/components/sections/DiagnosticsCompare.tsx`.
- **Dois aparelhos lado a lado** com as fotos reais das fichas: EPM-XP plus NG e EPM-XP plus-vibro NG. Cada um com o que mede, "Add to request" e "Details".
- **Comparação explícita:** os dois medem pressão de combustão; o vibroacústico é incluído no plus-vibro e upgrade opcional (IW-1713) no plus; sensores no escopo de fornecimento; part number do fabricante.
- **Dados comuns:** quatro em destaque (0 a 300 bar, ±0,5% do fundo de escala, 0,1 °CA, mais de 20 h de bateria) e os outros oito em lista. Todos lidos do catálogo, que os transcreve da ficha.
- **Imagem de software:** a tela que aparece na ficha do plus-vibro, reproduzida como está, com legenda dizendo que é exemplo da ficha do fabricante. Nenhuma tela foi simulada.
- **Atribuição fixa:** "Manufactured by IMES GmbH. Specifications per manufacturer data sheets, June 2023. Verify the current version."
- O painel de detalhe passou para o estado compartilhado (`openDetail` em `src/lib/app-state.tsx`), então qualquer seção pode abri-lo e o foco volta ao botão de origem.

### Verificação
- `tsc` ok; `eslint` sem erros nos arquivos novos.
- Navegador embutido, 1440×900 e 375×812, EN e PT: seção renderiza, "Details" abre o painel com 12 dados técnicos e 5 part numbers, ESC devolve o foco, "Add to request" leva o item ao RFQ com fabricante e modelo, sem scroll horizontal.
- O build de produção não foi rodado de novo nesta etapa (para não derrubar o CSS do servidor local). Não verificado: Safari e aparelhos reais.

### Pontos de atenção
- A tela da ficha mostra dados de exemplo da própria IMES, incluindo um nome de estação ("MSC 123") e um modelo de motor de terceiros. Precisa entrar na autorização de uso de imagens da IMES (pendência 15) ou ser retirada.
- Falta confirmar se a MPG vende estes analisadores (pendência 15).
- Capturas em `docs/imes-v01/`.

## 2026-12-08 · Landing completa: seções 02, 04, 06, 07, 08, 10 e rodapé

Aprovado pelo Tiago. Sem gasto de crédito.

Ordem final da página: 01 Hero · 02 Built for critical operations · 03 Product explorer · 04 Precision in motion · 05 Engine performance · 06 Technical services · 07 Global capabilities · 08 Industries · 09 RFQ builder · 10 Closing · rodapé. Capítulos de história em escuro; ferramentas (03, 06, 09) em claro.

| Seção | O que tem | Fonte do conteúdo |
|---|---|---|
| 02 | Declaração da MPG, linha da JV, três portas de entrada (peças, serviços, desempenho) | Texto institucional novo, sem números. Escopo da MPG a validar |
| 04 | Faixa macro dos anéis, imagem fixa da cabeça da biela e três passos que filtram o Explorer (anéis, bronzinas, injeção) | Texto conceitual, sem tolerâncias nem medidas |
| 06 | Três grupos de serviços, programa de troca, nota de fonte e "Request a service" | MPI Introduction p.3 e flyers. Sem SLA, sem "24 horas" |
| 07 | 20+ anos, 30.000+ peças, €25M+, 40+ anos, armazéns, ISO, garantia, ponto único | MPI Introduction 25/10/2025, rotulado como números da MPI |
| 08 | Marine, Offshore oil and gas, Power generation, com espaço marcado para as imagens C-01 a C-03 | Mercados citados nos flyers |
| 10 | Foto H-03, "Keep your operation moving.", Request a quote e Talk to a specialist | Briefing |
| Rodapé | Logo, navegação, aviso de não representação em EN e PT, nota de prévia, idioma | `CLAUDE.md` |

### Decisões
| Decisão | Motivo |
|---|---|
| Fotos de detalhe são recortes da H-03 em 4K | Custo zero e continuidade visual com a hero. Rotuladas como conceituais |
| Recortes evitam a saia do pistão | É onde estão as gravações falsas criadas pelo modelo |
| Seção 04 com imagem fixa e três passos, sem animação por scroll | Curta, não prende o scroll e cada passo leva a uma família real do catálogo |
| "Available round the clock" da MPI ficou de fora | O projeto não promete SLA |
| Números da seção 07 sob o título "Backed by Marine Power International" | Não atribuir números da MPI à MPG |
| Sem mapa na seção 07 | Mapa ilustrativo fica para a fase de motion (D-06) |
| "Talk to a specialist" e "Request a service" criam uma linha livre no RFQ | Ainda não existe contato aprovado para onde enviar |
| Textos em `src/content/chapters.ts`, componentes em `sections/Chapters.tsx` | Um lugar só para revisar redação EN e PT |

### Verificação
- `tsc` ok; `eslint` sem erros nos arquivos novos; **`next build` passou** (rodado com o servidor local parado).
- Navegador embutido, 1440×900 e 375×812, EN e PT: as onze âncoras existem na ordem certa; botões da seção 04 aplicam o filtro no Explorer (9 resultados para bronzinas); "Request a service" e "Talk to a specialist" criam linhas no RFQ; sem scroll horizontal em nenhuma seção nova.
- Não verificado: Safari, aparelhos reais, leitor de tela, desempenho da página inteira (LCP, peso total), navegação completa por teclado.

### Pendente
- Imagens C-01 a C-03 (indústrias): espaços marcados na página.
- Redação da seção 02 e da linha da JV precisam de aprovação da MPG.
- A seção 04 ainda é estática. Sequência por scroll e reveals ficam para a fase de motion.
- Âncora "Contact" do header leva ao rodapé, que ainda não tem contato.
- Capturas em `docs/chapters-v01/`.

## 2026-12-08 · Imagens da seção de indústrias (C-01 a C-03)

Aprovado pelo Tiago.

- Custo simulado antes e confirmado: **390 créditos** (3 pares × 130), Nano Banana 2.1, 4:3, 2K. **Total do dia no Magnific: 1.050 créditos.**
- Seis imagens em `docs/industry-candidates/` (PNG 2400×1792). Usadas na página:
  - `c01-marine-2`: embarcação de apoio ao entardecer. Preferida à opção 1, cujo casco estava muito enferrujado para uma marca de peças e serviço.
  - `c02-offshore-1`: plataforma ao amanhecer. A opção 2 tinha uma grade em primeiro plano.
  - `c03-power-2`: sala de geradores em perspectiva, com os motores mais legíveis.
- Derivados em `new-3d-landbase/public/assets/industry/` (AVIF e WebP, 800 e 1600 px).
- A seção 08 trocou os espaços marcados pelas imagens e ganhou a legenda "Concept images. Not real vessels, installations or plants." em EN e PT.
- Conferido em 1440×900 e 375×812: as três carregam, sem scroll horizontal.

### Pontos de atenção
- Ampliando a imagem marítima aparecem plaquinhas com caracteres falsos na superestrutura (uma lê algo como "P4 81T"). No tamanho usado na página não se leem. Retocar antes de publicar.
- Nas outras duas não encontrei texto nem marca nas regiões que ampliei. Não varri as imagens inteiras em resolução total.
- O build de produção não foi rodado de novo depois desta troca.

## 2026-12-08 · Refinamento (Fase 07, primeira passada)

Aprovado pelo Tiago. Sem gasto de crédito.

### Retoques de imagem (locais, sem geração)
- `new-3d-landbase/scripts/retouch.py` remove os caracteres falsos criados pelo modelo:
  - gravações na saia do pistão, na H-03 (4K) e na H-07 (vertical): borrão direcional ao longo das linhas de usinagem, que preserva a textura escovada;
  - plaquinhas na embarcação (C-01): borrão simples em cinco pontos.
- Originais intactos. Versões retocadas salvas ao lado com sufixo `-retouched`. Todos os derivados web (hero, recortes de detalhe, Open Graph, marine) foram regerados a partir delas.
- Antes e depois em `docs/refinement-v01/`.

### Movimento
- **Entradas no scroll** em rótulos, títulos, textos de abertura e listas das seções (37 elementos), com atraso escalonado. `RevealObserver` é aprimoramento progressivo: sem JavaScript ou com movimento reduzido, tudo aparece direto.
- **Precision in motion** ligada ao scroll, sem prender a página: a faixa macro desliza e reduz, a peça fixa aproxima e gira até 6°, uma linha de progresso acompanha os três passos e o passo no centro da tela acende enquanto os outros ficam a 30%.
- **Título da hero** agora só desliza, sem fade. Ele é o elemento de LCP e precisa estar pintado desde o primeiro quadro.

### Desempenho
Três mudanças na hero:
1. O 3D só é montado quando o navegador está ocioso (`requestIdleCallback`), depois que texto, CTAs e foto já estão na tela.
2. O 3D não desenha enquanto a foto o cobre por inteiro (repouso de abertura e de fechamento).
3. Os shaders são compilados na montagem, inclusive o traço técnico da cena 05.

Medido no build de produção com `scripts/measure.mjs` (Chrome headless, rede limitada a 1,6 Mbps com 150 ms de latência e CPU 4× mais lenta):

| Métrica | Desktop 1440×900 | Celular 390×844 | Meta |
|---|---|---|---|
| LCP | 1,06 s (título) | 0,95 s (título) | abaixo de 2,5 s |
| FCP | 1,06 s | 0,95 s | |
| CLS | 0,0003 | 0 | abaixo de 0,05 |
| Bloqueio total em 14 s | 0,99 s | 0,94 s | |
| Transferido na carga | 533 kB | 538 kB | |
| JS | 371 kB | 371 kB | |
| Scroll da hero (CPU normal) | 60 fps, pior quadro 17 ms | 60 fps, pior quadro 17 ms | 60 fps |

Antes das três mudanças o scroll da hero tinha um quadro de 633 ms no desktop (compilação de shader no primeiro quadro visível) e média de 49 fps.

### Outros ajustes
- No celular, o atalho da consulta virou uma barra inteira na base da tela, em vez de cobrir o botão do canto.
- `.claude/launch.json` ganhou a configuração `mpg-prod` (porta 3141) para servir o build de produção.

### Limites do que foi medido
- É Chrome headless nesta máquina, com limitação simulada. Não substitui aparelho real nem Safari.
- O bloqueio total de quase 1 s vem da montagem do modelo 3D (CSG). Fica fora do carregamento crítico, mas ainda trava a thread por esse tempo em CPU lenta. Próximo passo: exportar a geometria pronta.
- JS de 371 kB inclui o three.js, que só carrega no ocioso. Não separei o que é inicial do que é adiado.
- As entradas no scroll e o movimento da seção 04 foram conferidos por estado no navegador embutido (classes e transformações aplicadas) e por captura. A fluidez desses dois não foi medida.
- Navegação por teclado e leitor de tela continuam sem teste.

## 2026-12-08 · Commit local

- Autorizado pelo Tiago. Repositório: `new-3d-landbase` (Git próprio, sem remote).
- Branch novo `mpg-offshore-v01`, commit `8efde78`: 65 arquivos (código, catálogo, scripts e os assets web em `public/assets/`). O `main` continua no commit da base.
- **Sem push e sem deploy.**
- Ficaram fora, por estarem sob o Git acidental da HOME: `docs/`, `content/`, `source/`, `reference/` (logo original incluído) e os originais das imagens geradas em `docs/hero-v01/` e `docs/industry-candidates/`. Esses arquivos continuam só no disco.

## 2026-12-08 · Publicação no GitHub

- Ordem do Tiago: publicar tudo na íntegra em `https://github.com/aera-company/mpg-offshore` (repositório **público**).
- Antes do envio avisei que o repositório é público e que o app traz fotos dos flyers da MPI, fotos e tela de software da IMES e o logo da MPG. A decisão foi publicar assim.
- Enviado no `main` (commits `8efde78` e `11c333f`): app completo, `docs/` com os documentos e os originais das imagens geradas, `content/catalog.seed.json` e README de apresentação.
- Varredura antes do envio: nenhuma chave, token, e-mail ou telefone nos arquivos. Caminhos fixos da máquina foram retirados dos scripts.
- **Não enviados:** os PDFs originais da MPI (`source/`), as extrações brutas, a pasta `HUMAN/` e os moodboards e logos originais de `reference/`. O logo aparece no site pelas cópias web.
- Sem deploy. O site continua com `robots: noindex`.
- Esta entrada foi escrita depois do push: a cópia de `docs/` no GitHub ainda não a contém.

## 2026-12-08 · Publicação na Vercel

- Ordem do Tiago: publicar no projeto `mpg-offshore`.
- **No ar em https://mpg-offshore.vercel.app** (projeto `tiagolima-aera-projects/mpg-offshore`, produção, deploy pela CLI).
- Aberto, sem senha. Eu tinha recomendado senha por causa das autorizações pendentes da MPI e da IMES; a ordem foi publicar.
- O site sai com `noindex, nofollow`. A imagem de Open Graph agora aponta para o domínio de produção (`metadataBase` lê `VERCEL_PROJECT_PRODUCTION_URL`).
- `.vercelignore` deixa fora do deploy `docs/`, `content/`, `scripts/` e `intelligence/`. Conferido: `/docs/CHANGELOG.md` responde 404 no site.

### Erro meu no primeiro deploy
- O primeiro build falhou. Escrevi `content` no `.vercelignore` sem a barra inicial e isso excluiu também `src/content`, onde ficam o catálogo e os textos. Corrigido para `/content` e publicado de novo. O deploy com erro nunca foi ao ar.

### Verificação no ar
- Resposta 200, título, `noindex`, imagem da hero e Open Graph conferidos por requisição.
- Chrome headless em 1440×900: a hero renderiza com foto, logo e texto.
- Navegador embutido: as onze seções presentes, 112 linhas no Explorer, nenhuma imagem quebrada, sem erros no console.
- Medição no ar (4G lento e CPU 4× simulados): LCP 1,59 s, CLS 0,0003, hero a 60 fps.
- Não verificado no ar: celular real, Safari, troca de idioma e fluxo do RFQ (conferidos só em local).

## 2026-12-09 · V03, Creative evolution & strategic repositioning

Brief V03 do Tiago. Sem gasto de crédito. Sem push e sem deploy.

### Controle de versão
- Tag `v02` no commit publicado (`83e10c5`), referência antes das mudanças estruturais.
- Trabalho no branch `v03`, só local.

### P0 · estratégia e fontes
- Novo `docs/V03_STRATEGY.md`: mapa de entidades (MPG, Gávea Group, MPS, MPI), matriz de atribuição, uso página a página do `Mpg_gavea_.pdf`, política dos cases e ferramentas disponíveis.
- MPS e MPI tratadas como empresas distintas. Números da MPI em bloco próprio e rotulado.
- `VALIDATION_PENDING.md` ganhou os itens 43 a 53.

### P1 · design system claro
- Tokens novos (ice, mineral, mist, graphite, engineering blue). Escuro só em hero, Precision in motion e fechamento.
- Geist no lugar de Inter; títulos em caixa normal. Condensado em caixa alta só na hero e no fechamento.
- Botões em caixa normal; header vira barra clara com o logo colorido depois da hero.
- `DESIGN_SYSTEM.md` com a seção V03 no topo.

### P2 a P6 · seções
| Seção | O que mudou |
|---|---|
| 02 Built for critical operations | Novo posicionamento: "Engineering expertise. Operational strength.", três territórios (peças, engenharia, logística e suporte) |
| 05 Engine performance | Passou para superfície clara, fotos IMES em placas brancas |
| 06 Integrated engineering services | Novo showcase em abas: seis pilares, ilustração técnica que se desenha, destaques, escopo técnico completo expansível, "Capability of" (MPS, Gávea ou MPG), CTA que abre a solicitação de serviço já preenchida |
| 07 Two forces. One operation. | Nova seção: listas da Gávea e da MPS convergindo em linhas para a MPG, animadas no scroll |
| 08 Engineering in action | Nova seção com base própria (`cases.ts`): 3 destaques + índice + clientes e fabricantes separados. **Só na prévia privada** |
| 09 Experience & capabilities | Reconstruída no claro: 15+ anos e linha do tempo da MPS, experiência em equipamentos, bloco MPI separado |
| 10 Industries | Composição editorial alternada, cada mercado ligado aos serviços (abre a aba certa) |
| 11 Request a solution | Duas jornadas: cotação (lista preservada) e serviço (categoria, ativo, equipamento, necessidade, localização, urgência, contato). JSON removido da interface; revisão em lista legível |
| 12 Closing | Três CTAs: Explore products, Request a service, Talk to a specialist |
| Rodapé | Claro, com logo colorido, colunas, aviso e idioma |

Preservados: hero e seu funcionamento, Precision in motion, Product Explorer (catálogo, filtros, busca, detalhe), imagens reais já associadas, lista de consulta, EN/PT, rastreabilidade.

### Arquivos
- Novos: `src/components/sections/parts.tsx`, `Precision.tsx` (separado de `Chapters.tsx` sem mudar comportamento), `Schematics.tsx`, `src/content/cases.ts`, `.env.local` (fora do Git).
- Reescritos: `src/content/chapters.ts`, `src/components/sections/Chapters.tsx`, `src/components/catalog/RfqBuilder.tsx`, `src/app/page.tsx`.
- Alterados: `globals.css`, `layout.tsx`, `CinematicHero.tsx` (só tipografia e header), `DiagnosticsCompare.tsx` (cores), `ProductExplorer.tsx` (rótulo), `.vercelignore` (`.env*`).

### Verificação
- `tsc` ok; `eslint` sem erros novos (os 2 antigos da base continuam).
- Build público (`NEXT_PUBLIC_PRIVATE_PREVIEW=0`): passou; nomes de clientes ausentes do HTML e do JavaScript.
- Medição do build público (Chrome headless, 4G lento e CPU 4×): LCP 1,07 a 1,13 s no desktop e 1,08 s no celular, CLS 0, hero a 60 fps. A primeira rodada a frio deu 2,0 s e um quadro de 350 ms; as seguintes não repetiram.
- Navegador embutido: 13 âncoras na ordem, desktop 1440×900 e celular 375×812, EN e PT, sem scroll horizontal, sem erros no console. Jornada de serviço aberta já preenchida a partir de um serviço.
- Não verificado: Safari, aparelhos reais, leitor de tela, cópia para a área de transferência nas duas jornadas, navegação por teclado nas abas além das setas.

### Limites honestos
- As ilustrações técnicas dos serviços são desenho de linha genérico. Funcionam como placa editorial, mas não substituem fotografia; a de propulsão é a mais simples.
- As imagens das indústrias continuam escuras (entardecer). O brief pede diurnas: proposta no `ASSET_PLAN.md`, grupo V03.
- A seção 08 existe só na prévia local. Na produção a página pula do 07 para o 09.

## 2026-12-09 · Publicação da V03

- Ordem do Tiago: atualizar Git e Vercel.
- Antes do envio, os nomes de clientes saíram de tudo que é versionado: `src/content/cases.ts` agora só tem a estrutura; os dados entram pela variável local `NEXT_PUBLIC_PRIVATE_CASES` (`.env.local`), gerada de `MPG/docs-private/cases.private.json`. Docs reescritos sem nomes; a captura da seção de cases foi para `docs-private/`.
- O commit local anterior da V03 (que tinha os nomes) foi substituído antes do push. Nada com nomes foi enviado.
- Conferido: build público sem nenhum nome de cliente no HTML nem no JavaScript; prévia local ainda mostra os cases.
- Enviado ao `main` de `aera-company/mpg-offshore` com a tag `v02`. A Vercel publica pelo push.

## 2026-12-09 · V04 Strategic simplification & dual experience

- Checkpoint: tag `v03` enviada ao GitHub antes da reestruturação.
- Home reduzida a cinco capítulos; catálogo, filtros, detalhe, IMES e RFQ de peças migrados para `/products`.
- `/products`: modos por fabricante e por componente com painel de contexto, divulgação progressiva, URLs diretas.
- Novos componentes: `ProductsHeader`, `ProvenExperience`, `PortfolioContact`; `RfqBuilder` aceita `only` e `embedded`; `InquiryChip` aceita `href`.
- Idioma lembrado entre rotas (sessionStorage).
- Logo oficial da Gávea Group na hero, na JV, na experiência e no rodapé.
- Logos de terceiros só locais e só na prévia privada. Detalhes em `V04_ARCHITECTURE.md`.

## 2026-12-09 · Referências no site publicado

- Decisão do Tiago: fabricantes e clientes também no site publicado.
- Novos logos enviados por ele: OSM Thome, Linhares Geração, Ventura Offshore, Transpetro, Oceânica, Eneva e Ulstein (só margem branca recortada).
- Nova flag `NEXT_PUBLIC_SHOW_REFERENCES`; aviso de prévia privada só aparece com `NEXT_PUBLIC_PRIVATE_PREVIEW=1`.

## 2026-12-09 · V04.1 Imagens

- Serviços: foto grande por pilar (cena gerada, rotulada) com o desenho técnico se montando num cartão sobre a foto; texto e escopo abaixo.
- Two forces: par de fotos Gávea × MPS antes da convergência.
- /products: imagem de referência do fabricante no painel (Wärtsilä, MAN, MaK, HiMSEN, IMES) e do turbo na família de turbocompressores, com crédito no selo.
- Logo da AXIA Energia no lugar de Eletronorte.
- Detalhes e termos em `IMAGE_SOURCES.md`.

## 2026-12-10 · V04.2 Ajustes do Tiago

- Sem selos "Illustrative", legendas, créditos de site e linhas de fonte nas páginas (rastreabilidade segue nos docs e no detalhe do produto).
- JV sem o título "Marine Power Services" no diagrama.
- Desenhos técnicos pequenos nas abas de serviço, fora das fotos.
- Seção 05: texto preso e seis fotos de produto entrando uma a uma no scroll.
- Logos em cor com zoom de 10% no hover.
- Fotos de produto em fundo branco com contorno cinza (originais com fundo preto em `MPG/source/products-black-bg`).

## 2026-12-10 · V04.3 Referência petesena.com

- Hero nova (DepthHero): título central e imagens da operação avançando em profundidade no scroll. A hero 3D anterior (CinematicHero) segue no código, fora da página.
- Header separado (SiteHeader).
- Seção 02 só com título e o texto da JV, que se acende palavra a palavra no scroll.
- Seção 03 em seis painéis de tela cheia com cor própria, empilhados no scroll (ref. seção 3 do petesena.com).
- Ícones de serviço redesenhados (ServiceIcons).
- GAVEA GROUP em todo o site (sem acento, caixa alta).
