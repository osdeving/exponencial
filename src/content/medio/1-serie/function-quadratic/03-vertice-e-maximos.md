---
id: quadratic-function-vertex
topicId: function-quadratic
title: Vértice, Máximos e Mínimos
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Otimização por quadrados e limites impostos pelo domínio.
status: ready
goals:
  - Calcular vértice
  - Interpretar máximos e mínimos
  - Resolver problemas de otimização simples
prerequisites:
tags:
canonicalIds:
  - FUN.03.04
  - FUN.03.05
  - FUN.03.06
  - FUN.03.09
---
Para $a\ne0$, completar o quadrado em $ax^2+bx+c$ dá $a(x-h)^2+k$, com $h=-b/(2a)$ e $k=c-b^2/(4a)$. O vértice é $(h,k)$.

Como $(x-h)^2\ge0$, o valor $k$ é o mínimo se $a>0$ e o máximo se $a<0$, desde que $h$ seja admitido. A simetria em torno de $x=h$ explica por que entradas igualmente distantes do vértice dão a mesma saída.

## Maior área com perímetro fixo

Um retângulo de perímetro $20$ tem lados $x$ e $10-x$, onde $0<x<10$. A área é $10x-x^2$. Completando o quadrado, obtemos $25-(x-5)^2$. O maior valor possível é $25$, atingido pelo quadrado de lado $5$.

Se a largura $x$ puder medir no máximo $3$, o vértice fica fora do domínio. Para tornar $(x-5)^2$ o menor possível, escolha a largura permitida mais próxima de $5$. A nova área máxima é $3\cdot7=21$.

## O que acontece se só pudermos escolher inteiros?

Divida $17$ objetos em dois grupos não vazios. Cada objeto do primeiro deve formar um par com cada objeto do segundo. Qual divisão produz mais pares?

Com $x$ objetos de um lado, restam $17-x$ do outro. Cada uma das $x$ escolhas iniciais admite $17-x$ parceiros. O total é

$$
P(x)=17x-x^2=\frac{289}{4}-\left(x-\frac{17}{2}\right)^2.
$$

Para obter essa forma, usamos $(x-17/2)^2=x^2-17x+289/4$. O vértice fica em $x=8{,}5$, uma entrada impossível. Os inteiros mais próximos são $8$ e $9$, ambos a meia unidade dele. A perda em relação ao máximo teórico é $(1/2)^2=1/4$. Restam $288/4=72$ pares, como confirma o produto $8\cdot9$.

No extremo oposto, o menor número de pares ocorre nas entradas mais distantes de $8{,}5$. Como os grupos precisam ser não vazios, são $1$ e $16$, e o mínimo é $16$. A mesma fórmula decide as duas perguntas quando levamos em conta quais valores de $x$ estão disponíveis.

:::tente
No retângulo de perímetro $20$, existe área mínima positiva se permitirmos quaisquer comprimentos reais positivos?
:::resposta
Não. Dado um retângulo, tome seu lado menor $u\le5$ e troque-o por $u/2$, ajustando o outro lado para manter o perímetro. A nova largura fica mais longe de $5$, logo a área diminui e continua positiva. O valor zero exigiria um lado nulo.
:::
