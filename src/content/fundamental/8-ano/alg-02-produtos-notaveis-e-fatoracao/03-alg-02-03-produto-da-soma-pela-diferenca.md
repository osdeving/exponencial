---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-03
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Produto da soma pela diferença
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Produtos de dois números à mesma distância de um valor central.
status: ready
goals:
  - Identificar termos cruzados que se anulam
  - Calcular um produto usando a média dos fatores
prerequisites:
tags:
  - alg-02-03
canonicalIds:
  - ALG.02.03
---
Os fatores $47$ e $53$ diferem de $50$ em três unidades, para menos e para mais. Distribuindo em $(50-3)(50+3)$, os termos $150$ e $-150$ se anulam. Resta $2500-9=2491$.

Para quaisquer reais $a,b$, a comutatividade da multiplicação dá $ba=ab$. Assim,

$$

(a+b)(a-b)=a^2-ab+ba-b^2=a^2-b^2.

$$

## Multiplicar usando o ponto médio

Em $24\cdot36$, a média é $(24+36)/2=30$ e a distância de cada fator à média é $6$. Logo $24\cdot36=30^2-6^2=864$. O método vale inclusive quando a média é fracionária.

Em $(x+2)(x-3)$ os termos cruzados são $2x$ e $-3x$. Fica $x^2-x-6$. Ter sinais contrários não basta para que as parcelas se anulem.
