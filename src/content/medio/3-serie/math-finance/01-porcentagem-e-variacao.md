---
id: finance-review
topicId: math-finance
title: Porcentagem e Variação Percentual
difficulty: Médio
estimatedMinutes: 16
order: 1
summary: Identificar a base de uma variação percentual.
status: ready
goals:
  - Identificar a base de uma variação percentual
prerequisites:
tags:
canonicalIds:
  - NUM.09.01
  - NUM.09.02
  - NUM.09.03
  - NUM.09.04
  - NUM.09.05
---
## A base de uma porcentagem

Uma passagem passou de 40 para 50 reais. O acréscimo de 10 reais corresponde a um quarto dos 40 iniciais. No sentido inverso, de 50 para 40, os mesmos 10 reais representam um quinto do preço de partida. A primeira mudança é um aumento de 25% e a segunda, um desconto de 20%.

Ler a expressão “por cento” como uma divisão por 100 ajuda a identificar o todo. Se $p$ reais de aumento correspondem a cada 100 reais do preço inicial, cada real recebe $p/100$ de aumento.

Uma variação de $p$ por cento do valor inicial $V$ acrescenta $Vp/100$. O total passa a $V(1+p/100)$. Para uma queda, tome $p$ negativo. Para recuperar a taxa a partir de $V$ e do novo valor $W$, divida a diferença por $V\ne0$.

Em variações sucessivas cada fator atua sobre o resultado anterior. Daí a multiplicação dos fatores.

## Exemplo resolvido

Um preço de 80 sobe 25% e depois cai 20%. O primeiro fator é $1{,}25$, que leva 80 a 100. O segundo é $0{,}8$, que leva 100 a 80. As taxas diferem porque os valores de referência mudaram.

Uma taxa que passa de 10% para 12% sobe dois pontos percentuais. Em relação à taxa anterior, a alta é $2/10=20\%$.

## A conta de trás para a frente

Uma mochila custa 144 reais depois de um desconto de 20%. O preço anunciado representa 80% do preço antigo $V$. Então $0{,}8V=144$ e $V=144/0{,}8=180$. Acrescentar 20% a 144 daria $172{,}80$, pois o acréscimo teria sido calculado sobre uma base menor.

De forma geral, uma queda de fração $d$, com $0\le d<1$, deixa o fator $1-d$. Para voltar ao valor inicial positivo, precisamos multiplicar pelo inverso $1/(1-d)$. A fração de aumento é o que excede a unidade,

$$
\frac1{1-d}-1=\frac{d}{1-d}.
$$

Após uma queda de 50%, o aumento necessário é de $0{,}5/0{,}5=1$, ou 100%. Após uma queda de 100%, a nova base é zero. Nenhum aumento percentual finito sobre zero recupera o preço antigo.

:::tente
Uma loja oferece dois descontos sucessivos de 10% e 15%. Quanto economizamos em uma compra de 200 reais? Trocar a ordem dos descontos faz diferença?
:::resposta
Pagamos $200\cdot0{,}90\cdot0{,}85=153$ reais e economizamos 47, ou $47/200=23{,}5\%$. A ordem dos fatores não altera o produto. O segundo desconto incide sobre o preço já reduzido.
:::
