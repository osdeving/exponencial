---
id: age-04-conicas-age-04-04
topicId: age-04-conicas
title: Elementos das cônicas
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Localizar centros, vértices e focos sem confundir os semieixos.
status: ready
goals:
  - Localizar centros, vértices e focos sem confundir os semieixos
prerequisites:
tags:
  - age-04-04
canonicalIds:
  - AGE.04.04
---
## Elementos das cônicas

Na elipse de centro $(h,k)$, os denominadores dos quadrados de $x-h$ e $y-k$ valem os quadrados dos semieixos correspondentes. O maior indica a direção dos focos. Chamando o semieixo maior de $a$ e o menor de $b$, temos $c^2=a^2-b^2$.

Na hipérbole com segundo membro $1$, é o termo positivo que indica o eixo dos vértices. Seu denominador é $a^2$. O outro é $b^2$, e $c^2=a^2+b^2$. Em ambos os casos, a distância do centro a cada foco é $c$.

### Eixo vertical

Na elipse $(x-1)^2/9+(y+2)^2/25=1$, o centro é $(1,-2)$. O semieixo maior mede $5$ e é vertical. Os vértices principais são $(1,3)$ e $(1,-7)$. Como $c=\sqrt{25-9}=4$, os focos são $(1,2)$ e $(1,-6)$.

A parábola tem um eixo de reflexão, mas não tem centro de simetria. Uma meia-volta em torno do vértice mudaria o sentido de abertura.

### Dois desenhos com os mesmos denominadores

Troque a soma da elipse acima por uma diferença e escreva $(x-1)^2/9-(y+2)^2/25=1$. O centro continua em $(1,-2)$. Para decidir onde ficam os vértices, experimente cortar a nova curva pelas duas retas que passam pelo centro paralelamente aos eixos.

Na vertical $x=1$, sobra $-(y+2)^2/25=1$, impossível para $y$ real. Na horizontal $y=-2$, obtemos $(x-1)^2=9$. Os dois encontros são $(-2,-2)$ e $(4,-2)$. São os vértices, pois fora dessa horizontal o primeiro termo precisa superar $1$ e cada ramo se afasta ainda mais da vertical central.

O eixo que contém os focos agora é horizontal, apesar de o maior denominador estar sob o termo em $y$. Temos $a=3$, $b=5$ e $c=\sqrt{34}$. Os focos são $(1-\sqrt{34},-2)$ e $(1+\sqrt{34},-2)$.

A razão $e=c/a$, chamada excentricidade, ajuda a verificar as contas. Na elipse com focos distintos, $c^2=a^2-b^2$ dá $0<e<1$. Na hipérbole, a soma dos quadrados implica $e>1$.

:::tente
Onde estão os vértices de $(y+2)^2/25-(x-1)^2/9=1$?
:::resposta
Agora o termo positivo é o de $y$. Na vertical $x=1$, resulta $y+2=\pm5$, dando $(1,3)$ e $(1,-7)$. Coincidem com os vértices principais da elipse inicial.
:::
