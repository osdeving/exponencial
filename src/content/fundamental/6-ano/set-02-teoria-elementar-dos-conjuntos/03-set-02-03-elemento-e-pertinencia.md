---
id: set-02-teoria-elementar-dos-conjuntos-set-02-03
topicId: set-02-teoria-elementar-dos-conjuntos
title: Elemento e pertinência
difficulty: Médio
estimatedMinutes: 13
order: 3
summary: Reconhecer o objeto à esquerda do símbolo de pertinência.
status: ready
goals:
  - Reconhecer o objeto à esquerda do símbolo de pertinência
prerequisites:
tags:
  - set-02-03
canonicalIds:
  - SET.02.03
---
# Elemento e pertinência

$x\in A$ significa que $x$ é um dos elementos de $A$. A escrita $x\notin A$ nega essa relação. Um elemento pode ser ele próprio um conjunto.

## Exemplo resolvido

Em $A=\{1,\{2\},3\}$, as três entradas são 1, o conjunto unitário $\{2\}$ e 3. Portanto $\{2\}\in A$ e $2\notin A$. Abrir as chaves internas mudaria a coleção.

A pertinência não é transitiva. Temos $2\in\{2\}$ e $\{2\}\in A$ sem que $2\in A$.

## Uma turma de duplas

Numa atividade, cada dupla é identificada pelo conjunto dos números dos seus integrantes. Na primeira rodada foram formadas as duplas $\{1,4\}$ e $\{2,3\}$. O registro da rodada é

$$
R=\big\{\{1,4\},\{2,3\}\big\}.
$$

Para decidir se $\{4,1\}\in R$, verificamos se uma das duas duplas tem exatamente os mesmos participantes. A resposta é afirmativa porque a ordem dos integrantes não altera uma dupla. Já $1\notin R$. O estudante 1 pertence a uma das duplas registradas. A pergunta sobre sua participação pode ser escrita como “existe $D\in R$ tal que $1\in D$”.

Agora imagine que o estudante 5 fique sem parceiro e seja cadastrado como grupo individual. O registro passa a ter como terceira entrada $\{5\}$. Manter as chaves permite aplicar a mesma pergunta a qualquer grupo, tenha ele uma ou duas pessoas.

## A notação também pode ocultar uma igualdade

Se $B=\{1/2,1,2\}$, temos $3/6\in B$, pois a simplificação dá $1/2$. Um programa que comparasse apenas os caracteres “3/6” e “1/2” chegaria a outra resposta. No conjunto considerado, cada entrada é um número racional. Para testar pertinência precisamos da igualdade de racionais.

:::tente
Tome $C=\{2,\{2\},\{2,3\}\}$. Quais dos objetos $2$, $3$, $\{2\}$ e $\{3,2\}$ pertencem a $C$? Quantos elementos tem $C$?
:::resposta
Pertencem $2$, $\{2\}$ e $\{3,2\}$. O último coincide com $\{2,3\}$. O número 3 só aparece dentro desse par. As três entradas externas são distintas.
:::
