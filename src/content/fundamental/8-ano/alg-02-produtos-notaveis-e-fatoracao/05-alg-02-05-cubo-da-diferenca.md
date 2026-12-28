---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-05
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Cubo da diferença
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Sinais na expansão do cubo de uma diferença.
status: ready
goals:
  - Prever o sinal de cada termo a partir da paridade
  - Distinguir a ordem das parcelas num cubo de diferença
prerequisites:
tags:
  - alg-02-05
  - opcional
canonicalIds:
  - ALG.02.05
---
Substitua $b$ por $-b$ no cubo da soma. As potências ímpares de $-b$ mudam de sinal em relação às de $b$. A potência de expoente dois fica igual. Daí

$$

(a-b)^3=a^3-3a^2b+3ab^2-b^3.

$$

## O cubo de um número próximo de dez

Para $9^3$, tome $a=10$ e $b=1$. De $1000$ retire $300$, acrescente $30$ e retire $1$. Obtemos $729$. É fácil conferir multiplicando $81$ por $9$.

Diferentemente do quadrado, o cubo distingue a ordem. Como $b-a=-(a-b)$, segue que $(b-a)^3=-(a-b)^3$. Por exemplo, $(2-5)^3=-27$.
