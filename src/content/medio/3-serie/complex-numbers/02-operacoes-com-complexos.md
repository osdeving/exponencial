---
id: complex-operations
topicId: complex-numbers
title: Operações com Complexos
difficulty: Difícil
estimatedMinutes: 20
order: 2
summary: Conjugação, módulo, operações e ciclo das potências de i.
status: ready
goals:
  - Operar complexos
  - Usar ciclo de potências de i
  - Simplificar resultados
prerequisites:
tags:
canonicalIds:
  - NUM.12.03
  - NUM.12.04
---
Em $\mathbb C$, somamos as partes reais entre si e as imaginárias entre si. No produto, aplicamos a distributividade e substituímos $i^2$ por $-1$. Por exemplo, $(2+i)(1-3i)=2-6i+i-3i^2=5-5i$.

As potências $i,i^2,i^3,i^4$ valem $i,-1,-i,1$. Como $i^{n+4}=i^ni^4=i^n$, o resto da divisão do expoente natural por quatro determina a resposta.

O conjugado de $z=a+bi$ é $\bar z=a-bi$. Ele reflete o ponto no eixo real. A distância até a origem é $|z|=\sqrt{a^2+b^2}$, pelo teorema de Pitágoras. Logo $z\bar z=a^2+b^2=|z|^2$, positivo se $z\ne0$.

## Divisão sem unidade imaginária no denominador

Para calcular $(3+i)/(1-2i)$, multiplique numerador e denominador por $1+2i$. O denominador vira $1+4=5$. Em cima temos $3+6i+i+2i^2=1+7i$. A resposta é $1/5+(7/5)i$.

Confira multiplicando o resultado por $1-2i$. O termo real é $(1+14)/5=3$ e o imaginário, $(7-2)i/5=i$.

O conjugado sozinho raramente inverte um número. Para $z\ne0$, vale $1/z=\bar z/|z|^2$. O conjugado coincide com o inverso se e somente se $|z|=1$.

## O que o conjugado preserva

Se $z=a+bi$ e $w=c+di$, o produto $zw$ tem parte real $ac-bd$ e parte imaginária $ad+bc$. Trocando simultaneamente os sinais de $b$ e $d$, o primeiro valor se mantém e o segundo troca de sinal. Portanto $\overline{zw}=\bar z\bar w$.

Essa igualdade permite descobrir o módulo de um produto sem calcular suas coordenadas.

$$
|zw|^2=zw\overline{zw}=z\bar z\,w\bar w=|z|^2|w|^2.
$$

Como os módulos são não negativos, resulta $|zw|=|z||w|$. Para $z=3+4i$ temos $|z|=5$. Logo $|z^3|=125$ sem precisar desenvolver o cubo.

## Distância entre dois complexos

Do ponto $1+2i$ ao ponto $4-2i$, a variação horizontal é $3$ e a vertical é $-4$. A diferença dos dois complexos é $3-4i$ e seu módulo é $5$. Assim a equação $|z-(1+2i)|=5$ descreve todos os pontos da circunferência de centro $1+2i$ e raio $5$. Escrevendo $z=x+yi$, recuperamos $(x-1)^2+(y-2)^2=25$.

:::tente
Para quais complexos vale $z=\bar z$? E quando vale $z=-\bar z$?
:::resposta
Na primeira igualdade, $b=-b$ obriga $b=0$, de modo que $z$ é real. Na segunda, $a=-a$ obriga $a=0$, de modo que $z$ está no eixo imaginário. O zero satisfaz as duas.
:::
