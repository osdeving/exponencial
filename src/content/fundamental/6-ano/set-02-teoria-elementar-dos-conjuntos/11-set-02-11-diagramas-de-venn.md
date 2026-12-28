---
id: set-02-teoria-elementar-dos-conjuntos-set-02-11
topicId: set-02-teoria-elementar-dos-conjuntos
title: Diagramas de Venn
difficulty: Médio
estimatedMinutes: 17
order: 11
summary: Distribuir leitores e alunos por dois ou três conjuntos e distinguir quem pertence a pelo menos dois de quem pertence a exatamente dois.
status: ready
goals:
  - Preencher as regiões de um diagrama a partir das interseções
prerequisites:
tags:
  - set-02-11
canonicalIds:
  - SET.02.11
---
# Diagramas de Venn

Num diagrama de Venn para dois conjuntos, as quatro regiões correspondem às respostas sim ou não a dois testes. Um elemento cai em exatamente uma delas. Os totais dos conjuntos incluem a parte comum.

## Exemplo resolvido

Em 30 pessoas, 18 leem ficção, 12 leem poesia e 5 leem ambas. Comece pela região comum, 5. Restam $18-5=13$ só de ficção e $12-5=7$ só de poesia. Cobrem $13+5+7=25$ pessoas. Sobram 5 fora dos dois grupos.

Somar 18 e 12 contaria cada um dos cinco leitores em comum duas vezes. A área desenhada também não determina a quantidade de pessoas.

![Diagrama dos 30 leitores. Só ficção, 13. Só poesia, 7. Ambos, 5. Nenhum, 5.](/content-assets/fundamental/venn-leitura.svg)

O retângulo representa a turma inteira, inclusive quem não lê nenhum desses gêneros. Para ler o total de ficção, percorra o círculo da esquerda inteiro. Você encontra $13+5$. Para ler o total de poesia, percorra o da direita e obtenha $5+7$. O número 5 do canto direito está dentro do retângulo, mas fora dos dois círculos.

:::tente
Se escolhermos alguém que não lê poesia, de quantas pessoas poderemos escolher? Dessas, quantas leem ficção?
:::resposta
Excluímos o círculo inteiro de poesia. Sobram 13 pessoas que leem só ficção e 5 que não leem nenhum dos gêneros. Há 18 escolhas, das quais 13 leem ficção.
:::

## Três conjuntos e oito regiões

Em uma turma de 40 alunos, houve 18 inscrições na oficina $A$, 16 na $B$ e 12 na $C$. A secretaria contou 7 alunos em $A$ e $B$, 5 em $A$ e $C$, 6 em $B$ e $C$. Três frequentam as três oficinas. Os totais de cada par **incluem** esses três.

Esboce três círculos que se cruzem dois a dois e deixem uma região central comum. Há dois resultados possíveis para cada teste de inscrição. Como são três testes, o desenho deve permitir $2\cdot2\cdot2=8$ respostas, contando a região externa.

Começamos com 3 na região central. Dos 7 alunos de $A\cap B$, sobram $7-3=4$ só nessas duas. Da mesma maneira ficam $5-3=2$ só em $A$ e $C$, e $6-3=3$ só em $B$ e $C$.

Já conhecemos três regiões dentro de $A$. Elas somam $4+2+3=9$, logo $18-9=9$ alunos frequentam só $A$. Para $B$ sobram $16-4-3-3=6$. Para $C$ sobram $12-2-3-3=4$. Somando as sete regiões ocupadas obtemos 31 pessoas distintas. Nove ficaram fora das oficinas.

![Diagrama de três oficinas. Apenas A, B e C têm respectivamente 9, 6 e 4 alunos. Apenas AB, AC e BC têm 4, 2 e 3. Três alunos fazem as três oficinas e nove nenhuma.](/content-assets/fundamental/venn-oficinas.svg)

:::tente
Quantos alunos fizeram exatamente duas oficinas? Quantos fizeram pelo menos duas? Explique por que somar 7, 5 e 6 não responde a nenhuma das perguntas.
:::resposta
As três regiões de exatamente duas oficinas dão $4+2+3=9$. Para contar pelo menos duas, incluímos também os três do centro e chegamos a 12. A soma $7+5+6=18$ incluiu cada aluno do centro uma vez por par, ou seja, três vezes.
:::
