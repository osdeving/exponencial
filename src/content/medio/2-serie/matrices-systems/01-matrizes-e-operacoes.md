---
id: matrices-intro
topicId: matrices-systems
title: Matrizes e Operações Básicas
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Entradas, formatos e operações que representam a composição de transformações.
status: ready
goals:
  - Ler matrizes
  - Somar matrizes
  - Multiplicar por escalar
prerequisites:
tags:
canonicalIds:
  - ALG.09.01
  - ALG.09.02
  - ALG.09.03
  - ALG.09.04
  - ALG.09.05
  - ALG.09.06
---
Uma matriz $A=(a_{ij})$ de ordem $m\times n$ organiza números em $m$ linhas e $n$ colunas. O índice $i$ especifica a linha, o $j$ a coluna. Na transposta $A^T$, trocam-se as posições dos índices. Assim $(A^T)_{ji}=a_{ij}$.

A matriz é quadrada se $m=n$. Numa matriz diagonal, só as entradas $a_{ii}$ podem ser não nulas. A identidade $I$ é a matriz diagonal com essas entradas iguais a $1$. Uma linha ou coluna isolada também pode ser apresentada como uma matriz.

Para somar ou subtrair matrizes do mesmo formato, opere nas posições correspondentes. Multiplicar por um escalar multiplica cada entrada. O produto de matrizes segue outra regra, porque representa a execução sucessiva de transformações.

## O que uma linha faz com uma coluna

Se $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, aplicar $A$ à coluna $(u,v)^T$ produz $(u+2v,v)^T$. A primeira linha usa os dois valores e a segunda preserva $v$. Se antes disso aplicamos $B=\begin{pmatrix}3&0\\0&1\end{pmatrix}$, obtemos primeiro $(3u,v)^T$ e depois $(3u+2v,v)^T$. Portanto

$$

AB=\begin{pmatrix}3&2\\0&1\end{pmatrix}.

$$

Cada coluna de $AB$ é o resultado de aplicar $A$ à coluna correspondente de $B$. Se $A$ é $m\times n$ e $B$ é $n\times p$, a entrada $ij$ do produto $m\times p$ é $\sum_{k=1}^n a_{ik}b_{kj}$. Cada uma das $n$ colunas de $A$ encontra uma linha de $B$.

A ordem importa. Em $BA$, a primeira saída seria $3u+6v$. Para desfazer $A$, subtraia o dobro da segunda coordenada da primeira. Dessa forma $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$. Uma inversa deve satisfazer $AA^{-1}=A^{-1}A=I$. Uma transformação que leva duas entradas distintas à mesma saída não admite inversa.
