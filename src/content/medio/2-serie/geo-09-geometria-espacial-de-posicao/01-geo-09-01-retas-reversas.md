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

### A distância entre os dois trilhos

Para ligar os trilhos do exemplo com uma haste, podemos escolher livremente um ponto em cada um. A vista superior sugere ligar os dois pontos que aparecem sobrepostos. É preciso verificar se essa escolha de fato produz a menor haste.

Tome $P=(t,0,0)$ sobre o primeiro trilho e $Q=(1,u,2)$ sobre o segundo. No piso, a diferença horizontal tem componentes $1-t$ e $u$, logo seu comprimento ao quadrado é $(1-t)^2+u^2$. O desnível entre os trilhos é sempre $2$. Aplicando Pitágoras mais uma vez, obtemos

$PQ^2=(1-t)^2+u^2+4$.

Os dois primeiros termos nunca são negativos e podem se anular juntos. Basta escolher $t=1$ e $u=0$. A menor haste vai, portanto, de $(1,0,0)$ a $(1,0,2)$ e mede $2$. Por ser vertical, ela é perpendicular a ambos os trilhos.

O raciocínio depende do fato de que tratamos os trilhos como retas inteiras. Se um deles for um trecho finito, o par de pontos calculado pode ficar fora do material disponível.

:::tente
Se o primeiro trilho ocupa somente $3\le t\le7$, quanto mede agora a haste mais curta?
:::resposta
Ainda podemos fazer $u=0$. O menor valor de $(1-t)^2$ no trecho é $4$, em $t=3$. O comprimento mínimo é $\sqrt{4+4}=2\sqrt2$.
:::
