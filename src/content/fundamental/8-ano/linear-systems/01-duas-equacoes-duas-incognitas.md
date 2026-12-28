---
id: systems-intro
topicId: linear-systems
title: Duas Equações e Duas Incógnitas
difficulty: Médio
estimatedMinutes: 16
order: 1
summary: Interseção dos conjuntos de soluções de duas equações.
status: ready
goals:
  - Interpretar solução de sistema
  - Relacionar pares ordenados
  - Ler problemas com duas incógnitas
prerequisites:
tags:
canonicalIds:
  - ALG.05.01
  - ALG.05.05
  - ALG.05.06
---
A igualdade $x+y=7$ aceita $(1,6)$, $(2,5)$ e todos os pares $(t,7-t)$ com $t$ real. Exigir também $x-y=1$ significa conservar apenas os pares comuns às duas equações. Cada equação representa uma reta no plano.

## Quantos pares são possíveis

Somando as igualdades, os termos em $y$ se anulam. Resulta $2x=8$, logo $x=4$. Da primeira equação vem $y=3$. Como $4-3=1$, o par $(4,3)$ satisfaz ambas. A soma já forçou o valor de $x$ e a primeira igualdade fixou $y$. Portanto não há outro par.

Se a segunda condição fosse $2x+2y=14$, ela repetiria a primeira e teríamos infinitas soluções. Com $2x+2y=15$, as retas seriam paralelas distintas e não haveria solução.

## O significado de uma solução comum

Podemos resolver o primeiro sistema tomando $x$ como entrada e calculando as duas respostas propostas para $y$. Pela primeira equação, $y=7-x$. Pela segunda, $y=x-1$. É preciso que ambas forneçam o mesmo valor.

| $x$ | $7-x$ | $x-1$ |
|---|---|---|
| 2 | 5 | 1 |
| 3 | 4 | 2 |
| 4 | 3 | 3 |
| 5 | 2 | 4 |

Cada vez que $x$ aumenta uma unidade, a primeira resposta cai uma unidade e a outra sobe uma. As respostas se aproximam até coincidir e depois se afastam. No plano, as colunas descrevem as alturas de dois pontos situados sobre a mesma vertical. A coincidência ocorre no ponto em que as retas se cruzam.

A tabela sozinha cobriu apenas quatro entradas. Para justificar a unicidade entre todos os reais, compare as alturas diretamente. Sua diferença é $(7-x)-(x-1)=8-2x$. Para $x<4$, a diferença é positiva. Para $x>4$ é negativa. Somente em $x=4$ as alturas coincidem.

:::tente
Se conservarmos $x+y=7$ e trocarmos a segunda equação por $x-y=2$, qual será a solução? Existe solução em inteiros?
:::resposta
A soma dá $2x=9$, isto é, $x=9/2$. Então $y=7-9/2=5/2$. O único par real tem coordenadas fracionárias. Uma tabela de entradas inteiras não o encontraria.
:::

## Ler as soluções no desenho

Para desenhar $y=x+1$, podemos marcar $(0,1)$ e $(2,3)$. Já para $y=3-x$ servem $(0,3)$ e $(2,1)$. Em cada desenho abaixo, os quadradinhos têm lado de uma unidade. As linhas do primeiro quadro se encontram onde a entrada vale um e a altura vale dois.

![À esquerda, as retas y igual a x mais um e y igual a três menos x cruzam-se em (1, 2). À direita, as retas y igual a x mais um e y igual a x menos um são paralelas.](/content-assets/fundamental/familias-sistemas.svg)

No primeiro caso podemos confirmar a leitura resolvendo $x+1=3-x$. A conta dá $2x=2$, portanto $x=1$ e $y=2$. Uma substituição em cada equação confirma que o par funciona, mesmo que as linhas traçadas à mão fiquem um pouco imprecisas.

No segundo quadro, para cada abscissa, a reta $y=x+1$ está duas unidades acima de $y=x-1$. A afirmação é válida também fora da janela desenhada, pois $(x+1)-(x-1)=2$ para todo real $x$. Por isso não existe par comum. Se substituíssemos a segunda equação por $2y=2x+2$, ela descreveria a mesma reta que a primeira. Todo par $(t,t+1)$ resolveria o sistema.

:::tente
No primeiro quadro, troque a reta descendente por $y=2-x$. Onde está o encontro com $y=x+1$? Como marcá-lo entre as linhas da malha?
:::resposta
Igualamos as alturas, $2-x=x+1$. Logo $x=1/2$ e $y=3/2$. O encontro fica no meio do intervalo horizontal de zero a um e no meio do vertical de um a dois. A malha orienta a posição sem restringir as soluções a coordenadas inteiras.
:::
