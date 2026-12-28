---
id: set-02-teoria-elementar-dos-conjuntos-set-02-02
topicId: set-02-teoria-elementar-dos-conjuntos
title: Representação de conjuntos
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Passar de uma condição para uma enumeração.
status: ready
goals:
  - Passar de uma condição para uma enumeração
prerequisites:
tags:
  - set-02-02
canonicalIds:
  - SET.02.02
---
# Representação de conjuntos

$\{x\in U:P(x)\}$ reúne os elementos do universo $U$ para os quais vale a condição $P$. O sinal de dois pontos na fórmula lê-se “tais que”. Na enumeração, escrevemos os elementos entre chaves.

## Exemplo resolvido

Para $U=\{0,1,2,3,4\}$ e $P(x)$ dada por $x^2<10$, os quadrados são $0,1,4,9,16$. Só o último falha, logo obtemos $\{0,1,2,3\}$.

A mesma condição sobre os inteiros admite também $-1,-2,-3$. A fórmula sozinha, sem universo, foi insuficiente.

## Escrever a mesma coleção de três maneiras

Considere $D=\{1,2,3,4,6,12\}$. A enumeração permite conferir imediatamente se o 4 aparece. A frase “divisores positivos de 12” explica por que o 4 aparece. Na escrita por propriedade podemos reunir as duas ideias,

$$
D=\{d\in\mathbb N^*:12/d\text{ é inteiro}\}.
$$

Para saber se a lista foi encerrada cedo demais, procure os pares de fatores. Eles são $1\cdot12$, $2\cdot6$ e $3\cdot4$. Se os dois fatores fossem pelo menos 4, o produto seria no mínimo 16. Logo todo par tem um fator entre 1 e 3. Ao percorrer essas três opções, já encontramos todos os divisores.

## Produzir os elementos ou filtrar candidatos

A escrita $\{2k+1:k\in\mathbb N\}$ manda produzir números a partir de $k=0,1,2,\ldots$. A escrita $\{n\in\mathbb N:n\text{ é ímpar}\}$ manda testar os candidatos. Cada número produzido deixa resto um na divisão por dois. Na volta, cada ímpar natural deixa esse resto e, pelo quociente da divisão, fornece exatamente o $k$ que o produz.

Reticências sozinhas podem esconder uma escolha. A lista $\{1,2,4,\ldots\}$ tanto pode continuar dobrando cada termo quanto somando sucessivamente 1, 2, 3, 4 e assim por diante. No primeiro caso o próximo termo seria 8. No segundo, 7.

:::tente
Escreva por enumeração $\{k^2:k\in\mathbb Z,\ -3\le k<2\}$. Por que há menos saídas distintas do que entradas?
:::resposta
As entradas são $-3,-2,-1,0,1$. Os quadrados dão $9,4,1,0,1$. Como $-1$ e $1$ produzem o mesmo quadrado, a coleção final é $\{0,1,4,9\}$.
:::
