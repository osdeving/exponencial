---
id: quadratic-factoring
topicId: quadratic-equations
title: Fatoração e Produto Nulo
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Uso do produto nulo sem eliminar raízes pelo caminho.
status: ready
goals:
  - Fatorar expressões
  - Aplicar produto nulo
  - Checar soluções
prerequisites:
tags:
canonicalIds:
  - ALG.06.02
  - ALG.06.08
  - ALG.06.09
---
Em $\mathbb R$, se $uv=0$ e $u\ne0$, podemos dividir os membros por $u$ e obter $v=0$. Portanto $uv=0$ exatamente quando $u=0$ ou $v=0$, incluindo o caso em que ambos são nulos.

## Quando uma das raízes é zero

Considere $3x^2=12x$. Subtraia $12x$ e fatore. De $3x(x-4)=0$ obtemos $x=0$ ou $x=4$, pois $3$ é não nulo. Ambos passam na conferência. Dividir de saída por $x$ teria eliminado a primeira resposta.

Para $x^2-5x+6=0$, procure dois números de soma $-5$ e produto $6$. A fatoração $(x-2)(x-3)=0$ fornece $2$ e $3$.

Em $(x-2)(x-3)=6$, nenhum fator pode ser zero. Subtraindo $6$ e reduzindo, chegamos a $x(x-5)=0$, com soluções $0$ e $5$.

## Quando o produto deve ser positivo ou negativo

Para resolver $x^2-5x+6\le0$, use a fatoração $(x-2)(x-3)$. Cada fator muda de sinal apenas na própria raiz. Examine os intervalos que essas raízes separam.

| Intervalo | $x-2$ | $x-3$ | Produto |
| --- | --- | --- | --- |
| $x<2$ | negativo | negativo | positivo |
| $2<x<3$ | positivo | negativo | negativo |
| $x>3$ | positivo | positivo | positivo |

Nas raízes o produto é zero. Como a condição aceita igualdade, a solução é $[2,3]$. Para um produto de mais fatores, repita a análise em cada intervalo. Uma potência par de um fator não muda de sinal ao passar por uma raiz.

No quociente $\frac{x-2}{x-3}\le0$, as regras de sinais continuam as mesmas, exceto que $x=3$ está fora do domínio. A solução agora é $[2,3)$. Multiplicar a desigualdade por $x-3$ sem distinguir seu sinal poderia inverter o sentido em parte do domínio.

Há ainda as quadráticas sem raízes reais. Por exemplo, $x^2+2x+5=(x+1)^2+4$ é estritamente positiva em toda a reta. Completar o quadrado decide o sinal sem procurar fatores lineares reais.

## Uma raiz que se repete

Para resolver $4x^2-12x+9>0$, observe que $4x^2=(2x)^2$, $9=3^2$ e $12x=2\cdot2x\cdot3$. Temos $(2x-3)^2>0$. Um quadrado real só deixa de ser positivo quando sua base é zero. Serve todo real exceto $3/2$.

Se tentássemos alternar mecanicamente os sinais cada vez que encontrássemos uma raiz, excluiríamos indevidamente um dos lados. Aqui, ao atravessar $3/2$, os dois fatores iguais mudam de sinal juntos.

:::tente
Em que intervalo vale $(x+1)^2(x-4)<0$?
:::resposta
O quadrado é positivo salvo em $-1$, onde zera. O outro fator é negativo para $x<4$. A solução reúne $(-\infty,-1)$ e $(-1,4)$, excluindo as duas raízes.
:::
