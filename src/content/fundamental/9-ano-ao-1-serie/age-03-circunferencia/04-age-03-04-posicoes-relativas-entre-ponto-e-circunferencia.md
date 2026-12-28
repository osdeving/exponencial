---
id: age-03-circunferencia-age-03-04
topicId: age-03-circunferencia
title: Posições relativas entre ponto e circunferência
difficulty: Médio
estimatedMinutes: 14
order: 4
summary: Classificar um ponto pela diferença entre dois quadrados.
status: ready
goals:
  - Classificar um ponto pela diferença entre dois quadrados
prerequisites:
tags:
  - age-03-04
canonicalIds:
  - AGE.03.04
---
## Posições relativas entre ponto e circunferência

Se a distância ao centro é $d$ e o raio é $r>0$, o sinal de $d^2-r^2=(d-r)(d+r)$ é o mesmo de $d-r$, pois $d+r>0$. Isso permite evitar a raiz quadrada.

Para uma circunferência de centro $(a,b)$, calcule $S=(x-a)^2+(y-b)^2-r^2$. Um ponto interior dá $S<0$, um ponto da borda dá zero e um exterior dá $S>0$.

### Teste de colisão

Um disco de centro $(3,4)$ e raio $5$ recebe um clique em $(6,7)$. As duas diferenças valem $3$, logo $S=9+9-25=-7$. O clique caiu dentro. Se a borda também contar, o teste no programa é $S\le0$.

O valor $-7$ não mede a distância à borda. Trata-se de uma diferença de quadrados, em unidades de área.

### O caminho mais curto até a borda

Volte ao clique em $P=(6,7)$. Para arrastar o ponto até a borda pelo caminho mais curto, convém conhecer a distância que falta. O segmento que liga o centro $C$ a $P$ mede $\sqrt{18}=3\sqrt2$. Prolongue esse segmento até encontrar a circunferência em $Q$. Como $CQ=5$, o trecho que falta mede $5-3\sqrt2$, pouco menos de uma unidade.

Podemos garantir que nenhuma outra direção encurta o percurso. Para qualquer ponto $T$ da borda, a distância direta $CT$ não supera o comprimento da caminhada de $C$ a $P$ e de $P$ a $T$. Portanto, $5\le CP+PT$ e $PT\ge5-CP$. Em $Q$ atingimos exatamente esse limite.

Se $P$ fosse exterior, usaríamos $CP\le CT+TP$ e encontraríamos $TP\ge CP-5$. O melhor ponto ficaria entre $C$ e $P$. As duas situações se resumem na distância $\lvert d-r\rvert$. No próprio centro, todos os pontos da borda estão igualmente próximos.

:::tente
Uma peça circular de raio $1$ centrada no clique cabe inteira no disco de raio $5$?
:::resposta
Não. Do centro do disco ao ponto mais distante da peça há $3\sqrt2+1>5$, pois $18>16$. O teste de clique verificou apenas o centro da peça.
:::
