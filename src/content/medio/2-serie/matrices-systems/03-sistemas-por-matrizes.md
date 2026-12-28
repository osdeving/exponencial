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

## A inversa de ordem três por Gauss-Jordan

Resolver um sistema para cada uma de três colunas diferentes pode exigir repetir a mesma eliminação. Se as colunas forem as da identidade $I$, suas soluções reunidas numa matriz $X$ satisfazem $AX=I$. Para descobrir $X$, escrevemos os três sistemas lado a lado e fazemos cada operação de linha nas duas partes de $[A\mid I]$.

Considere a matriz de linhas $(1,1,0)$, $(2,3,1)$ e $(1,2,2)$. Começamos com

$$
\left[\begin{array}{ccc|ccc}
1&1&0&1&0&0\\
2&3&1&0&1&0\\
1&2&2&0&0&1
\end{array}\right].
$$

Denote por $L_j$ a linha de índice $j$. Para zerar a primeira coluna abaixo do pivô, faça $L_2\leftarrow L_2-2L_1$ e $L_3\leftarrow L_3-L_1$.

$$
\left[\begin{array}{ccc|ccc}
1&1&0&1&0&0\\
0&1&1&-2&1&0\\
0&1&2&-1&0&1
\end{array}\right].
$$

Agora retire da terceira linha a segunda, que já foi modificada. A última linha passa a $(0,0,1\mid1,-1,1)$. Aqui poderíamos começar a substituição de baixo para cima. No método de Gauss-Jordan continuamos até zerar também as posições **acima** dos pivôs.

Faça $L_2\leftarrow L_2-L_3$. Obtemos $(0,1,0\mid-3,2,-1)$. Em seguida, $L_1\leftarrow L_1-L_2$ produz

$$
\left[\begin{array}{ccc|ccc}
1&0&0&4&-2&1\\
0&1&0&-3&2&-1\\
0&0&1&1&-1&1
\end{array}\right].
$$

A parte direita é $A^{-1}$. De fato, cada operação foi reversível. À esquerda agora temos $I$, de modo que cada coluna obtida à direita resolve seu sistema original e $AX=I$. Além disso, a sequência de operações aplicada a qualquer coluna $b$ produz a combinação das três colunas da direita com pesos $b_1,b_2,b_3$, pois cada operação respeita somas e produtos por escalares. Essa combinação é $Xb$. Ao começar com $b=Av$, a solução única é $v$ e, portanto, $XAv=v$ para toda coluna $v$. Assim também $XA=I$.

Se um pivô for diferente de um, divida sua linha por ele. Quando a posição desejada contém zero, tente trocar com uma linha abaixo de pivô não nulo nessa coluna. Se o bloco esquerdo quadrado não tiver como fornecer um pivô em cada coluna, há variável livre no sistema homogêneo $Av=0$. Então uma entrada não nula e a entrada nula têm a mesma saída, impedindo a inversa.

:::tente
Use a inversa encontrada para resolver $Av=(3,11,11)^T$. Confira os três resultados no sistema original.
:::resposta
As linhas da inversa dão $4\cdot3-2\cdot11+11=1$, $-3\cdot3+2\cdot11-11=2$ e $3-11+11=3$. Assim $v=(1,2,3)^T$. Multiplicando pela matriz inicial obtemos $1+2=3$, $2+6+3=11$ e $1+4+6=11$.
:::

## A regra de Cramer em ordem três

Sejam $u,v,w$ as colunas de $A$. O sistema com incógnitas $x,y,z$ equivale a $xu+yv+zw=b$. Escreva $D=\det(u,v,w)$. A [expansão do determinante](?leitura=determinants-intro) tem exatamente uma entrada de cada coluna em cada produto. Assim podemos distribuir uma soma em uma coluna e retirar seu fator comum. Um determinante com duas colunas iguais é zero, pois trocar essas colunas inverte o sinal sem mudar a matriz.

Substitua a primeira coluna por $b$. Temos

$$
\begin{aligned}
\det(b,v,w)&=xD+y\det(v,v,w)\\
&\quad+z\det(w,v,w)\\
&=xD.
\end{aligned}
$$

Nas outras posições, a mesma conta fornece $\det(u,b,w)=yD$ e $\det(u,v,b)=zD$. Para $D\ne0$, as três divisões são lícitas. O escalonamento precisa então de três pivôs. Se terminasse com uma linha nula, o determinante final seria zero, impossível porque as operações só o preservam ou o multiplicam por um número não nulo. Portanto o sistema realmente tem solução única.

Na matriz da seção anterior, usamos só adições de múltiplos de linhas para alcançar a identidade. Logo $D=1$. Com $b=(3,11,11)^T$, calcule os três determinantes pela primeira linha.

$$
\begin{aligned}
D_x&=3(6-2)-(22-11)=1,\\
D_y&=1(22-11)-3(4-1)=2,\\
D_z&=1(33-22)-(22-11)+3(4-3)=3.
\end{aligned}
$$

Dividindo cada resultado por um, obtemos $(1,2,3)$. Se $D=0$, o método não permite distinguir sistemas impossíveis de sistemas com infinitas soluções. Para essa distinção conservamos a coluna dos termos independentes durante a eliminação.

:::tente
Na mesma matriz, troque a coluna dos termos independentes por $(1,3,2)^T$, igual à segunda coluna da matriz. Sem desenvolver os determinantes, quais valores de $x,y,z$ resultam?
:::resposta
Na troca da primeira coluna e na da terceira, a segunda coluna fica repetida. Os determinantes correspondentes são zero. Na troca da segunda nada muda e o determinante é o próprio $D=1$. Portanto $x=0$, $y=1$ e $z=0$, exatamente a escolha que seleciona a segunda coluna.
:::
