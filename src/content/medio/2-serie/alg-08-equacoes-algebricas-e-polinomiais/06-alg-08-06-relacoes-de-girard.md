---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-06
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Relações de Girard
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Leitura das somas e dos produtos das raízes nos coeficientes.
status: ready
goals:
  - Relacionar produtos de raízes aos coeficientes
  - Calcular somas de quadrados contando multiplicidades
prerequisites:
tags:
  - alg-08-06
canonicalIds:
  - ALG.08.06
---
Suponha $P(x)=a(x-r)(x-s)(x-t)$ com $a\ne0$. No produto, cada termo em $x^2$ resulta de escolher uma raiz com sinal trocado e duas parcelas $x$. A soma desses termos é $-a(r+s+t)x^2$.

Escolher duas raízes dá $a(rs+rt+st)x$ e escolher três dá $-arst$. Assim, se $P(x)=ax^3+bx^2+cx+d$, então

$$

r+s+t=-b/a,\quad rs+rt+st=c/a,\quad rst=-d/a.

$$

Esse argumento vale para qualquer grau $n$ quando se dispõe da fatoração completa. O coeficiente de $x^{n-k}$ dividido pelo líder é $(-1)^k$ vezes a soma dos produtos das raízes tomadas $k$ a $k$, contando repetições.

## Uma soma sem resolver a equação

Para $x^3-6x^2+11x-6$, a soma das raízes vale $6$ e a soma dos produtos dois a dois vale $11$. Expandindo o quadrado da soma, temos $r^2+s^2+t^2=6^2-2\cdot11=14$.

A soma das raízes distintas pode dar outro resultado. Em $(x-2)^2(x-3)$ a soma com multiplicidade é $7$, não $5$.
