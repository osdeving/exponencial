---
id: exponential-function
topicId: exponential-logarithmic
title: Função Exponencial
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Potências de base positiva, crescimento e comparação de expoentes.
status: ready
goals:
  - Ler potência com variável no expoente
  - Comparar crescimento
  - Interpretar gráficos exponenciais
prerequisites:
tags:
canonicalIds:
  - FUN.05.01
  - FUN.05.02
  - FUN.05.03
  - FUN.05.04
  - FUN.05.05
  - FUN.05.06
---
Para $x=-1,0,1,2$, as saídas de $2^x$ são $1/2,1,2,4$. Cada passo à direita multiplica por dois. Em geral, uma função exponencial $f(x)=a^x$ tem base fixa $a>0$, $a\ne1$. A variável é o expoente.

Nos racionais, $a^{p/q}=\sqrt[q]{a^p}$ para $q$ inteiro positivo. Para expoentes reais usamos a extensão contínua dessas potências por aproximações racionais. A existência dessa extensão é um resultado da análise real. As leis das potências se conservam ao passar aos limites.

Se $a>1$ e $h>0$, temos $a^h>1$. De fato, para expoentes racionais positivos isso decorre da definição de raiz. Para $h$ real, tome um racional $r$ entre $0$ e $h$ e aproxime $h$ por racionais maiores que $r$. O limite é pelo menos $a^r>1$. Assim $a^{x+h}=a^xa^h>a^x$. Se $0<a<1$, use $a^x=(1/a)^{-x}$ para concluir que a função decresce.

## O que muda quando a base é menor que um

Resolva $(1/2)^{2x-1}>1/8$. Escreva $1/8=(1/2)^3$. Como a base está entre zero e um, a maior saída vem do menor expoente. Assim $2x-1<3$, ou $x<2$. A igualdade ocorre em $x=2$.

Ambos os gráficos passam por $(0,1)$, têm domínio real e imagem $(0,+\infty)$. Para base maior que um, as potências inteiras crescem sem limite, pois $(1+t)^n\ge1+nt$ para $t>0$ e $n$ natural. Seus inversos tendem a zero. Pela continuidade, todo valor positivo é atingido entre duas potências. Para base menor que um, trocam-se os sentidos.

A base $1$ produziria uma constante. A base $-2$ impediria, por exemplo, calcular o valor real na entrada $1/2$.
