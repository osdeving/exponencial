---
id: set-02-teoria-elementar-dos-conjuntos-set-02-12
topicId: set-02-teoria-elementar-dos-conjuntos
title: Cardinalidade finita
difficulty: Médio
estimatedMinutes: 12
order: 12
summary: Contar uma união finita sem duplicatas.
status: ready
goals:
  - Contar uma união finita sem duplicatas
prerequisites:
tags:
  - set-02-12
canonicalIds:
  - SET.02.12
---
# Cardinalidade finita

A cardinalidade $\lvert A\rvert$ de um conjunto finito é seu número de elementos. Contá-los consiste em emparelhar cada um exatamente uma vez com um índice de 1 a $n$. Ao vazio corresponde 0.

Na soma dos tamanhos de $A$ e $B$, as entradas comuns aparecem duas vezes. Para contar a união basta subtrair uma cópia da interseção.

## Exemplo resolvido

De 1 até 30 há 15 múltiplos de 2 e 10 múltiplos de 3. Os comuns são os 5 múltiplos de 6. Logo há $15+10-5=20$ inteiros divisíveis por 2 ou por 3.

Ter a mesma cardinalidade não implica igualdade. Os pares e os ímpares de 1 a 10 têm cinco entradas cada e nenhuma em comum.
