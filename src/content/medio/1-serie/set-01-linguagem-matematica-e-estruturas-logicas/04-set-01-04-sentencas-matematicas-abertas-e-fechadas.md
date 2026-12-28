---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-04
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Sentenças matemáticas abertas e fechadas
difficulty: Médio
estimatedMinutes: 13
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

## Quais entradas ainda faltam

Considere $P(x,y)$ dada por $x+2y=8$, com as duas letras inteiras. Podemos encará-la como um teste de duas entradas. Fixar $x=2$ produz $2+2y=8$, ainda aberta. Fixar também $y=3$ produz $2+6=8$, uma sentença fechada verdadeira.

Há outro modo de tratar a segunda entrada. A frase “existe um inteiro $y$ tal que $x+2y=8$” deixa para nós só a escolha de $x$. Para $x=2$ já encontramos testemunha. Para $x=3$ teríamos $2y=5$, impossível nos inteiros. Em geral, a condição equivale a $x$ ser par. De fato, uma solução dá $x=2(4-y)$. Reciprocamente, para $x=2k$ basta tomar $y=4-k$.

## Variáveis ligadas e nomes locais

Trocar a frase anterior por “existe um inteiro $t$ tal que $x+2t=8$” preserva o teste. A letra ligada funciona como um nome local. A troca por uma letra já usada pode mudar o sentido. Em “existe um inteiro $x$ tal que $x+2x=8$”, as duas ocorrências passaram a nomear o mesmo número. A frase se fechou e é falsa, pois 8 não é múltiplo de 3.

:::tente
Na condição “$x>0$ e existe inteiro $y$ tal que $x=y^2$”, quais letras estão livres? Encontre os valores inteiros de $x$ entre 0 e 12, inclusive, que a tornam verdadeira.
:::resposta
A letra $y$ está ligada pelo “existe”. A única entrada livre é $x$. Os quadrados de $0,1,2,3$ são $0,1,4,9$. Os opostos produzem os mesmos quadrados e o próximo já é 16. A exigência $x>0$ elimina o zero. Sobram $1,4,9$.
:::
