---
id: complex-equations
topicId: complex-numbers
title: Equações e Aplicações com Complexos
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Potências, raízes complexas e redução de uma equação trinomial.
status: ready
goals:
  - Resolver exemplos simples
  - Interpretar raízes complexas
  - Conectar com polinômios
prerequisites:
tags:
canonicalIds:
  - NUM.12.06
  - NUM.12.07
  - NUM.12.08
  - NUM.12.09
  - NUM.12.10
---
Um complexo não nulo $z=a+bi$ determina a distância $r=|z|$ e um ângulo $\theta$ com o eixo real positivo. As coordenadas dão $z=r(\cos\theta+i\sin\theta)$. O argumento $\theta$ admite acréscimos de voltas inteiras. Escrevamos $C(\theta)=\cos\theta+i\sin\theta$.

Distribuindo e usando $i^2=-1$, as fórmulas da adição de arcos dão $C(u)C(v)=C(u+v)$. Repetir o produto prova a fórmula de Moivre, $(rC(\theta))^n=r^nC(n\theta)$ para $n$ inteiro positivo.

Para resolver $w^n=rC(\theta)$ com $r>0$, precisamos que o módulo de $w$ elevado a $n$ seja $r$ e que seu argumento, multiplicado por $n$, coincida com $\theta$ a menos de voltas inteiras. Daí

$$

w_k=\sqrt[n]r\,C\left(\frac{\theta+2k\pi}{n}\right),\qquad 0\le k<n,

$$

com $k$ inteiro. Os ângulos diferem por frações de volta e os demais inteiros apenas repetem essas raízes.

## As raízes cúbicas da unidade

Em $w^3=1$, tome $r=1$ e $\theta=0$. Os ângulos $0,2\pi/3,4\pi/3$ dão $1$, $-1/2+i\sqrt3/2$ e $-1/2-i\sqrt3/2$.

Uma equação trinomial como $w^4+3w^2+2=0$ se reduz por $t=w^2$ a $(t+1)(t+2)=0$. Voltando às duas equações binomiais $w^2=-1$ e $w^2=-2$, obtemos $\pm i$ e $\pm i\sqrt2$.

Para $z=0$, o ângulo não está definido. A equação $w^n=0$ tem apenas a solução zero, pois $|w|^n=0$ obriga $|w|=0$.
