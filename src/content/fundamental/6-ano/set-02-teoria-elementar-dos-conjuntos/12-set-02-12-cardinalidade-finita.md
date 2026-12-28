---
id: set-02-teoria-elementar-dos-conjuntos-set-02-12
topicId: set-02-teoria-elementar-dos-conjuntos
title: Cardinalidade finita
difficulty: Médio
estimatedMinutes: 16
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

## Contar três listas sem repetir ninguém

Suponha três conjuntos finitos $A,B,C$. Comece somando seus tamanhos. Um elemento que aparece em apenas uma lista recebeu uma marca. Quem está em duas recebeu duas. Quem está nas três recebeu três. Ao subtrairmos os tamanhos das três interseções de pares, o segundo tipo fica com uma marca, como queríamos.

O terceiro tipo, porém, acaba sem marca. Cada elemento comum aos três apareceu nos pares $AB, AC, BC$. Perdemos suas três marcas. Por isso devolvemos uma cópia da interseção tripla. Essa contagem se chama **princípio da inclusão e exclusão**.

$$
\begin{aligned}
\lvert A\cup B\cup C\rvert
&=\lvert A\rvert+\lvert B\rvert+\lvert C\rvert\\
&\quad-\lvert A\cap B\rvert-\lvert A\cap C\rvert\\
&\quad-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert.
\end{aligned}
$$

No exemplo das oficinas, a conta dá $18+16+12-7-5-6+3=31$, o mesmo total obtido somando as sete regiões internas do diagrama.

:::tente
Em uma equipe de 20 pessoas, 14 conhecem a linguagem A e 13 conhecem a linguagem B. Qual é o menor número possível de pessoas que conhecem ambas? Mostre que o mínimo é atingível.
:::resposta
A união tem no máximo 20 pessoas, por isso a interseção tem no mínimo $14+13-20=7$. Podemos escolher 7 que conhecem ambas, 7 que conhecem só A e 6 que conhecem só B. As três regiões somam 20 e verificam os totais do problema.
:::

## Uma ressalva quando a lista é infinita

Dois conjuntos têm a mesma cardinalidade quando é possível emparelhar seus elementos sem repetições nem sobras de nenhum lado. No caso finito, retirar um elemento diminui a contagem em um. Seria arriscado estender essa conclusão sem exame.

Emparelhe cada natural $n$ ao par $2n$. Naturais diferentes dão pares diferentes, pois podemos desfazer a multiplicação por 2. Todo par natural surge, pois tem a forma $2k$ para algum natural $k$. Assim os naturais e seus pares têm a mesma cardinalidade, embora o segundo conjunto não contenha nenhum ímpar.
