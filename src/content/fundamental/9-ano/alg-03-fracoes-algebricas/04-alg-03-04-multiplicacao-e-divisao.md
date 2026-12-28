---
id: alg-03-fracoes-algebricas-alg-03-04
topicId: alg-03-fracoes-algebricas
title: Multiplicação e divisão
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: Produto, divisão e valores proibidos pelo inverso da segunda fração.
status: ready
goals:
  - Identificar as entradas que anulam o divisor
  - Reduzir o produto pelo inverso sem perder restrições
prerequisites:
tags:
  - alg-03-04
canonicalIds:
  - ALG.03.04
---
O produto de $A/B$ e $C/D$, com $B,D\ne0$, é $AC/(BD)$. De fato, multiplicar o produto por $BD$ devolve $AC$. Para dividir por $C/D$, exige-se ainda $C\ne0$, pois seu inverso $D/C$ precisa existir. Multiplicar por esse inverso desfaz a multiplicação pelo divisor.

## A restrição que desaparece da escrita

Em $\frac{x}{x-2}\div\frac{x+1}{x-2}$, exclua primeiro $x=2$. Exclua também $x=-1$, que anularia o divisor. Inverta apenas a segunda fração. O produto $\frac{x}{x-2}\cdot\frac{x-2}{x+1}$ dá $\frac{x}{x+1}$ no domínio indicado.

Em $x=2$, o resultado simplificado teria valor $2/3$, embora as duas frações de partida sejam indefinidas. Em $x=0$, o dividendo é zero e a divisão é válida.
