---
id: cal-03-integrais-cal-03-02
topicId: cal-03-integrais
title: Integral indefinida como antiderivada
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Conferir uma primitiva por derivação.
status: ready
goals:
  - Conferir uma primitiva por derivação
prerequisites:
tags:
  - cal-03-02
canonicalIds:
  - CAL.03.02
---
# Integral indefinida como antiderivada

Uma primitiva de $f$ em um intervalo é uma função $F$ com $F'=f$. A integral indefinida $\int f(x)\,dx$ representa a família de primitivas. Se $F$ serve, $F+C$ também serve, pois a derivada da constante é zero.

Se duas primitivas têm a mesma derivada, a diferença tem derivada zero. Pelo teorema do valor médio, sua taxa média entre quaisquer dois pontos do intervalo é zero. Logo a diferença é constante.

## Exemplo resolvido

Para $f(x)=2x+3$, tente $F(x)=x^2+3x$. Derivando, obtemos $2x+3$. Se também exigirmos $F(1)=9$, precisamos de $1+3+C=9$, ou seja, $C=5$.

Em um domínio separado em intervalos, pode haver uma constante em cada parte. A comparação pelo valor médio precisa do intervalo inteiro entre os dois pontos.
