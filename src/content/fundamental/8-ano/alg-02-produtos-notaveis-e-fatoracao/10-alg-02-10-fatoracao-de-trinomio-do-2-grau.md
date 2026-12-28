---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-10
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Fatoração de trinômio do 2º grau
difficulty: Médio
estimatedMinutes: 12
order: 10
summary: Escolha de fatores lineares pela soma e pelo produto.
status: ready
goals:
  - Escolher duas parcelas pela soma e pelo produto
  - Decompor o termo linear e fatorar por agrupamento
prerequisites:
tags:
  - alg-02-10
canonicalIds:
  - ALG.02.10
---
Expandindo $(x+p)(x+q)$ obtemos $x^2+(p+q)x+pq$. Logo, para fatorar $x^2-x-12$, procuramos dois números de soma $-1$ e produto $-12$. Entre os pares inteiros, $3$ e $-4$ satisfazem ambas as condições. O produto é $(x+3)(x-4)$.

## Quando o coeficiente principal difere de um

Em $2x^2+7x+3$, procure dois inteiros de produto $2\cdot3=6$ e soma $7$. Decomponha $7x$ em $6x+x$. Agrupar dá $2x(x+3)+1(x+3)=(2x+1)(x+3)$.

O critério se explica ao expandir $(ux+v)(wx+z)$. Os coeficientes dos termos cruzados, $uz$ e $vw$, somam o coeficiente linear e têm produto $(uw)(vz)$.

A busca inteira pode falhar. Em $x^2-2$, as parcelas procuradas são $\sqrt2$ e $-\sqrt2$. Já $x^2+2$ não tem raízes reais, de modo que não se decompõe em fatores lineares reais.

## O que os sinais antecipam

No primeiro exemplo o produto é negativo. Assim, um dos dois números procurados é positivo e o outro negativo. Para a soma ser negativa, o termo negativo precisa ter módulo maior. Os pares de módulos são $(1,12)$, $(2,6)$ e $(3,4)$. Só o último tem diferença 1, o que conduz diretamente a $3$ e $-4$.

Se o produto fosse positivo e a soma negativa, ambos seriam negativos. Por exemplo, para $x^2-11x+24$, procuramos dois divisores positivos de 24 cuja soma seja 11 e trocamos os sinais de ambos. Obtemos $-3$ e $-8$. Então

$$
x^2-11x+24=(x-3)(x-8).
$$

Para conferir, volte à soma e ao produto dos termos constantes. O termo de primeiro grau vem de $-3x-8x$ e o constante de $(-3)(-8)$.

## Os números da fatoração e as raízes

Se a pergunta agora for em que valores o trinômio se anula, os números $-3$ e $-8$ não são a resposta. Um dos fatores precisa valer zero. Para isso, $x$ deve valer 3 ou 8. Em geral, quando a fatoração é $(x+p)(x+q)$, as raízes são os opostos de $p$ e $q$.

:::tente
Para fatorar $3x^2-5x-2$, como se deve separar o termo de primeiro grau?
:::resposta
O produto dos coeficientes extremos é $-6$. Os inteiros $-6$ e $1$ têm esse produto e somam $-5$. Logo $3x^2-6x+x-2=3x(x-2)+(x-2)=(3x+1)(x-2)$.
:::
