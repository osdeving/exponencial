---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-06
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Conectivos lógicos básicos
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Decidir quando uma implicação falha.
status: ready
goals:
  - Decidir quando uma implicação falha
prerequisites:
tags:
  - set-01-06
  - opcional
  - avancado
canonicalIds:
  - SET.01.06
---
# Conectivos lógicos básicos

Para afirmações $P,Q$, a conjunção $P\land Q$ exige ambas. A disjunção $P\lor Q$ admite pelo menos uma, inclusive as duas. A negação $\neg P$ troca o valor lógico.

A implicação $P\Rightarrow Q$ proíbe exatamente o caso $P$ verdadeiro e $Q$ falso. Por isso equivale a $\neg P\lor Q$. O bicondicional $P\iff Q$ exige as duas implicações.

## Exemplo resolvido

Para um inteiro $n$, tome $P$ como “4 divide $n$” e $Q$ como “2 divide $n$”. Com $n=6$, $P$ é falsa e $Q$ verdadeira. Assim, $P\Rightarrow Q$ não falha nesse teste, mas a recíproca falha.

No geral, $n=4k=2(2k)$ prova a primeira implicação.

Testar $n=8$ faria as duas condições verdadeiras e esconderia o erro da recíproca.
