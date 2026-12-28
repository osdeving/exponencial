---
id: alg-03-fracoes-algebricas-alg-03-01
topicId: alg-03-fracoes-algebricas
title: Domínio e restrições
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Restrições que os denominadores impõem aos valores das variáveis.
status: ready
goals:
  - Determinar onde o denominador se anula
  - Explicar por que uma simplificação pode alterar o domínio aparente
prerequisites:
tags:
  - alg-03-01
canonicalIds:
  - ALG.03.01
---
A fração $A/B$ procura o único número $q$ tal que $Bq=A$. Quando $B=0$ e $A\ne0$, nenhum número serve. Se também $A=0$, todos servem. Em ambos os casos falta um quociente único.

Para polinômios reais $P,Q$, o domínio real de $P(x)/Q(x)$ consiste nos valores em que $Q(x)\ne0$.

## Domínio antes da simplificação

Em $\frac{x-3}{x^2-9}$, fatoramos o denominador em $(x-3)(x+3)$. Ele se anula para $x=3$ ou $x=-3$. Nos demais pontos a fração vale $1/(x+3)$. Em $x=3$, esta última fórmula daria $1/6$, mas a expressão original continha $0/0$.

Um zero do numerador sozinho é permitido. Por exemplo, em $(x-1)/(x+1)$, o valor $x=1$ dá $0/2=0$.
