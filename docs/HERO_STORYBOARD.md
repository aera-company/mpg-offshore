# MPG Offshore · Hero storyboard

Fase 03, Hero V01. O storyboard abaixo não é desenho: está implementado e navegável.

```bash
npm --prefix new-3d-landbase run dev -- -p 3140
```

Abrir http://localhost:3140. Capturas em `docs/hero-v01/`.

> **Atualização de 08/12 (noite):** a imagem-chave H-03, variação A, já está integrada. A hero abre e fecha na foto fotorreal e usa o 3D em tempo real só durante o scroll. Capturas novas: `desktop-01-02-hero-h03.jpg` e `mobile-01-02-hero-h03.jpg`. Detalhes no `CHANGELOG.md`.

## Estratégia escolhida
| Opção | Impacto | Performance | Produção | Veredito |
|---|---|---|---|---|
| Loop de vídeo | Alto | Boa | Depende de geração paga | Não interage. Fica como fallback |
| Frame-sequence por scroll | Muito alto (fotorreal) | Boa com 100 a 170 frames WebP | Depende de geração paga e de consistência entre planos | **Destino recomendado para o filme final** |
| 3D em tempo real | Alto, com controle total | Boa (uma peça, sem sombras, DPR limitado) | Custo zero, já feito | **Usado na V01 como previz e como plano B de produção** |
| Híbrido | Muito alto | Boa | Média | **Caminho proposto** |

**Proposta:** híbrido em duas etapas.
1. **Agora (V01):** conjunto procedural em Three.js. Define enquadramento, luz, ritmo e texto sem gastar crédito. É também o gerador dos frames de referência: cada cena pode ser exportada como still e usada como frame inicial e final no Kling, o que resolve o maior risco de vídeo gerado, que é a peça mudar de forma entre planos.
2. **Depois da aprovação:** produzir os planos fotorreais e decidir, cena a cena, o que vira frame-sequence (cenas 01, 02, 03, 05, 06) e o que permanece em tempo real (cena 04, o exploded view, onde os labels precisam grudar nas peças). O motor de frame-sequence da base já existe em `src/components/sections/Hero.tsx`.

Isso respeita a regra da base ("a sensação 3D é frame-sequence") como destino e usa WebGL onde ele entrega algo que vídeo não entrega.

## O protagonista
Conjunto pistão, anéis, pino, biela, bucha, bronzinas, capa e parafusos. Sete partes nomeadas, todas com família correspondente nos flyers (Pistons & liners, Piston rings, Connecting rods, Bearings & bushes, Critical fasteners).

É um objeto conceitual, modelado por código, sem medidas de nenhum motor. O palco mostra o aviso "Concept visual. Not a specific part." durante toda a sequência.

Por que este e não cabeçote ou turbo: é a silhueta mais reconhecível, aparece em todos os flyers, permite exploded view legível e tem a bucha de bronze, que dá o ponto quente da composição sem precisar inventar luz.

## Sequência
Duas cenas por tempo (a abertura acontece sozinha) e quatro por scroll. Percurso total de 380 vh no desktop e 330 vh no mobile, cerca de uma tela por cena.

| # | Cena | Gatilho | Câmera e objeto | Texto em HTML | Captura |
|---|---|---|---|---|---|
| 01 | The surface | Carregamento, 0 a 1,1 s | Macro nas canaletas dos anéis. Marcas de torneamento sob luz rasante | Título já visível desde o primeiro quadro | (transição) |
| 02 | The reveal | 1,1 a 3,2 s | Recuo em curva exponencial até o conjunto inteiro, inclinado 23°, à direita | "Engineered to perform." + apoio + dois CTAs | `desktop-01-02-hero.jpg`, `mobile-01-02-hero.jpg` |
| 03 | The engineering | Scroll 0 a 31% | Giro de uma volta, câmera avança, a luz do estúdio varre a peça | "Every surface has a job." | `desktop-03-engineering.jpg` |
| 04 | The precision | 31 a 62% | Conjunto centraliza e se separa em 7 grupos. Labels ancorados em cada peça | "One assembly. Every part accounted for." | `desktop-04-precision.jpg`, `mobile-04-precision.jpg` |
| 05 | The application | 62 a 86% | Remonta, fica na vertical e passa a ser um cilindro entre sete, em traço técnico azul, com linha de centro do virabrequim | "Built for the engines behind critical operations." | `desktop-05-application.jpg` |
| 06 | The power | 86 a 100% | Traço some, câmera volta ao ângulo e à luz da abertura | "Engineered to perform." + CTA | `desktop-06-power.jpg` |

Depois da cena 06 a página passa para o claro (Product Explorer). O corte escuro para claro é a transição.

## Luz (estúdio procedural, sem HDRI externo)
| Fonte | Cor | Posição | Função |
|---|---|---|---|
| Key | Branco frio | Esquerda alta, faixa estreita e longa | Brilho contínuo na face da biela e nos anéis |
| Tira de topo | Branco | Acima | Desenha arestas e chanfros |
| Contraluz | Âmbar #FF8A3A | Direita atrás | Borda quente, riqueza cinematográfica |
| Preenchimento | Azul da marca | Abaixo, fraco | Tira o preto absoluto das sombras |
| Frontal | Cinza azulado, fraco | Frente | Leitura das faces |

O estúdio gira até 0,9 rad com o scroll e volta à posição inicial no fim, fechando o ciclo.

## Versão mobile
- Objeto centralizado na metade superior, texto na inferior.
- No exploded view o conjunto desloca para a esquerda e os labels encurtam.
- DPR limitado a 1,75. Sem scroll horizontal (conferido em 375 px).

## Fallbacks
| Situação | Comportamento atual | Falta |
|---|---|---|
| Sem WebGL | Fundo de palco, título e CTAs intactos | Poster estático exportado da cena 02 |
| `prefers-reduced-motion` | Sem abertura, sem respiro, sem scroll suave. O quadro só muda com o scroll | Nada |
| Rede lenta | Texto e CTAs chegam antes do 3D (import dinâmico) | Poster como imagem de LCP |
| Aba em segundo plano | Renderização pausa | Nada |

## Limitações conhecidas da V01
1. O modelo é procedural. Lê como peça usinada, mas não tem o microdetalhe de um render fotorreal (sem sombra de contato, sem profundidade de campo).
2. No mobile, a linha de apoio acima do título cruza a cabeça da biela na cena 02.
3. A face da biela estoura um pouco no branco no quadro de abertura. Ajuste fino de luz na Fase 07.
4. A cena 05 usa traço técnico no lugar da sala de máquinas. A transição para imagem real de aplicação depende de asset aprovado (H-08).
5. Poster estático ainda não exportado.
6. Não medido em Safari e iOS reais. Testado no navegador embutido (Chromium) em 1440×900 e 375×812.

## O que muda quando os assets entrarem
| Cena | V01 | Final proposta |
|---|---|---|
| 01 | Câmera próxima do modelo | Macro fotorreal com profundidade de campo (H-01) |
| 02, 03, 06 | Tempo real | Frame-sequence de plano contínuo (H-02, H-03, H-06) |
| 04 | Tempo real | Tempo real com material refinado, ou sequência com labels por posição fixa |
| 05 | Traço técnico | Dissolvência do traço para sala de máquinas cinematográfica (H-08) |
