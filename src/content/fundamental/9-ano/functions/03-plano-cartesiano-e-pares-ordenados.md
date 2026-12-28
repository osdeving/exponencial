---
id: functions-cartesian
topicId: functions
title: Plano Cartesiano e Pares Ordenados
difficulty: Médio
estimatedMinutes: 17
order: 3
summary: Ordem das coordenadas, eixos e leitura de um gráfico.
status: ready
goals:
  - Localizar pontos
  - Ler eixos
  - Relacionar tabela e gráfico
prerequisites:
tags:
canonicalIds:
  - FUN.01.04
---
No plano cartesiano, a origem é o encontro de dois eixos perpendiculares. O primeiro número de $(x,y)$ indica a posição horizontal, o segundo a vertical. Assim, para marcar $(-2,3)$, parta da origem, siga duas unidades à esquerda e três para cima. O ponto $(3,-2)$ fica em outro quadrante.

Dois pares são iguais precisamente quando coincidem nas duas coordenadas. Fixar só a primeira, por exemplo $x=2$, deixa livres todos os pontos de uma reta vertical.

## Da tabela aos pontos

O gráfico de uma função $f$ contém os pares $(x,f(x))$ para cada $x$ de seu domínio. Tomando $f(x)=2x-1$ para $x\in\{-1,0,2\}$, as saídas são $-3,-1,3$. Marque $(-1,-3)$, $(0,-1)$ e $(2,3)$.

Ligar esses três pontos acrescentaria entradas proibidas, como $x=1$. Se o domínio fosse todo o conjunto dos reais, a mesma fórmula descreveria a reta inteira.

## Eixos, quadrantes e deslocamentos

Chamamos $x$ de **abscissa** e $y$ de **ordenada**. À direita da origem as abscissas são positivas. Acima dela as ordenadas são positivas. Assim se distinguem as quatro regiões abertas do plano, os quadrantes, numerados no sentido contrário ao dos ponteiros do relógio.

| Quadrante | Sinais de $(x,y)$ | Um ponto |
| --- | --- | --- |
| I | $(+,+)$ | $(2,3)$ |
| II | $(-,+)$ | $(-2,3)$ |
| III | $(-,-)$ | $(-2,-3)$ |
| IV | $(+,-)$ | $(2,-3)$ |

Um ponto de um eixo fica na fronteira entre regiões e não pertence a nenhum quadrante. Em $(0,5)$, a abscissa nula indica que o ponto está no eixo **vertical**.

Para ir de $A=(-2,3)$ a $B=(3,-2)$, precisamos andar $3-(-2)=5$ unidades para a direita e $-2-3=-5$ na direção vertical, isto é, cinco para baixo. Subtraímos a coordenada inicial da final porque procuramos o número que, somado à inicial, produz a final.

## O teste da reta vertical

Imagine traçar a vertical $x=2$ sobre um desenho. Se ela o corta em $(2,1)$ e $(2,4)$, o desenho atribui duas alturas a uma só entrada. Falha a condição que define uma função de $x$. Para cada entrada do domínio declarado deve haver exatamente um encontro.

:::tente
O desenho dos pontos $(1,4)$ e $(3,4)$ pode representar uma função com domínio $\{1,3\}$?
:::resposta
Sim. As duas entradas têm a mesma altura, mas cada vertical correspondente a uma entrada encontra um único ponto. A dificuldade apareceria se tentássemos recuperar a entrada a partir da altura.
:::
