---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-04
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Sentenças matemáticas abertas e fechadas
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: Localizar as variáveis livres de uma sentença.
status: ready
goals:
  - Localizar as variáveis livres de uma sentença
prerequisites:
tags:
  - set-01-04
canonicalIds:
  - SET.01.04
---
# Sentenças matemáticas abertas e fechadas

A frase “é múltiplo de três” deixa uma posição a preencher. Em $P(n)$ dada por $3\mid n$, o símbolo $n$ está livre. Chama-se aberta uma sentença com variável livre. Uma atribuição ou um quantificador pode fechar a sentença.

Escrevendo $3\mid n$ afirmamos que existe um inteiro $k$ com $n=3k$.

## Exemplo resolvido

Em $\exists y\in\mathbb Z,\ x=2y$, a letra $y$ está ligada pelo quantificador, mas $x$ continua livre. Se $x=8$, serve $y=4$. Se $x=7$, a divisão por 2 deixa resto 1.

Mesmo $x=x$, satisfeita por todo real, contém uma variável livre. Ser aberta diz respeito à escrita, independentemente de quantos valores a satisfaçam.
