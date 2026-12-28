---
id: analytic-line
topicId: analytic-geometry
title: Equação Reduzida da Reta
difficulty: Médio
estimatedMinutes: 19
order: 2
summary: Determinar uma reta por dois pontos e encontrar cruzamentos.
status: ready
goals:
  - Determinar uma reta por dois pontos e encontrar cruzamentos
prerequisites:
tags:
canonicalIds:
  - AGE.02.01
  - AGE.02.02
  - AGE.02.03
  - AGE.02.09
---
## Equação Reduzida da Reta

Em uma reta não vertical, a cada avanço horizontal corresponde uma variação vertical proporcional. Os triângulos de subida e avanço são semelhantes porque têm a mesma inclinação. Assim a razão $m=(y_2-y_1)/(x_2-x_1)$ é constante, considerando os sinais.

Fixando $(x_1,y_1)$, qualquer ponto da reta satisfaz $y-y_1=m(x-x_1)$. A forma $y=mx+b$ tem $b=y_1-mx_1$, a ordenada do encontro com o eixo vertical.

### Da reta ao cruzamento

Para $(1,5)$ e $(3,9)$, temos $m=(9-5)/(3-1)=2$. O primeiro ponto dá $b=5-2\cdot1=3$. A reta é $y=2x+3$. Para cruzá-la com $y=9-x$, iguale $2x+3=9-x$. Daí $x=2$ e $y=7$.

Com duas abscissas iguais e ordenadas distintas, a reta é vertical. Sua equação é $x=x_1$. A forma geral $Ax+By+C=0$ permite esse caso com $B=0$ e $A\ne0$.

## Da reta ao semiplano

Na equação $2x+y=6$, cada par solução pertence à reta $y=6-2x$. Se trocarmos a igualdade por $2x+y\le6$, obtemos $y\le6-2x$. Para cada abscissa, são admitidas todas as ordenadas até a altura da reta, inclusive. O conjunto das soluções é o **semiplano** abaixo da reta com a própria fronteira.

Em $x=2$, por exemplo, a condição se reduz a $y\le2$. O ponto $(2,1)$ pertence ao interior da região. O ponto $(2,2)$ fica na fronteira e $(2,3)$ está fora. Uma desigualdade estrita excluiria a fronteira, que costuma ser desenhada tracejada.

Para $ax+by<c$, com $a$ e $b$ não simultaneamente nulos, o sinal de $ax+by-c$ é constante de cada lado da reta. Se dois pontos têm o mesmo sinal, todo o segmento que os une preserva esse sinal porque os valores intermediários são médias ponderadas dos valores nas pontas. Se têm sinais opostos, o segmento encontra a reta. Isso justifica testar um único ponto **fora** da fronteira para escolher o lado adequado.

Em $x-2y<4$, isole $y$. Ao dividir por $-2$, o sinal muda e obtemos $y>(x-4)/2$. A origem confirma a escolha, pois $0<4$. Já $x\ge3$ descreve a região à direita de uma reta vertical, incluindo a fronteira, sem precisar isolar $y$.

### A reta na forma paramétrica

Um carrinho começa em $(1,5)$ e a cada segundo avança duas unidades na horizontal e quatro na vertical. Supondo velocidade constante, ao fim de $t$ segundos estará em $x=1+2t$ e $y=5+4t$. A posição depende de uma única quantidade variável, o parâmetro $t$.

Para obter de volta a equação reduzida, observe que $2t=x-1$. Assim, $y=5+2(x-1)=2x+3$. O carrinho percorre a mesma reta do primeiro exemplo. O cruzamento com $y=9-x$ ocorre em $(2,7)$. Como $1+2t=2$, sabemos até quando ele chega ali, meio segundo depois da partida.

A informação sobre $t$ merece cuidado. Se o movimento durou só um segundo, $0\le t\le1$ e o carrinho percorreu apenas o segmento de $(1,5)$ até $(3,9)$. Admitindo todo $t\ge0$, obteríamos uma semirreta. Para descrever a reta inteira precisamos permitir também valores negativos.

Essa escrita aceita deslocamentos verticais sem nenhuma divisão. Basta conservar $x$ fixo e variar $y$, por exemplo, $x=2$ e $y=5+4t$.

:::tente
O ponto $(7,17)$ pertence à reta do carrinho. Ele foi visitado durante o primeiro segundo?
:::resposta
A condição $1+2t=7$ dá $t=3$. A ordenada seria $5+4\cdot3=17$, mas o instante está fora do intervalo de movimento.
:::
