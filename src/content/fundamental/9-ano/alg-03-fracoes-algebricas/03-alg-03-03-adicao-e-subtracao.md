---
id: alg-03-fracoes-algebricas-alg-03-03
topicId: alg-03-fracoes-algebricas
title: Adição e subtração
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Escolha de um denominador comum e distribuição do sinal de subtração.
status: ready
goals:
  - Construir um denominador comum por fatoração
  - Distribuir o sinal de subtração sobre todo o numerador
prerequisites:
tags:
  - alg-03-03
canonicalIds:
  - ALG.03.03
---
Para $B,D\ne0$, multiplicar por $D/D$ ou $B/B$ preserva o valor. Disso resulta $\frac AB-\frac CD=\frac{AD-BC}{BD}$. A soma segue da mesma conta com sinal positivo. Qualquer múltiplo comum não nulo dos denominadores serve.

## Aproveitando um fator repetido

Subtraia $\frac{x}{x^2-1}$ de $\frac1{x-1}$. Excluímos $1$ e $-1$. Como $x^2-1=(x-1)(x+1)$, só a primeira fração da diferença precisa mudar.

$$

\frac1{x-1}-\frac{x}{x^2-1}=\frac{(x+1)-x}{x^2-1}=\frac1{x^2-1}.

$$

O sinal antes da segunda fração atinge todo o seu numerador. Em $(x+3)-(x-1)$, por exemplo, o termo constante é $3+1$, não $3-1$.
