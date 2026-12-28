---
id: powers-exponents
topicId: powers-roots
title: Potências e Propriedades
difficulty: Médio
estimatedMinutes: 16
order: 1
summary: Justificar as leis dos expoentes inteiros e aplicá-las com sinais, frações e decimais.
status: ready
goals:
  - Interpretar os parênteses e o sinal
  - Deduzir as leis dos expoentes inteiros
  - Elevar frações e decimais a potências
prerequisites:
  - Multiplicação e divisão de números inteiros e racionais
  - Leitura de frações e decimais
tags:
  - potenciacao
  - propriedades
  - expoentes
canonicalIds:
  - NUM.10.01
  - NUM.10.02
  - NUM.10.03
  - NUM.10.04
  - NUM.10.05
  - NUM.10.06
  - NUM.10.07
  - NUM.10.08
  - NUM.10.09
---
## O que o expoente conta

O produto $3\cdot3\cdot3\cdot3$ tem quatro fatores iguais a $3$. Escrevemos $3^4$ e lemos “três elevado à quarta potência”. A **base** é o fator repetido. O **expoente** indica quantas vezes o fator aparece. Calcule aos poucos. Temos $3^2=9$, $3^3=9\cdot3=27$ e $3^4=27\cdot3=81$.

Essa definição vale para expoente inteiro positivo. Começa com $a^1=a$ e acrescenta um fator a cada passo, ou seja, $a^{n+1}=a^n\cdot a$.

### Uma diferença de parênteses

Em $(-3)^4$ a base é $-3$. Faça os pares $(-3)(-3)$ e $(-3)(-3)$. Cada par dá $9$, logo o produto vale $81$. Em $-3^4$, a base é $3$ e o sinal de menos se aplica depois da potência. Obtemos $-81$.

Quando a base é negativa, um número par de fatores permite agrupá-los aos pares. Com número ímpar sobra um fator negativo. Assim $(-3)^3=-27$. Aqui os parênteses não mudam o resultado de $-3^3$, mas mudam a leitura.

### Produtos, blocos e cancelamentos

Para expoentes inteiros positivos $m$ e $n$, o produto $a^m a^n$ reúne $m+n$ fatores iguais. Por exemplo, $2^3\cdot2^4=2^7$. Já $(2^3)^4$ reúne quatro blocos de três fatores, isto é, doze fatores. Em geral,

$$
a^m a^n=a^{m+n},\qquad (a^m)^n=a^{mn}.
$$

Dividir potências da mesma base exige $a\ne0$. Em $a^5/a^3$, três fatores de cima cancelam com os três de baixo. Restam dois, ou seja, $a^2$. Se os expoentes são iguais, o quociente vale $1$. Se há mais fatores embaixo, eles ficam no denominador.

### O passo que leva a zero e aos inteiros negativos

Descendo um expoente de cada vez em $5^3,5^2,5^1$, dividimos por $5$. Se mantivermos a operação, o próximo termo será $5/5=1$ e o seguinte $1/5$. Daí as definições, para $a\ne0$ e $n$ inteiro positivo,

$$
a^0=1,\qquad a^{-n}=\frac{1}{a^n}.
$$

Essas escolhas permitem escrever $a^m/a^n=a^{m-n}$ nos três casos. Por exemplo, $7^2/7^5=1/7^3=7^{-3}$. Para expoentes inteiros quaisquer, basta substituir cada potência negativa por um recíproco. Ao multiplicar, fatores de cima e de baixo se cancelam, e a diferença entre as contagens é a soma dos expoentes com seus sinais. Na potência de potência, um expoente externo negativo inverte o bloco inteiro. Com isso as duas leis anteriores continuam válidas para base não nula.

Para $n>0$, $0^n=0$. O passo de descida exigiria dividir por zero. Por isso não definimos $0^0$ nesta aula nem admitimos expoente negativo na base zero.

### Quando podemos separar a base

Em $(2\cdot5)^3$, escreva $(2\cdot5)(2\cdot5)(2\cdot5)$. Pela associatividade e pela comutatividade da multiplicação, podemos juntar os três fatores $2$ e os três fatores $5$. Logo $(2\cdot5)^3=2^3\cdot5^3$.

O mesmo argumento em cima e embaixo de uma fração dá $(a/b)^n=a^n/b^n$ para $b\ne0$ e $n$ inteiro positivo. Para expoente zero ou negativo, é preciso também $a\ne0$. No produto com expoente não positivo, ambos os fatores devem ser não nulos. As regras seguem tomando o recíproco do produto ou da fração.

Por exemplo, $(2/3)^{-2}=(3/2)^2=9/4$. Uma base decimal também é uma fração. Temos $(0{,}2)^3=(2/10)^3=8/10^3=0{,}008$.

O cuidado está na operação entre as parcelas. Em $(2+5)^2$, a distributiva dá $2^2+2\cdot2\cdot5+5^2=49$. Somar apenas os quadrados daria $29$, pois faltariam os dois produtos cruzados.

### Uma potência calculada por quadrados

Para calcular $3^{13}$ multiplicando um fator por vez, gastaríamos doze multiplicações. Podemos aproveitar resultados já calculados. Elevando sucessivamente ao quadrado obtemos $3^2=9$, $3^4=81$ e $3^8=6\,561$. Decompomos $13=8+4+1$ e reunimos os fatores,

$$
3^{13}=3^8\cdot3^4\cdot3=6\,561\cdot81\cdot3=1\,594\,323.
$$

Foram três multiplicações para obter os quadrados e duas para juntar os resultados. A escrita do expoente em base dois indica exatamente de quais potências precisamos. Em $13=(1101)_2$, os algarismos 1 ocupam as casas de 8, 4 e 1.

:::tente
Depois de obter $a^2$, $a^4$, $a^8$ e $a^{16}$, como calcular $a^{22}$ com mais duas multiplicações?
:::resposta
Como $22=16+4+2$, calcule $a^{16}a^4=a^{20}$ e depois $a^{20}a^2=a^{22}$. A potência $a^8$ foi necessária para calcular $a^{16}$, mas não entra como fator separado no produto final.
:::
