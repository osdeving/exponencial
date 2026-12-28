---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-02
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Rotação
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Girar um ponto em torno de um centro escolhido.
status: ready
goals:
  - Girar um ponto em torno de um centro escolhido
prerequisites:
tags:
  - geo-07-02
canonicalIds:
  - GEO.07.02
---
## Rotação

Finque a ponta de um compasso em $O$ e a outra em $P$. Ao girar, $P$ descreve uma circunferência. Na **rotação**, cada ponto mantém sua distância ao centro $O$ e gira o mesmo ângulo no mesmo sentido.

Um quarto de volta no sentido anti-horário leva a direção direita para cima e a direção para cima para a esquerda. O deslocamento $(x,y)$ a partir do centro torna-se $(-y,x)$.

### Quando o centro sai da origem

Gire $P=(5,4)$ em torno de $O=(2,3)$. Primeiro meça a partir de $O$, obtendo $(3,1)$. Um quarto de volta anti-horário dá $(-1,3)$. Volte às coordenadas da malha somando o centro. O destino é $(1,6)$.

Usar diretamente $(-4,5)$ como resposta faria a volta em torno da origem. Confira a distância ao centro antes e depois.

### Por que a figura não se deforma

Escolha dois pontos $P$ e $Q$ e una cada um ao centro. Ao girar o desenho, os comprimentos $OP$ e $OQ$ permanecem iguais aos de $OP'$ e $OQ'$. O ângulo entre os raios também permanece o mesmo, pois ambos giraram a mesma quantidade. Assim os dois triângulos têm iguais dois lados e o ângulo entre eles. Podem ser sobrepostos, logo $PQ=P'Q'$. Se os três pontos forem colineares, o comprimento procurado é uma soma ou uma diferença de distâncias ao centro, que também se conserva.

### A conta de uma volta inteira

A partir de $O$, o ponto do exemplo ocupava a posição $(3,1)$. Faça sucessivamente quatro quartos de volta, sempre para a esquerda. As posições relativas serão

$(3,1)\to(-1,3)\to(-3,-1)\to(1,-3)\to(3,1).$

A segunda aplicação troca os dois sinais. A terceira dá o mesmo resultado que um quarto de volta no sentido horário. Em cada linha, a soma dos quadrados das coordenadas é 10, o quadrado da distância ao centro.

O teste da distância sozinho deixa passar um erro de sentido. Por exemplo, $(1,-3)$ também passa no teste, mas fica do lado errado para a primeira rotação pedida.

### Por que certos ladrilhos fecham em torno de um ponto

Junte triângulos equiláteros iguais ao redor de um mesmo vértice. Uma rotação de $60^\circ$ em torno desse vértice leva cada triângulo até a posição do seguinte. Seis cópias completam os $360^\circ$ sem deixar fresta.

Num pentágono regular, cada ângulo interno mede $108^\circ$. Três cópias junto ao mesmo vértice ocupam $324^\circ$ e deixam $36^\circ$ livres. A quarta se sobreporia a uma das outras. Assim, pentágonos regulares iguais não pavimentam o plano lado a lado com vértices coincidindo. O impedimento vem da medida dos ângulos, que uma rotação conserva.

:::tente
Qual ponto se transforma em $(1,6)$ após um quarto de volta no sentido horário em torno de $(2,3)$?
:::resposta
Desfaça o giro com um quarto de volta anti-horário. O deslocamento $(-1,3)$ torna-se $(-3,-1)$. Somado ao centro, dá $(-1,2)$.
:::
