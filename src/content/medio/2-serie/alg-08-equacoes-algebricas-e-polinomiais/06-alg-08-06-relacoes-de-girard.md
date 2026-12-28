---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-06
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Relações de Girard
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Leitura das somas e dos produtos das raízes nos coeficientes.
status: ready
goals:
  - Relacionar produtos de raízes aos coeficientes
  - Calcular somas de quadrados contando multiplicidades
prerequisites:
tags:
  - alg-08-06
canonicalIds:
  - ALG.08.06
---
Suponha $P(x)=a(x-r)(x-s)(x-t)$ com $a\ne0$. No produto, cada termo em $x^2$ resulta de escolher uma raiz com sinal trocado e duas parcelas $x$. A soma desses termos é $-a(r+s+t)x^2$.

Escolher duas raízes dá $a(rs+rt+st)x$ e escolher três dá $-arst$. Assim, se $P(x)=ax^3+bx^2+cx+d$, então

$$
r+s+t=-b/a,\quad rs+rt+st=c/a,\quad rst=-d/a.
$$

Esse argumento vale para qualquer grau $n$ quando se dispõe da fatoração completa. O coeficiente de $x^{n-k}$ dividido pelo líder é $(-1)^k$ vezes a soma dos produtos das raízes tomadas $k$ a $k$, contando repetições.

## Uma soma sem resolver a equação

Para $x^3-6x^2+11x-6$, a soma das raízes vale $6$ e a soma dos produtos dois a dois vale $11$. Expandindo o quadrado da soma, temos $r^2+s^2+t^2=6^2-2\cdot11=14$.

A soma das raízes distintas pode dar outro resultado. Em $(x-2)^2(x-3)$ a soma com multiplicidade é $7$, não $5$.

## Uma relação entre os recíprocos

Suponha que nenhuma das raízes da cúbica seja nula. Podemos então reunir os recíprocos numa fração de denominador $rst$.

$$
\frac1r+\frac1s+\frac1t=\frac{st+rt+rs}{rst}.
$$

Aparecem duas expressões cujos valores conhecemos pelos coeficientes. Substituindo, obtemos $(c/a)/(-d/a)=-c/d$. A hipótese de raízes não nulas equivale a $d\ne0$, pois $d=-arst$.

Para $2x^3-9x^2+13x-6$, por exemplo, a soma dos recíprocos vale $13/6$. É possível conferir por um caminho independente. Substituindo $x=1$ obtemos zero. A divisão por $x-1$ deixa $2x^2-7x+6$, que se fatora em $(2x-3)(x-2)$. As raízes são $1$, $3/2$ e $2$, de fato com $1+2/3+1/2=13/6$.

O sinal do termo constante depende do grau. No produto dos fatores lineares, escolher só as constantes introduz um sinal negativo por fator. Por isso, em grau dois o produto das raízes é a constante dividida pelo coeficiente líder, enquanto em grau três é o oposto desse quociente.

:::tente
Se duas raízes de $x^3-8x^2+19x-12$ são $1$ e $3$, qual é a terceira? Confira usando outra relação.
:::resposta
A soma vale $8$, portanto falta $8-1-3=4$. O produto $1\cdot3\cdot4=12$ coincide com o oposto do termo constante. Também $3+4+12=19$ confere com o coeficiente de $x$.
:::
