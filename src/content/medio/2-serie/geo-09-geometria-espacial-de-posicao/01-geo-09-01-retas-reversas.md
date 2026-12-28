---
id: geo-09-geometria-espacial-de-posicao-geo-09-01
topicId: geo-09-geometria-espacial-de-posicao
title: Retas reversas
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Distinguir retas reversas de paralelas no espaço.
status: ready
goals:
  - Distinguir retas reversas de paralelas no espaço
prerequisites:
tags:
  - geo-09-01
canonicalIds:
  - GEO.09.01
---
## Retas reversas

No espaço, duas retas são **reversas** quando nenhum plano contém ambas. Se fossem paralelas estariam num mesmo plano. Se tivessem um encontro, também definiriam um plano. Assim basta verificar que têm direções diferentes e não se encontram.

Considere uma aresta horizontal no piso de um cubo e uma aresta do teto orientada da frente para o fundo. Elas passam por alturas distintas e suas direções não são paralelas.

### Teste por coordenadas

Tome $r=(t,0,0)$ e $s=(1,u,2)$, com $t,u$ reais. A primeira linha varia em $x$ e a outra em $y$. Para um encontro seria preciso $t=1$, $u=0$ e $0=2$. A última igualdade é impossível. As retas são reversas.

Vistas de cima, essas linhas parecem se cruzar no ponto $(1,0)$. A projeção descartou justamente a altura que as separa.
