---
id: affine-concept
topicId: function-affine
title: Coeficientes da função afim
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Taxa de variação, valor inicial e distinção entre função afim e linear.
status: ready
goals:
  - Reconhecer forma afim
  - Ler coeficientes
  - Relacionar regra e gráfico
prerequisites:
tags:
canonicalIds:
  - FUN.02.01
  - FUN.02.02
  - FUN.02.06
---
Uma corrida custa $5$ unidades na partida e mais $2$ por quilômetro. Para $x$ quilômetros, o custo é $2x+5$. O valor fixo permanece o mesmo, qualquer que seja a distância.

Uma função afim tem a forma $f(x)=ax+b$, com $a,b$ constantes reais. O coeficiente linear $b$ é $f(0)$. O coeficiente angular $a$ mede a variação por unidade de entrada, pois, para $u\ne v$,

$$

\frac{f(v)-f(u)}{v-u}=\frac{a(v-u)}{v-u}=a.

$$

## Como recuperar a regra

Sabendo que uma função afim satisfaz $f(2)=11$ e $f(5)=23$, determine $a=(23-11)/(5-2)=4$. Substituir o primeiro par dá $11=8+b$, daí $b=3$. A regra é $f(x)=4x+3$.

Chamamos de linear a função com $b=0$. Nela, dobrar a entrada dobra a saída. Na corrida, $f(2)=9$ e $f(4)=13$ porque a partida se paga uma só vez. Admitimos aqui também funções afins constantes, com $a=0$.
