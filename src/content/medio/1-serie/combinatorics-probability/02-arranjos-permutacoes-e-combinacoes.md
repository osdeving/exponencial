---
id: combinatorics-arrangements
topicId: combinatorics-probability
title: Arranjos, Permutações e Combinações
difficulty: Difícil
estimatedMinutes: 21
order: 2
summary: Reconhecer quando a ordem distingue resultados.
status: ready
goals:
  - Reconhecer quando a ordem distingue resultados
prerequisites:
tags:
canonicalIds:
  - DAT.03.04
  - DAT.03.05
  - DAT.03.06
  - DAT.03.07
---
# Arranjos, Permutações e Combinações

Para ordenar $n$ pessoas distintas, a primeira posição tem $n$ escolhas, a segunda $n-1$ e assim por diante. O produto é $n!$. Por convenção $0!=1$, pois existe uma única lista vazia.

Preencher só $k$ posições sem repetição dá $n!/(n-k)!$ arranjos. Se interessa apenas o grupo, cada grupo apareceu $k!$ vezes. Dividir por esse fator dá $\binom nk=n!/[k!(n-k)!]$, para $0\le k\le n$.

## Exemplo resolvido

Entre seis pessoas, escolher presidente e vice dá $6\cdot5=30$ duplas ordenadas. Para uma comissão sem cargos, Ana e Bia representam a mesma dupla que Bia e Ana. Cada comissão aparece duas vezes e há $30/2=15$.

Em uma palavra com letras repetidas há outra duplicação. Em ARARA, permutar os três A ou os dois R não altera a palavra. Há $5!/(3!2!)=10$ ordens distintas.
