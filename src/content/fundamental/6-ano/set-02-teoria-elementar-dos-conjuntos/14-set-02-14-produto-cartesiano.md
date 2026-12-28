---
id: set-02-teoria-elementar-dos-conjuntos-set-02-14
topicId: set-02-teoria-elementar-dos-conjuntos
title: Produto cartesiano
difficulty: Médio
estimatedMinutes: 14
order: 14
summary: Formar pares com a primeira coordenada e a segunda bem determinadas.
status: ready
goals:
  - Formar pares com a primeira coordenada e a segunda bem determinadas
prerequisites:
tags:
  - set-02-14
canonicalIds:
  - SET.02.14
---
# Produto cartesiano

O produto cartesiano $A\times B$ reúne os pares ordenados $(a,b)$ com $a\in A$ e $b\in B$. Cada escolha do primeiro termo permite todas as escolhas do segundo. Se os conjuntos são finitos, obtemos $\lvert A\rvert\lvert B\rvert$ pares.

## Exemplo resolvido

Para $A=\{0,1\}$ e $B=\{u,v\}$, começar com 0 dá $(0,u),(0,v)$. Começar com 1 dá $(1,u),(1,v)$. Não há coincidência entre as linhas, pois começam com valores diferentes.

O produto descreve as entradas possíveis de uma função de dois argumentos. Ainda não se escolheu o que fazer com cada par.

## Duas entradas, uma saída

Tome $S=\{0,1\}$. Uma função que recebe dois elementos de $S$ precisa tratar as quatro entradas de $S\times S$. Para definir uma operação interna em $S$, a cada par deve corresponder exatamente uma saída em $S$.

| Entrada | Soma inteira | Maior das entradas |
| --- | --- | --- |
| $(0,0)$ | $0$ | $0$ |
| $(0,1)$ | $1$ | $1$ |
| $(1,0)$ | $1$ | $1$ |
| $(1,1)$ | $2$ | $1$ |

A última linha distingue as duas regras. Tomar o maior elemento define uma operação interna, pois a saída é uma das duas entradas. Somar como inteiros pode sair de $S$. Se adotarmos os inteiros como conjunto de saídas, a soma passa a definir uma função $S\times S\to\mathbb Z$ perfeitamente válida.

Também poderíamos definir outra operação, tomar o resto da soma na divisão por dois. Agora a última linha dá zero. É o caso de um programa cujo resultado registra se exatamente um dos dois sinais está ativo.

## Trocar os conjuntos de lugar

Os produtos $A\times B$ e $B\times A$ têm o mesmo número de pares quando os conjuntos são finitos. Para cada $(a,b)$ podemos produzir $(b,a)$ e a mesma troca desfaz o procedimento. Isso não garante que os produtos contenham os mesmos pares. Com $A=\{1,2\}$ e $B=\{3\}$, o par $(1,3)$ pertence só ao primeiro.

:::tente
Quantas operações internas diferentes podemos definir num conjunto de dois elementos? E quantas delas dão a mesma resposta quando se troca a ordem das entradas?
:::resposta
Há quatro pares e duas escolhas independentes de saída para cada um, portanto $2^4=16$ operações. Para a resposta não depender da ordem, as duas linhas $(0,1)$ e $(1,0)$ devem concordar. Restam três escolhas independentes entre duas saídas, logo $2^3=8$.
:::
