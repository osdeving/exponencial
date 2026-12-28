---
id: matrices-systems-solving
topicId: matrices-systems
title: Sistemas por Matrizes
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Escalonamento da matriz aumentada e leitura do conjunto de soluções.
status: ready
goals:
  - Montar matriz aumentada
  - Interpretar soluções
  - Revisar sistemas lineares
prerequisites:
tags:
canonicalIds:
  - ALG.09.09
  - ALG.09.10
---
Para o sistema $x+2y=5$ e $3x+7y=17$, mantenha a mesma ordem de incógnitas nas duas linhas. Os coeficientes formam a matriz $A$ e os termos independentes formam uma coluna $b$. A igualdade $A(x,y)^T=b$ reúne as duas equações.

Na matriz aumentada $[A\mid b]$, cada operação de linha inclui o termo independente. Trocar linhas, multiplicar uma por constante não nula e somar a uma linha um múltiplo de outra preservam as soluções. Cada alteração tem uma inversa que recupera o sistema original.

## Pivôs e linhas de zeros

Subtraia da segunda linha três vezes a primeira. O coeficiente de $x$ vira zero, o de $y$ passa a $7-6=1$ e o termo independente a $17-15=2$.

$$
\left[\begin{array}{cc|c}1&2&5\\3&7&17\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&2&5\\0&1&2\end{array}\right].
$$

A primeira entrada não nula de cada linha é o pivô. Lendo de baixo para cima, $y=2$ e $x=5-2\cdot2=1$.

Uma linha $[0,0\mid1]$ exige $0=1$ e torna o sistema impossível. Uma linha $[0,0\mid0]$ não impõe restrição. Num sistema real compatível e escalonado, cada incógnita sem pivô pode ser escolhida livremente. Se todas têm pivô, a solução é única.

## Quando sobra uma escolha livre

Considere as duas equações $x+y+z=4$ e $2x+y+3z=7$. Retire da segunda o dobro da primeira. Resta $-y+z=-1$, ou $y=1+z$. A primeira equação fornece $x=3-2z$. Como $z$ pode ser qualquer real, escrevemos

$$
(x,y,z)=(3-2t,1+t,t),\qquad t\in\mathbb R.
$$

Para $t=0$ encontramos $(3,1,0)$. Para $t=1$ obtemos $(1,2,1)$. Os passos reversíveis da eliminação garantem tanto que cada escolha funciona quanto que todas as soluções aparecem nessa lista.

## A regra de Cramer em ordem dois

No sistema $ax+by=e$, $cx+dy=f$, multiplique a primeira equação por $d$ e subtraia a segunda multiplicada por $b$. Desaparece $y$ e sobra $(ad-bc)x=ed-bf$. Eliminando $x$ pela combinação da segunda vezes $a$ menos a primeira vezes $c$, obtemos $(ad-bc)y=af-ce$.

Se $D=ad-bc\ne0$, as duas divisões por $D$ são lícitas. A existência da solução decorre também da matriz inversa. O numerador de cada incógnita é o determinante obtido trocando a coluna dessa incógnita pela dos termos independentes. Se $D=0$, recorremos à eliminação para distinguir impossibilidade de indeterminação.

## A mesma solução pela inversa

No sistema inicial, a matriz dos coeficientes tem determinante $1\cdot7-2\cdot3=1$. Multiplique a igualdade $AX=b$ à esquerda pela inversa. Como $A^{-1}A=I$, temos $X=A^{-1}b$. Aplicando a fórmula de ordem dois,

$$
X=\begin{pmatrix}7&-2\\-3&1\end{pmatrix}
\begin{pmatrix}5\\17\end{pmatrix}
=\begin{pmatrix}35-34\\-15+17\end{pmatrix}
=\begin{pmatrix}1\\2\end{pmatrix}.
$$

Se mudarem apenas os termos independentes, a mesma inversa poderá ser usada de novo com a nova coluna.

:::tente
Acrescente $x+2y+z=6$ ao sistema de três incógnitas. Que valor da variável livre ainda serve?
:::resposta
Substituindo a família encontrada, $(3-2t)+2(1+t)+t=6$ dá $5+t=6$. Assim $t=1$ e somente a solução $(1,2,1)$ permanece.
:::
