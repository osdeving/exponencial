---
id: quadratic-function-vertex
topicId: function-quadratic
title: Vértice, Máximos e Mínimos
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Otimização por quadrados e limites impostos pelo domínio.
status: ready
goals:
  - Calcular vértice
  - Interpretar máximos e mínimos
  - Resolver problemas de otimização simples
prerequisites:
tags:
canonicalIds:
  - FUN.03.04
  - FUN.03.05
  - FUN.03.06
  - FUN.03.09
---
Para $a\ne0$, completar o quadrado em $ax^2+bx+c$ dá $a(x-h)^2+k$, com $h=-b/(2a)$ e $k=c-b^2/(4a)$. O vértice é $(h,k)$.

Como $(x-h)^2\ge0$, o valor $k$ é o mínimo se $a>0$ e o máximo se $a<0$, desde que $h$ seja admitido. A simetria em torno de $x=h$ explica por que entradas igualmente distantes do vértice dão a mesma saída.

## Maior área com perímetro fixo

Um retângulo de perímetro $20$ tem lados $x$ e $10-x$, onde $0<x<10$. A área é $10x-x^2$. Completando o quadrado, obtemos $25-(x-5)^2$. O maior valor possível é $25$, atingido pelo quadrado de lado $5$.

Se a largura $x$ puder medir no máximo $3$, o vértice fica fora do domínio. Para tornar $(x-5)^2$ o menor possível, escolha a largura permitida mais próxima de $5$. A nova área máxima é $3\cdot7=21$.
