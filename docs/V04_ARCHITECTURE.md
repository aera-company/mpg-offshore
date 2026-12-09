# MPG Offshore · V04 · Strategic simplification & dual experience

Data: 09/12/2026. Checkpoint anterior: tag `v03` (GitHub). V02 segue na tag `v02`.

## Duas rotas

| Rota | Função | Conteúdo |
|---|---|---|
| `/` | A home vende | 01 Hero cinematográfica · 02 Two forces, one operation · 03 Integrated services · 04 Proven experience · 05 Product portfolio & contact · rodapé |
| `/products` | O catálogo resolve | Abertura compacta (busca + modo) · acesso rápido por fabricante ou por família · painel de contexto · resultados · IMES (quando o contexto pede) · Request a solution (cotação e serviço) · rodapé |

Saíram da home: Product Explorer, Precision in motion, IMES, Critical operations, Industries, o bloco de números da MPI e o RFQ de peças. O catálogo inteiro, os filtros, o detalhe e a lista de consulta foram para `/products` sem perda de função.

## Home

- **01 Hero.** Mesma cena 3D e a mesma foto H-03. Nova linha: "Integrated engineering & operational solutions for marine, offshore and energy industries." CTAs: Explore solutions (→ serviços) e Explore products (→ `/products`). Linha da JV com o logo oficial da Gávea Group e o nome da Marine Power Services (MPS ainda sem logo fornecido).
- **02 Two forces.** Composição de convergência da V03, agora com o logo da Gávea Group sobre a coluna da Gávea.
- **03 Integrated services.** Showcase em abas (seis pilares, p.5 a 9), escopo expansível, CTA "Request a service" que preenche o formulário do capítulo 05.
- **04 Proven experience.** 15+ anos e linha do tempo da MPS; referências de clientes e projetos; parede de fabricantes; parceiros da JV.
  - Produção pública: clientes aparecem como texto explicativo (sem nomes); fabricantes em texto, separados e rotulados como referência de equipamento.
  - Prévia privada (`NEXT_PUBLIC_PRIVATE_PREVIEW=1`): três cases em destaque, parede de clientes e logos oficiais de fabricantes e clientes.
- **05 Product portfolio & contact.** "The right part. The right performance." Composição com três renders ilustrativos (rotulados), acesso direto a fabricantes e famílias em `/products`, CTA Explore products e Talk to a specialist, e jornada compacta de solicitação de serviço ("Keep your operation moving").

## /products

- **Modo A, por fabricante:** Wärtsilä, MaK, MAN, Hyundai HiMSEN, Yanmar, IMES. Escolher um fabricante abre o contexto: nome, contagem, linhas documentadas com fonte e data, modelos, famílias com contagem e fotos reais do documento de origem (quando existem).
- **Modo B, por componente:** 13 famílias com contagem e miniatura real quando existe. Escolher uma família abre o contexto com refinamento por fabricante e modelo.
- Mesma base de dados nos dois modos. Filtros, modo e item aberto ficam na URL (`?brand=man`, `?view=family&family=heads`, `?item=...`).
- Divulgação progressiva: sem seleção ou busca, a página não lista itens.
- IMES: a comparação EPM-XP plus NG × plus-vibro NG aparece quando o contexto é IMES ou a família de analisadores.
- Lista de consulta acessível em toda a navegação pelo chip flutuante; RFQ em modo demonstrativo, sem envio.
- Logos de fabricantes no catálogo: não usados (sem autorização); nomes em texto.

## Marcas e logos

- `public/assets/brand/partners/`: Gávea Group (branco e grafite, gerados do PNG oficial, só recolor do alfa, sem redesenho). Versionado e público.
- `public/assets/brand/manufacturers/` e `clients/`: logos oficiais (Wikimedia Commons ou site oficial), **fora do Git** (.gitignore) e só exibidos na prévia privada. Fontes e licenças em `MPG/docs-private/LOGO_SOURCES.md`.
- Logos de clientes não encontrados e observações: só em `docs-private/LOGO_SOURCES.md`.
- MAN Energy Solutions virou Everllence em 2025: confirmar qual marca usar.

## Ferramentas

- HUMAN: skills `human-*` disponíveis (direção de arte e motion). Não houve produção de assets nesta rodada.
- YUMA: não existe no disco.
- Magnific: disponível; nenhuma operação paga feita. Higgsfield: sem saldo útil. MAGI-2: indisponível.
- Fotografias reais de serviços, JV e fabricantes: não há material verificado. Proposta de geração ilustrativa segue em `ASSET_PLAN.md` (Grupo V03), pendente de aprovação.

## Decisão de 09/12/2026: referências publicadas

Por decisão do Tiago, a produção passou a mostrar os cases, a parede de clientes e os logos de fabricantes e clientes.

- Logos em `public/assets/brand/clients/` e `manufacturers/`, agora versionados.
- Textos dos cases: variável `NEXT_PUBLIC_PRIVATE_CASES` na Vercel (produção) e no `.env.local`; fora do código versionado.
- Liga com `NEXT_PUBLIC_SHOW_REFERENCES=1` (Vercel). `NEXT_PUBLIC_PRIVATE_PREVIEW=1` continua sendo a prévia local, com o aviso.
- Para tirar do ar: remover `NEXT_PUBLIC_SHOW_REFERENCES` na Vercel e fazer novo deploy.
- Autorização dos clientes e dos fabricantes continua pendente (itens 46, 55 e 56).
