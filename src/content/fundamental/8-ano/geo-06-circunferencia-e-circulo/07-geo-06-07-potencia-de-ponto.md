---
id: geo-06-circunferencia-e-circulo-geo-06-07
topicId: geo-06-circunferencia-e-circulo
title: Potência de ponto
difficulty: Médio
estimatedMinutes: 14
order: 7
summary: Explicar por que o produto dos segmentos de uma secante independe de sua direção.
status: ready
goals:
  - Explicar por que o produto dos segmentos de uma secante independe de sua direção
prerequisites:
tags:
  - geo-06-07
canonicalIds:
  - GEO.06.07
---
## Potência de ponto

Para uma circunferência de centro $O$ e raio $r$, chama-se **potência de $P$** o número $OP^2-r^2$. Passe por $P$ uma secante com encontros $A,B$. A perpendicular traçada de $O$ encontra a secante no meio $H$ da corda.

Tome $x=PH$ e $u=HA=HB$. Se $P$ é exterior, as distâncias são $x-u$ e $x+u$. O produto é $x^2-u^2$. Como $OP^2=x^2+OH^2$ e $r^2=u^2+OH^2$, a diferença é precisamente a potência.

### Secante e tangente

Se $PA=4$ e $AB=5$, com $A$ entre $P$ e $B$, então $PB=9$. A potência é $4\cdot9=36$. Para uma tangente de contato $T$, Pitágoras dá $PT^2=OP^2-r^2=36$. Portanto $PT=6$.

No interior, os comprimentos são $u-x$ e $u+x$. O produto positivo vale $r^2-OP^2$, o oposto da potência.

### Uma medida que independe da direção

A expressão $OP^2-r^2$ usa apenas a posição de $P$ e a circunferência escolhida. Se girarmos a secante em torno de $P$, as distâncias aos dois encontros mudarão, mas o produto deverá permanecer constante. Essa é a vantagem de introduzir a potência.

Com os dados do exemplo, trace outra secante de encontros $C,D$, com $C$ mais próximo. Se $PC=3$, devemos ter $3\cdot PD=36$, donde $PD=12$. O pedaço **interno** mede $CD=12-3=9$. Na conta do produto entram as distâncias dos dois pontos a $P$. Usar $PC\cdot CD$ daria $3\cdot9=27$, incompatível com a primeira secante.

### Duas cordas que se cruzam

Se $P$ fica no interior, cada produto de comprimentos é o oposto da mesma potência. Por isso também podemos igualá-los. Numa das cordas, os trechos medem 2 e 12. Se um trecho da outra mede 3, o restante mede $2\cdot12/3=8$. A potência de $P$ é $-24$.

:::tente
No exemplo das cordas, $P$ poderia ser o centro do círculo? Explique antes de fazer outra conta.
:::resposta
Não. Se $P$ fosse o centro, cada uma das cordas que passa por ele seria um diâmetro dividido em dois raios iguais. Os trechos 2 e 12 já contradizem essa possibilidade.
:::
