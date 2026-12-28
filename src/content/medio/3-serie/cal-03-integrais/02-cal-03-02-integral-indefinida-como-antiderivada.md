---
id: cal-03-integrais-cal-03-02
topicId: cal-03-integrais
title: Integral indefinida como antiderivada
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Conferir uma primitiva por derivação.
status: ready
goals:
  - Conferir uma primitiva por derivação
prerequisites:
tags:
  - cal-03-02
canonicalIds:
  - CAL.03.02
---
## O que a velocidade permite recuperar?

Dois corredores mantêm a mesma velocidade em cada instante de uma prova. Um partiu 15 m à frente. Um segundo depois, ambos terão acrescentado a mesma distância ao percurso e o primeiro continuará 15 m adiante. Mesmo que saibamos a velocidade de ambos a cada instante, falta a posição inicial para localizar cada um na pista.

Por exemplo, as funções de posição $s(t)=t^2$ e $r(t)=t^2+15$ têm a mesma derivada $2t$. Ao tentar reconstruir a posição a partir da velocidade, encontramos todas as funções $t^2+C$. Poderia haver outras soluções?

Uma primitiva de $f$ em um intervalo é uma função $F$ com $F'=f$. A integral indefinida $\int f(x)\,dx$ representa a família de primitivas. Se $F$ serve, $F+C$ também serve, pois a derivada da constante é zero.

Se duas primitivas têm a mesma derivada, a diferença tem derivada zero. Pelo teorema do valor médio, sua taxa média entre quaisquer dois pontos do intervalo é zero. Logo a diferença é constante.

## Exemplo resolvido

Para $f(x)=2x+3$, tente $F(x)=x^2+3x$. Derivando, obtemos $2x+3$. Se também exigirmos $F(1)=9$, precisamos de $1+3+C=9$, ou seja, $C=5$.

Em um domínio separado em intervalos, pode haver uma constante em cada parte. A comparação pelo valor médio precisa do intervalo inteiro entre os dois pontos.

## A regra para integrar potências

Sabemos que a derivada de $x^4$ é $4x^3$. Se procuramos uma função cuja derivada seja $x^3$, basta dividir $x^4$ por 4. Para qualquer inteiro $n\ge0$, a mesma conta dá

$$
\int x^n\,dx=\frac{x^{n+1}}{n+1}+C.
$$

A derivação reduz o expoente em uma unidade e traz o fator $n+1$, que se cancela com o denominador. Tentar usar a expressão para $n=-1$ produziria uma divisão por zero. Esse caso exige outra primitiva.

Como a derivada de uma soma é a soma das derivadas, podemos procurar uma primitiva para cada parcela de um polinômio. Por exemplo,

$$
\int (6x^2-4x+7)\,dx=2x^3-2x^2+7x+C.
$$

Mesmo se acrescentássemos três constantes, a soma delas ainda seria uma única constante arbitrária. Para conferir o cálculo, derive cada termo do lado direito e compare com o integrando.

:::tente
Ache duas primitivas da função zero em $\mathbb R\setminus\{0\}$ cuja diferença não seja constante no domínio todo.
:::resposta
Escolha $F(x)=0$ em todo o domínio e faça $G(x)=0$ para $x<0$ e $G(x)=1$ para $x>0$. Em torno de qualquer ponto permitido, as duas funções são constantes e têm derivada zero. Já $G-F$ vale 0 em uma parte do domínio e 1 na outra.
:::
