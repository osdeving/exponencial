---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-06
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Funções radicais básicas
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Raízes de índice par e ímpar, domínio e inversão de potências.
status: ready
goals:
  - Determinar domínio e imagem de uma função com raiz quadrada
  - Explicar por que a raiz cúbica admite entradas negativas
prerequisites:
tags:
  - fun-04-06
canonicalIds:
  - FUN.04.06
---
Tanto $3$ como $-3$ têm quadrado $9$. Para associar a $9$ uma única raiz quadrada real, convencionamos escolher a não negativa. Por isso $x\mapsto\sqrt{x}$ é a inversa do quadrado restrito a $x\ge0$.

A função cúbica, em contraste, percorre todos os reais sem repetição. Para $u>v$, a diferença $u^3-v^3=(u-v)(u^2+uv+v^2)$ é positiva, pois o segundo fator é $(u+v/2)^2+3v^2/4$ e não pode zerar nesse caso. Assim $\sqrt[3]{-8}=-2$ é a única raiz cúbica real de $-8$.

## Deslocamento da raiz quadrada

Em $g(x)=\sqrt{2x-6}+1$, exija $2x-6\ge0$, logo $x\ge3$. O menor valor é $1$, em $x=3$. Todo $y\ge1$ ocorre, pois $x=((y-1)^2+6)/2$ satisfaz $g(x)=y$.

Para encontrar a entrada de saída $5$, a raiz deve valer $4$. Então $2x-6=16$ e $x=11$.

A regra $\sqrt{u+v}=\sqrt u+\sqrt v$ já falha em $u=9,v=16$. Os resultados são $5$ e $7$.
