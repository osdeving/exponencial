---
id: set-02-teoria-elementar-dos-conjuntos-set-02-05
topicId: set-02-teoria-elementar-dos-conjuntos
title: Igualdade de conjuntos
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Provar igualdade pelas duas inclusões.
status: ready
goals:
  - Provar igualdade pelas duas inclusões
prerequisites:
tags:
  - set-02-05
canonicalIds:
  - SET.02.05
---
# Igualdade de conjuntos

A afirmação $A=B$ equivale a $A\subseteq B$ e $B\subseteq A$. Se os conjuntos são iguais, qualquer teste de pertinência tem a mesma resposta em ambos. Reciprocamente, as duas inclusões impedem que haja elemento exclusivo de qualquer lado.

## Exemplo resolvido

Sejam $A=\{2k+2:k\in\mathbb Z\}$ e $B=\{2m:m\in\mathbb Z\}$. Um elemento de $A$ é $2(k+1)$, portanto pertence a $B$. Para $2m\in B$, tome $k=m-1$ e obtenha $2m=2k+2$. Provamos também a volta.

Com índices naturais a segunda escolha falha para $m=0$. O segundo conjunto contém zero e o primeiro começa em 2.
