---
id: affine-graph
topicId: function-affine
title: Gráfico da Função Afim
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Construção da reta, raiz e sinal de uma função afim.
status: ready
goals:
  - Encontrar pontos
  - Traçar reta
  - Interpretar crescimento
prerequisites:
tags:
canonicalIds:
  - FUN.02.03
  - FUN.02.04
  - FUN.02.05
---
Se $f(x)=ax+b$, o ponto do gráfico é $(x,ax+b)$. Partindo de $(0,b)$, para cada unidade de avanço na horizontal a variação vertical é sempre $a$. Para um avanço qualquer $h$, ela é $ah$. Por isso o gráfico é uma reta.

Para $v>u$, a diferença $f(v)-f(u)=a(v-u)$ tem o sinal de $a$. A reta sobe da esquerda para a direita se $a>0$ e desce se $a<0$.

## Duas interseções com os eixos

Trace $f(x)=6-2x$. Em $x=0$ obtemos o ponto $(0,6)$. Para cruzar o eixo horizontal, faça $6-2x=0$, isto é, $x=3$. A reta que liga $(0,6)$ e $(3,0)$ se prolonga nos dois sentidos. Como a taxa é negativa, a saída é positiva à esquerda de $3$ e negativa à direita.

A fórmula da raiz $-b/a$ requer $a\ne0$. Uma constante não nula nunca se anula. A função constante zero se anula em todos os pontos.

## Traçar a reta sem procurar o zero

Para desenhar $y=\frac{2}{3}x-1$, comece em $(0,-1)$. A taxa $2/3$ indica um ganho de duas unidades de altura a cada três de avanço. Chegamos a $(3,1)$. Fazendo o percurso ao contrário a partir do ponto inicial, chegamos a $(-3,-3)$. Os três pontos estão alinhados.

Esse procedimento também explica por que duas funções afins com a mesma taxa e diferentes termos constantes têm gráficos paralelos. Partindo de alturas distintas, em cada avanço elas variam exatamente o mesmo tanto. A distância vertical entre os pontos de mesma abscissa permanece constante.

## O encontro de duas retas

Considere $y=2x-1$ e $y=5-x$. A primeira reta parte de uma altura menor, mas sobe enquanto a segunda desce. No ponto de encontro a altura é uma só. Igualando as expressões, $2x-1=5-x$, obtemos $3x=6$ e $x=2$. Substituindo em qualquer delas, encontramos $y=3$.

De modo geral, o encontro exige $(a-c)x=d-b$ para as retas $y=ax+b$ e $y=cx+d$. Se $a\ne c$, a equação tem solução única. Com taxas iguais, ou as retas coincidem ou são paralelas distintas.

## Uma reta perpendicular passando por um ponto

Ao avançar uma unidade numa reta de taxa $a$, a variação vertical é $a$. Um quarto de volta no sentido anti-horário troca o avanço horizontal pelo vertical e o deslocamento vertical por um avanço horizontal de sinal oposto. Assim o passo $(1,a)$ vira $(-a,1)$. Para $a\ne0$, a taxa da perpendicular é $1/(-a)=-1/a$.

Uma perpendicular a $y=2x-1$ que passe por $(4,3)$ tem taxa $-1/2$. A partir do ponto conhecido, a variação vertical é $y-3$ e a horizontal é $x-4$. Então $y-3=-(x-4)/2$, isto é, $y=5-x/2$. Se a reta original fosse horizontal, a perpendicular pelo mesmo ponto seria a vertical $x=4$. Nesse caso não há taxa finita.

:::tente
É possível descrever a reta que passa por $(2,-1)$ e $(2,4)$ como gráfico de $f(x)=ax+b$?
:::resposta
Não. Essa reta é vertical, de equação $x=2$. Uma mesma entrada teria duas alturas diferentes, e o cálculo da taxa exigiria dividir $4-(-1)$ por $2-2=0$.
:::
