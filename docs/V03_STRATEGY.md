# MPG Offshore · V03, inteligência estratégica e fontes

Data: 09/12/2026. Base: brief "V03 Creative Evolution & Strategic Repositioning" e o novo arquivo `Mpg_gavea_.pdf`.
A V02 (publicada) está marcada no Git com a tag `v02`. A V03 está no branch `v03`, só local.

## 1. Quem é quem

| Entidade | O que é, segundo as fontes | Fonte | Como aparece no site |
|---|---|---|---|
| **MPG Offshore** | Joint venture entre Gávea Group e Marine Power Services, "para soluções técnicas e operacionais integradas" | Gávea p.1 e p.4 | Marca protagonista |
| **Gávea Group** | Logística, terminais, shorebase, armazenagem, suporte offshore, movimentação e integração operacional | Gávea p.4 | Seção 07 e serviço 05 |
| **Marine Power Services (MPS)** | Engenharia de manutenção, propulsão, motores, turbochargers, automação e equipes técnicas. "Há mais de 15 anos" nos mercados naval, offshore e de energia | Gávea p.2 e p.4 | Seções 07 e 09, serviços 01 a 04 |
| **Marine Power International (MPI)** | Empresa de Sharjah (EAU) dona do catálogo técnico, dos flyers e dos números 20+ anos, 30.000+ peças, €25M+, ISO | MPI Introduction (25/10/2025) e flyers | Product Explorer, IMES, bloco separado na seção 09 |

**MPS e MPI não são tratadas como a mesma empresa.** Nada nas fontes liga uma à outra. O logo da MPG diz "JV · Gávea | Marine Power", que pode se referir a qualquer uma. Esta é a pendência de maior peso da V03 (ver `VALIDATION_PENDING.md`, item 43).

## 2. Matriz de atribuição

| Dado | Pertence a | Onde está no site | Regra |
|---|---|---|---|
| 15+ anos, linha do tempo 2010 a 2019 | MPS | Seção 09, bloco MPS | Nunca somado aos 20+ da MPI |
| 20+ anos, 30.000+ peças, €25M+, 40+ anos da liderança | MPI | Seção 09, bloco MPI, rotulado "números da MPI, outubro de 2025" | Nunca atribuído à MPG nem à MPS |
| ISO 9001, 14001, 45001 | MPI (declarado) | Bloco MPI | Não transferido |
| Armazéns nos EAU e na Holanda | MPI | Bloco MPI | Sem mapa, sem sugerir que são da MPG |
| Serviços 01 a 04 | MPS | Seção 06, "Capability of Marine Power Services" | Escopo comercial da MPG a confirmar |
| Serviço 05 | Gávea Group | Seção 06 | idem |
| Serviço 06 | MPG Offshore (conjunto) | Seção 06 | Texto da barra azul da p.4 |
| Cases | A confirmar | Seção 08, só prévia privada | Ver seção 4 |
| Catálogo de peças | MPI | Seção 03 | Aviso de não representação mantido |

## 3. O que foi usado da apresentação da Gávea

O PDF tem 10 páginas, todas rasterizadas (sem texto selecionável). Li página por página.

| Página | Conteúdo | Uso na V03 |
|---|---|---|
| 1 | Capa: "Gavea + MPS, JV para soluções técnicas e operacionais integradas" | Posicionamento, seção 02 |
| 2 | MPS, 15+ anos, linha do tempo, painel "Equipamentos" | Seção 09 |
| 3 | Select cases e painel "Clientes" | Seção 08 (base `src/content/cases.ts`) |
| 4 | Joint venture | Seção 07 |
| 5 | Serviços integrados, seis pilares | Seção 06 (títulos e resumos) |
| 6 a 9 | Propulsão, motores, turbochargers, automação (listas completas) | Seção 06 (escopo técnico) |
| 10 | Encerramento MPG + Gávea Group | Nada |

**Não usado:** a estética (por instrução), as imagens e os logos. As imagens da apresentação são composições fortemente processadas, várias com aparência de geração por IA (pôr do sol dramático, brilhos, a engrenagem 3D da p.9). Não há como saber quais fotos dos mosaicos das p.6 a 9 são registros reais da MPS. Não foram usadas nem como referência visual nem como registro.

Detalhes que exigiram cuidado:
- O painel "Clientes" da p.3 mistura clientes com fabricantes (MaK, MAN, Wärtsilä, ABB, Kawasaki, Bergen, Schottel). No site estão separados, e fabricantes aparecem como referência de equipamento, nunca como clientes.
- A p.2 chama o painel de logos de "Equipamentos". No site virou "Experiência em equipamentos", só com nomes legíveis e em texto, sem logos.
- Logos ilegíveis nos painéis não foram nomeados.
- "First cases" (2017) foi mantido com a nomenclatura da apresentação.
- Logística & Shorebase e Gestão Operacional só têm o resumo da p.5. Não há página de detalhe, então o escopo é curto.

## 4. Política dos cases

- Estrutura em `src/content/cases.ts`; dados (cliente, setor, escopo literal, equipamento citado, fonte p.3, executor "a confirmar", autorização "pendente") só na variável local `NEXT_PUBLIC_PRIVATE_CASES`.
- Três destaques e um índice com os demais. A lista nominal fica fora do repositório, em `MPG/docs-private/` (local).
- **Só aparece com `NEXT_PUBLIC_PRIVATE_PREVIEW=1`** (`.env.local`, fora do Git e do deploy). Conferido: no build público os nomes não estão nem no HTML nem no JavaScript.
- Sem imagens. Nenhuma imagem gerada é usada como registro. Fotos originais solicitadas.
- Os nomes de clientes não estão no repositório público nem no build de produção. Conferido antes do push de 09/12.

## 5. Direção V03 em uma página

- **Light-first.** Escuro só nos três momentos de cinema: hero (01), Precision in motion (04) e fechamento (12). O resto em ice, branco e mineral.
- **Tipografia.** Geist em caixa normal para títulos e texto, tracking negativo. Barlow Condensed em caixa alta ficou só na hero e no fechamento. Mono pequeno só em rótulos de capítulo e etiquetas técnicas.
- **Azul de engenharia** (#175BC4) como acento funcional: botão principal, número do capítulo, linhas da MPS, pontos de destaque.
- **Composição** inspirada em Aurora (planos claros, produto isolado, números grandes com legenda curta, abas limpas) e em Apex (desenho técnico com etiquetas de chamada integradas à imagem, mapa de relações em linha).
- **Sem** cards com ícone, vidro, brilho, gradiente artificial ou bordas luminosas.

## 6. Ferramentas e inteligências (verificado em 09/12)

| Recurso | Situação | Uso na V03 |
|---|---|---|
| Magnific | Plano Plus, 12.505 créditos | Nenhuma geração. Pronto para a próxima etapa |
| Seedream | Disponível no Magnific (Seedream 5.5, 4.5, 5 Pro) | Proposto para os assets claros (ver `ASSET_PLAN.md`) |
| MAGI-2 | Não aparece no catálogo de vídeo do Magnific | Não disponível |
| Higgsfield | Plano free, 0,5 crédito | Inviável sem recarga |
| YUMA | Não existe em nenhum lugar do disco | Não usada. Enviar a pasta ou desconsiderar |
| HUMAN | Disponível em `MPG/HUMAN` | Método de prompt e portão "frame aprovado antes de vídeo" seguem valendo para os assets |
| new-3d-landbase | É a base do app | Hero 3D, scroll e reveals preservados |
