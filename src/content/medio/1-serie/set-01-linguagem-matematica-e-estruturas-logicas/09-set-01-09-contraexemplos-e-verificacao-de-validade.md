---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-09
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Contraexemplos e verificação de validade
difficulty: Médio
estimatedMinutes: 12
order: 9
summary: Verificar se um exemplo atende à hipótese e contraria a conclusão.
status: ready
goals:
  - Verificar se um exemplo atende à hipótese e contraria a conclusão
prerequisites:
tags:
  - set-01-09
canonicalIds:
  - SET.01.09
---
# Contraexemplos e verificação de validade

Um contraexemplo a “todo $x$ com $P(x)$ satisfaz $Q(x)$” deve satisfazer $P$ e violar $Q$. Uma única entrada basta, pois a afirmação inclui essa entrada.

Testar casos favoráveis prova uma afirmação universal apenas se cobrir todo o domínio ou se um argumento reduzir a questão aos casos testados.

## Exemplo resolvido

Considere a conjectura de que $n^2+n+1$ é primo para todo natural positivo. Para 1 e 2 obtemos 3 e 7. Para 3 obtemos 13. Mas para 4 o resultado é $21=3\cdot7$. A afirmação cai no quarto teste.

Já para a paridade de $n^2+n$ há uma divisão exaustiva. Ou $n$ é par ou seu sucessor é par. O produto $n(n+1)$ é sempre par.
