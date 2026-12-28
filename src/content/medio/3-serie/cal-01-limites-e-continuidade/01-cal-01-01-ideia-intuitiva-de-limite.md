---
id: cal-01-limites-e-continuidade-cal-01-01
topicId: cal-01-limites-e-continuidade
title: Ideia intuitiva de limite
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Separar o comportamento perto de um ponto do valor nesse ponto.
status: ready
goals:
  - Separar o comportamento perto de um ponto do valor nesse ponto
prerequisites:
tags:
  - cal-01-01
canonicalIds:
  - CAL.01.01
---
# Ideia intuitiva de limite

Considere $f(x)=(x^2-1)/(x-1)$. Se $x\ne1$, a fatoração $x^2-1=(x-1)(x+1)$ permite cancelar o fator e obter $x+1$. A expressão original continua indefinida em 1.

O limite $\lim_{x\to a}f(x)=L$ descreve o que acontece com as saídas ao tomar entradas do domínio arbitrariamente próximas de $a$, diferentes de $a$. Supomos que tais entradas existam.

## Exemplo resolvido

Para $x=0{,}99$ e $1{,}01$, as saídas são $1{,}99$ e $2{,}01$. Mais precisamente, para $x\ne1$, $\lvert f(x)-2\rvert=\lvert x-1\rvert$. Para garantir erro menor que qualquer tolerância positiva, basta tomar a distância a 1 menor que essa tolerância. O limite é 2.

Em $x/\lvert x\rvert$ perto de zero, os valores à esquerda são $-1$ e à direita são 1. Não existe limite bilateral, pois não há uma única saída da qual ambos se aproximem.
