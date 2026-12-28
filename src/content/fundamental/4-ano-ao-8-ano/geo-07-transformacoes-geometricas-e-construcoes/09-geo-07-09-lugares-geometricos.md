---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-09
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Lugares geométricos
difficulty: Médio
estimatedMinutes: 16
order: 9
summary: Caracterizar um conjunto de pontos por uma condição de distância.
status: ready
goals:
  - Caracterizar um conjunto de pontos por uma condição de distância
prerequisites:
tags:
  - geo-07-09
  - intermediario
  - avancado
canonicalIds:
  - GEO.07.09
---
## Lugares geométricos

Chama-se **lugar geométrico** o conjunto de todos os pontos que satisfazem uma condição. Uma construção completa exige duas verificações. Todo ponto obtido deve servir e todo ponto que serve precisa aparecer na construção.

Considere os pontos do plano à distância $3$ de uma reta $r$. Por cada ponto de $r$, trace uma perpendicular e marque $3$ unidades de cada lado. As marcas formam duas paralelas. Cada marca está à distância pedida. Reciprocamente, todo ponto procurado aparece ao fazer a construção no pé da sua perpendicular.

### Duas antenas

Em uma malha, coloque $A=(-2,0)$ e $B=(2,0)$. Os pontos da reta $x=0$ equidistam das antenas pela reflexão na reta. Fora dela, uma das diferenças horizontais em módulo é maior e a diferença vertical é a mesma. Assim nenhuma outra posição serve.

A palavra “até” altera o problema. No plano, os pontos a exatamente $3$ de um ponto fixo formam uma circunferência. A distância de até $3$ inclui também seu interior.

### Duas condições ao mesmo tempo

Mantenha as antenas do exemplo e exija ainda que o posto receptor fique a 5 unidades de cada uma. Quem estiver à mesma distância de ambas precisa estar sobre a reta $x=0$. Isso resolve a primeira parte do problema e reduz a procura aos pontos $P=(0,y)$.

A distância horizontal até a antena $A$ é 2. Pelo teorema de Pitágoras, a condição de distância até $A$ dá $2^2+y^2=5^2$. Subtraindo 4 dos dois membros, vem $y^2=21$. Há dois postos possíveis, um com altura $\sqrt{21}$ e outro com altura $-\sqrt{21}$. Em ambos, a distância quadrada até $B$ também vale $4+21=25$.

Geometricamente, acabamos de cruzar a mediatriz de $AB$ com a circunferência de centro $A$ e raio 5. Cada condição forneceu um conjunto de pontos. Exigir ambas equivale a tomar a interseção.

### Se o alcance diminuir

Troque o raio 5 por 2. A conta dá $y^2=0$ e há só um ponto, a origem. Com raio 1 obteríamos $y^2=-3$, impossível nos reais. O desenho explica o resultado. Mesmo o ponto da mediatriz mais próximo da antena já está a 2 unidades dela.

:::tente
Agora as antenas alcançam pontos a uma distância de até $5$. Que parte da mediatriz recebe o sinal das duas?
:::resposta
Para $(0,y)$, exigimos $4+y^2\le25$. Todos os pontos do segmento entre $(0,-\sqrt{21})$ e $(0,\sqrt{21})$, incluindo as extremidades, atendem.
:::
