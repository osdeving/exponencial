---
id: set-02-teoria-elementar-dos-conjuntos-set-02-01
topicId: set-02-teoria-elementar-dos-conjuntos
title: Noção de conjunto
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Decidir quais objetos pertencem a uma coleção.
status: ready
goals:
  - Decidir quais objetos pertencem a uma coleção
prerequisites:
tags:
  - set-02-01
canonicalIds:
  - SET.02.01
---
# Noção de conjunto

Uma lista de acessos registrou os usuários Ana, Bia e Ana. Para saber **quem** entrou, usamos o conjunto $\{\text{Ana},\text{Bia}\}$. Para saber **quantas vezes** cada um entrou, essa informação já não basta.

Um conjunto é determinado por seus elementos. Repetições e ordem de escrita não criam novos elementos.

## Exemplo resolvido

Nos lançamentos $2,5,2,6,5$, os resultados distintos formam $A=\{2,5,6\}$. Reordenar os dados mantém as respostas a todas as perguntas da forma “esse valor ocorreu?”. Daí a igualdade com $\{6,2,5\}$.

Contar apenas três lançamentos confundiria resultados distintos com ocorrências.

## Qual pergunta identifica um elemento?

Compare as coleções “os divisores positivos de 12” e “os números pequenos”. Para decidir se 4 entra na primeira, fazemos a conta $12=4\cdot3$. Para saber se 5 entra, observamos que $12=5\cdot2+2$. O resto descarta o 5. Já na segunda descrição falta saber o que significa “pequeno”. Fixar, por exemplo, “inteiros de 1 a 9” resolve a ambiguidade.

A descrição precisa também funciona quando não dá para encerrar uma lista. O conjunto dos pares naturais tem infinitos elementos. Se alguém apresentasse uma lista finita de todos eles, somar 2 ao maior da lista produziria outro par natural ainda maior. Mesmo sem a lista completa, sabemos decidir se 128 pertence ao conjunto.

## Escolher o que se considera igual

Num relatório, “Ana” pode representar um nome ou uma conta. Duas contas de identificadores diferentes podem ter o mesmo nome. Se registramos os identificadores, o conjunto terá duas entradas. Se registramos os nomes, apenas uma. A regra de ignorar repetições precisa de uma escolha anterior sobre quais objetos serão comparados.

Isso explica por que reunir os nomes dos arquivos de duas pastas pode perder informação. Um arquivo chamado “aula” em cada pasta aparece uma única vez nesse conjunto. Registrar junto ao nome o caminho completo permite distinguir os dois.

:::tente
Uma turma obteve as notas $6,6,7,9$. Alguém guardou apenas o conjunto de notas e o tamanho da turma. É possível recuperar a média?
:::resposta
A soma original é 28 e a média é 7. Outra turma de quatro pessoas com notas $6,7,9,9$ tem o mesmo conjunto e média $31/4$. O dado perdido é a quantidade de ocorrências de cada nota.
:::
