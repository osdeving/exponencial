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
Compare $10^3-1^3$ com $(10-1)^3$. Na primeira expressão retiramos de um cubo de volume mil um único cubinho. Na segunda reduzimos em uma unidade as três dimensões do cubo. As duas operações não podem produzir o mesmo volume.

Se o cubo inicial tem aresta $a$ e a aresta nova é $a-b$, com $0<b<a$, podemos retirar três placas de dimensões $a,a,b$. Essas placas se sobrepõem duas a duas ao longo de três barras de dimensões $a,b,b$. A conta $a^3-3a^2b$ descontou cada sobreposição duas vezes. Para corrigir, somamos $3ab^2$.

E o cubinho onde as três placas se encontram? Ele fazia parte do volume inicial, saiu três vezes na subtração e entrou três vezes na correção. Ainda aparece uma vez no total, embora devesse ter sido retirado. Daí a subtração final de $b^3$.

## A passagem para números com sinal

Substitua $b$ por $-b$ no cubo da soma. As potências ímpares de $-b$ mudam de sinal em relação às de $b$. A potência de expoente dois fica igual. Daí

$$
(a-b)^3=a^3-3a^2b+3ab^2-b^3.
$$

## O cubo de um número próximo de dez

Para $9^3$, tome $a=10$ e $b=1$. De $1000$ retire $300$, acrescente $30$ e retire $1$. Obtemos $729$. É fácil conferir multiplicando $81$ por $9$.

Diferentemente do quadrado, o cubo distingue a ordem. Como $b-a=-(a-b)$, segue que $(b-a)^3=-(a-b)^3$. Por exemplo, $(2-5)^3=-27$.

## Quando o segundo termo contém uma letra

Para $(1-2x)^3$, use $2x$ inteiro como segunda parcela. Seu quadrado é $4x^2$ e o cubo, $8x^3$. Assim,

$$
(1-2x)^3=1-6x+12x^2-8x^3.
$$

Tome $x=1/2$ para conferir. A base original se anula e a expressão desenvolvida também dá $1-3+3-1=0$. Se o terceiro termo tivesse sido escrito com sinal negativo, a soma daria $-6$. Esse valor isolado já refutaria a expansão.

## A diferença de dois cubos

Substituir $b$ por $-b$ na fatoração da soma de cubos dá

$$
a^3-b^3=(a-b)(a^2+ab+b^2).
$$

A distributividade explica cada sinal. Multiplicar o segundo fator por $a$ dá $a^3+a^2b+ab^2$. Multiplicá-lo por $-b$ dá $-a^2b-ab^2-b^3$. As parcelas mistas se anulam aos pares.

Para calcular $21^3-20^3$, o primeiro fator vale $1$. Basta então somar $441+420+400=1261$. Seria bem diferente calcular o cubo da diferença, $(21-20)^3=1$. Neste caso a ordem entre subtrair e elevar ao cubo muda o resultado em $1260$ unidades.

:::tente
Um colega obteve $8x^3-12x^2+6x-1$ ao expandir $(2x-1)^3$. O termo em $x^2$ está correto? De onde vem o 12?
:::resposta
Sim. Escolhemos o fator que fornecerá o $-1$ de três maneiras. Em cada uma, os outros fatores fornecem $(2x)^2=4x^2$. O total dessas três contribuições é $-12x^2$.
:::
