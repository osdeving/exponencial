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
## Em que momento a ordem deixa de importar?

Ana, Bia e Caio se candidataram a duas vagas. Se os escolhidos vão desempenhar funções diferentes, podemos listar as possibilidades indicando primeiro o nome de quem assume a primeira função.

| Primeira função | Segunda função |
| --- | --- |
| Ana | Bia ou Caio |
| Bia | Ana ou Caio |
| Caio | Ana ou Bia |

Há seis distribuições. Agora suponha que as duas vagas sejam idênticas. Ana com Bia aparece na primeira e na segunda linha. O mesmo ocorre com cada par. A lista contém o dobro do que precisamos contar.

Para ordenar $n$ pessoas distintas, a primeira posição tem $n$ escolhas, a segunda $n-1$ e assim por diante. O produto é $n!$. Por convenção $0!=1$, pois existe uma única lista vazia.

Preencher só $k$ posições sem repetição dá $n!/(n-k)!$ arranjos. Se interessa apenas o grupo, cada grupo apareceu $k!$ vezes. Dividir por esse fator dá $\binom nk=n!/[k!(n-k)!]$, para $0\le k\le n$.

## Exemplo resolvido

Entre seis pessoas, escolher presidente e vice dá $6\cdot5=30$ duplas ordenadas. Para uma comissão sem cargos, Ana e Bia representam a mesma dupla que Bia e Ana. Cada comissão aparece duas vezes e há $30/2=15$.

Em uma palavra com letras repetidas há outra duplicação. Em ARARA, permutar os três A ou os dois R não altera a palavra. Há $5!/(3!2!)=10$ ordens distintas.

## Como saber por quanto dividir

Escolha três alunos de uma turma de dez para visitar uma feira. A lista ordenada teria $10\cdot9\cdot8=720$ possibilidades. Para um grupo já escolhido, cada um dos três pode aparecer primeiro. Restam duas opções para o segundo lugar e uma para o terceiro. Cada grupo aparece $3\cdot2\cdot1=6$ vezes, e temos $720/6=120$ grupos.

Se um dos três for o responsável por levar o material, passamos a ter $120\cdot3=360$ escolhas. Também poderíamos escolher primeiro o responsável, de dez maneiras, e selecionar entre os nove restantes os dois colegas sem cargo. Isso dá $10\binom92=10\cdot36=360$. As duas contagens chegam ao mesmo resultado porque cada grupo com seu responsável determina uma única escolha em cada procedimento.

:::tente
Quantas maneiras há de escolher sete entre os dez alunos, sem distinguir funções? Use a contagem do grupo de três.
:::resposta
Cada grupo de sete determina exatamente os três que ficaram de fora e vice-versa. São 120 escolhas. A mesma correspondência prova $\binom nk=\binom n{n-k}$ para inteiros $0\le k\le n$.
:::
