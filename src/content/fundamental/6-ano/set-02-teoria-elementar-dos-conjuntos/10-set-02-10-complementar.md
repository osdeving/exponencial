---
id: set-02-teoria-elementar-dos-conjuntos-set-02-10
topicId: set-02-teoria-elementar-dos-conjuntos
title: Complementar
difficulty: Médio
estimatedMinutes: 13
order: 10
summary: Calcular complementos e justificar as leis de De Morgan.
status: ready
goals:
  - Calcular complementos e justificar as leis de De Morgan
prerequisites:
tags:
  - set-02-10
canonicalIds:
  - SET.02.10
---
# Complementar

Fixado um universo $U$ e $A\subseteq U$, o complementar é $A^c=U\setminus A$. Tomar o complementar duas vezes recupera $A$, pois cada teste de pertinência é negado duas vezes.

## Exemplo resolvido

Em $U=\{1,2,3,4\}$, tome $A=\{1,2\}$ e $B=\{2,3\}$. Fora da união só resta 4. Os complementos são $\{3,4\}$ e $\{1,4\}$, cuja interseção é $\{4\}$.

Em geral, ficar fora da união exige ficar fora de ambas as partes, daí $(A\cup B)^c=A^c\cap B^c$.

Para ficar fora da interseção, basta faltar em uma parte. Assim $(A\cap B)^c=A^c\cup B^c$.

## A condição esquecida no filtro

Uma escola quer os nomes de alunos que não fizeram uma prova. Se $U$ contém todos os matriculados na escola e $A$ os que fizeram a prova, $A^c$ inclui até quem pertence a outras turmas. Para avisar apenas os ausentes de uma turma $T$, precisamos restringir o universo a $T$ ou calcular $T\cap A^c$. Nos dois casos obtemos $T\setminus A$.

Ao fixar $U$ dividimos seus elementos entre os que pertencem a $A$ e os que não pertencem. Todo elemento cai em algum lado e nenhum cai nos dois. Isso explica simultaneamente $A\cup A^c=U$ e $A\cap A^c=\varnothing$. Como nada pertence ao vazio e tudo em discussão pertence ao universo, $\varnothing^c=U$ e $U^c=\varnothing$.

## A inclusão muda de sentido

Se $A$ é o conjunto de quem entregou os dois trabalhos e $B$ o de quem entregou pelo menos um, então $A\subseteq B$. Quem ficou fora de $B$ certamente ficou fora de $A$. Portanto $B^c\subseteq A^c$.

Em geral, dado $x\notin B$, supor que $x\in A$ implicaria $x\in B$ pela inclusão inicial. Essa contradição prova $x\notin A$. O argumento depende de tomar os dois complementares em um mesmo universo.

:::tente
No universo dos reais, encontre o complementar de $[-2,5)$. Refaça no universo $U=\{0,1,2,3,4,5,6\}$, tomando como conjunto inicial os elementos de $U$ que satisfazem o mesmo intervalo.
:::resposta
Nos reais ficam os valores com $x<-2$ ou $x\ge5$. O 5 entra porque o intervalo o excluía. No universo finito o conjunto inicial é $\{0,1,2,3,4\}$ e seu complementar é $\{5,6\}$.
:::
