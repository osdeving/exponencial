---
id: set-02-teoria-elementar-dos-conjuntos-set-02-05
topicId: set-02-teoria-elementar-dos-conjuntos
title: Igualdade de conjuntos
difficulty: Médio
estimatedMinutes: 13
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

## Uma prova que dispensa a enumeração

Compare o conjunto $C$ dos múltiplos inteiros de 6 com o conjunto $D$ dos inteiros divisíveis por 2 e por 3. Nas primeiras tentativas as listas coincidem. Precisamos provar que uma delas não contém uma entrada que a outra omitiu.

Se $x\in C$, escreva $x=6k$ com $k$ inteiro. Podemos ler o produto como $2(3k)$ ou $3(2k)$. Isso verifica as duas divisibilidades e mostra $C\subseteq D$.

Começando agora por $x\in D$, use primeiro a divisibilidade por 3 para escrever $x=3m$. Como $x$ é par, $m$ também precisa ser par. De fato, se $m=2q+1$, teríamos $3m=2(3q+1)+1$, ímpar. Assim $m=2q$ e $x=6q$. Obtemos $D\subseteq C$ e concluímos $C=D$.

## A hipótese que pode passar despercebida

Substituir 2 e 3 por 4 e 6 não autoriza repetir a conclusão com o produto 24. O número 12 é divisível pelos dois e fica fora dos múltiplos de 24. No exemplo anterior, o fator 3 era ímpar. Foi isso que deixou toda a responsabilidade pelo fator 2 com $m$. Os números 4 e 6 já compartilham um fator 2.

:::tente
Os conjuntos $E=\{n^2:n\in\mathbb Z\}$ e $F=\{n^2:n\in\mathbb N\}$ são iguais? Justifique as duas inclusões.
:::resposta
Todo natural é inteiro, logo $F\subseteq E$. Dado um quadrado de inteiro, escolha o módulo desse inteiro. Ele é natural e produz o mesmo quadrado. Assim $E\subseteq F$. Usamos a convenção de que zero pertence aos naturais.
:::
