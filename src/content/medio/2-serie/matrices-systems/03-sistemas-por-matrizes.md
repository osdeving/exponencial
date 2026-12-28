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
