---
id: set-02-teoria-elementar-dos-conjuntos-set-02-13
topicId: set-02-teoria-elementar-dos-conjuntos
title: Partição de conjuntos
difficulty: Médio
estimatedMinutes: 12
order: 13
summary: Verificar cobertura e disjunção numa partição.
status: ready
goals:
  - Verificar cobertura e disjunção numa partição
prerequisites:
tags:
  - set-02-13
  - opcional
canonicalIds:
  - SET.02.13
---
# Partição de conjuntos

Uma partição de $A$ é uma família de blocos não vazios cuja união é $A$ e que são dois a dois disjuntos. Em outras palavras, cada elemento de $A$ recebe exatamente uma classificação.

## Exemplo resolvido

De 0 a 7, separar pelo resto da divisão por 3 produz $\{0,3,6\}$, $\{1,4,7\}$ e $\{2,5\}$. Todo inteiro da lista tem um resto, e o resto é único. Isso prova cobertura e disjunção sem testar par por par.

Separar em “múltiplos de 2” e “múltiplos de 3” falha duas vezes. O 6 fica nos dois blocos e o 5 não fica em nenhum.
