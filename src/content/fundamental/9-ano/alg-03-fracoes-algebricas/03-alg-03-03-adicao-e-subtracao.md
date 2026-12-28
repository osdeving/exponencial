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

## Do denominador numérico ao literal

Em $1/6+1/4$ podemos usar 24 como denominador. O valor 12 também serve e pede multiplicadores menores. De fato, $6=2\cdot3$ e $4=2^2$. Um múltiplo dos dois precisa de pelo menos duas cópias do fator 2 e uma do fator 3. Basta tomar $2^2\cdot3$.

A mesma economia funciona em

$$
\frac{2}{x(x+1)}+\frac{3}{x^2}.
$$

Admitimos $x\ne0$ e $x\ne-1$. Tomando $x^2(x+1)$, dispomos de todas as cópias exigidas por cada denominador. O primeiro precisa ser multiplicado por $x$ e o segundo por $x+1$. Repetindo esses fatores em cima, chegamos a

$$
\frac{2x+3(x+1)}{x^2(x+1)}
=\frac{5x+3}{x^2(x+1)}.
$$

Em $x=2$, a soma original é $2/6+3/4=13/12$. A fração obtida dá $(10+3)/(4\cdot3)=13/12$. O denominador escolhido permaneceu intacto depois da soma, pois já havíamos expresso as duas parcelas na mesma unidade.

## Cancelar depois da soma

Em $1/(x-1)+1/(1-x)$, os denominadores são opostos. Escreva $1-x=-(x-1)$. O segundo termo equivale a $-1/(x-1)$ e a soma vale zero sempre que $x\ne1$. A expressão constante $0$, sozinha, não registra que na entrada $1$ ambas as parcelas ficam sem valor. Por isso a restrição continua a acompanhar o resultado mesmo quando já não há frações.

A mesma conta funciona para quaisquer duas parcelas $P/Q$ e $P/(-Q)$, desde que $Q\ne0$.

:::tente
Ao calcular $\frac{2}{x(x+1)}-\frac{3}{x^2}$ com denominador $x^2(x+1)$, que numerador restaria?
:::resposta
Teríamos $2x-3(x+1)=2x-3x-3=-x-3$. O sinal afeta os dois termos do produto. Em $x=2$, a resposta seria $-5/12$.
:::
