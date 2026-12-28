---
id: set-03-relacoes-e-correspondencias-set-03-02
topicId: set-03-relacoes-e-correspondencias
title: Relação binária
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Construir uma relação a partir de uma condição sobre pares.
status: ready
goals:
  - Construir uma relação a partir de uma condição sobre pares
prerequisites:
tags:
  - set-03-02
canonicalIds:
  - SET.03.02
---
# Relação binária

Uma relação binária de $A$ em $B$ é um subconjunto $R$ de $A\times B$. Escrever $aRb$ significa que $(a,b)\in R$. Podemos pensar numa tabela em que cada célula aceita sim ou não.

## Exemplo resolvido

Em $A=\{1,2\}$ e $B=\{2,3,4\}$, ponha $aRb$ quando $a$ divide $b$. O 1 divide os três elementos e o 2 divide apenas 2 e 4. Resultam cinco pares, faltando só $(2,3)$ no produto.

Para uma função $A\to B$, cada linha precisa ter exatamente um sim. A relação de divisibilidade do exemplo dá várias escolhas a uma mesma entrada.
