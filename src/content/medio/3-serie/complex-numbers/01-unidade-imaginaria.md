---
id: complex-unit
topicId: complex-numbers
title: Unidade Imaginária e Forma Algébrica
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Construção da unidade imaginária e representação no plano complexo.
status: ready
goals:
  - Reconhecer unidade imaginária
  - Escrever forma algébrica
  - Comparar parte real e imaginária
prerequisites:
tags:
canonicalIds:
  - NUM.12.01
  - NUM.12.02
  - NUM.12.05
---
Em $\mathbb R$, todo quadrado é não negativo e a equação $x^2=-1$ não tem solução. Para ampliar o conjunto, considere pares de reais, com soma coordenada a coordenada e produto dado por

$$
(a,b)(c,d)=(ac-bd,ad+bc).
$$

Os pares $(a,0)$ somam e multiplicam como os números reais. Identificamos $(1,0)$ com a unidade e escrevemos $i=(0,1)$. A regra do produto dá $i^2=(-1,0)=-1$. Cada par $(a,b)$ pode agora ser escrito como $a+bi$. Esses pares com as operações indicadas formam o conjunto $\mathbb C$ dos números complexos.

## Por que a parte imaginária é um número real

O ponto $(-2,3)$ do plano de Argand-Gauss representa $z=-2+3i$. Sua parte real é $-2$ e sua parte imaginária é $3$, o coeficiente de $i$. O número $3i$ é o termo imaginário. Duas expressões na forma algébrica representam o mesmo complexo quando as duas coordenadas coincidem.

Se $(x+1)+(2y-1)i=-2+3i$ com $x,y$ reais, temos $x+1=-2$ e $2y-1=3$, logo $x=-3$ e $y=2$.

A equação $z^2=-1$ admite tanto $i$ como $-i$. O símbolo $i$ designa uma dessas unidades, sem conceder aos complexos uma ordem compatível com as operações como a dos reais. Tal ordem faria todo quadrado não negativo.

## Como descobrir a regra do produto

Podemos refazer a construção no sentido inverso. Queremos conservar a distributividade e a multiplicação usual dos reais. Se admitirmos um novo número $i$ com $i^2=-1$, essas exigências já determinam como multiplicar duas expressões.

$$
\begin{aligned}
(a+bi)(c+di)&=ac+adi+bci+bd\,i^2\\
&=(ac-bd)+(ad+bc)i.
\end{aligned}
$$

Os dois coeficientes obtidos são precisamente as coordenadas usadas na definição por pares. Assim evitamos a tentativa de aplicar, sem verificar hipóteses, regras de radicais reais a números negativos. A igualdade $\sqrt{uv}=\sqrt u\sqrt v$, por exemplo, foi justificada para $u,v\ge0$. Tentar estendê-la a $u=v=-1$ com a escolha $\sqrt{-1}=i$ daria de um lado $1$ e do outro $-1$.

## Uma operação que se vê no plano

Multiplicar $a+bi$ por $i$ dá $-b+ai$. Em coordenadas, $(a,b)$ passa a $(-b,a)$. Os vetores têm o mesmo comprimento e, quando não nulos, são perpendiculares, pois $a(-b)+ba=0$. O ponto $(1,0)$ vai para $(0,1)$. A operação corresponde a um quarto de volta no sentido anti-horário.

:::tente
A partir de $z=2-3i$, calcule $iz$ e depois $i(iz)$. O que se passou com o ponto inicial?
:::resposta
A primeira multiplicação dá $3+2i$. A segunda dá $-2+3i=-z$. Dois quartos de volta produzem meia volta, em acordo com $i^2z=-z$.
:::
