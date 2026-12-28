---
id: set-02-teoria-elementar-dos-conjuntos-set-02-10
topicId: set-02-teoria-elementar-dos-conjuntos
title: Complementar
difficulty: Médio
estimatedMinutes: 12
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
