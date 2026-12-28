---
id: algebra-patterns
topicId: algebra-foundations
title: Padrões, Sequências e Generalização
difficulty: Médio
estimatedMinutes: 18
order: 3
summary: Liga padrões numéricos e figurais à construção de leis de formação.
status: ready
goals:
  - Descrever padrões
  - Criar lei de formação
  - Preparar funções futuras
prerequisites:
tags:
canonicalIds:
  - ALG.01.08
---
Numere as fileiras de uma arquibancada a partir de $1$. A primeira comporta cinco pessoas e cada fileira seguinte tem quatro lugares a mais que a anterior. Podemos contar os lugares da centésima fileira sem desenhar as outras noventa e nove.

| Posição $n$ | Número de acréscimos | Lugares |
| --- | --- | --- |
| $1$ | $0$ | $5$ |
| $2$ | $1$ | $5+4=9$ |
| $3$ | $2$ | $5+2\cdot4=13$ |
| $4$ | $3$ | $5+3\cdot4=17$ |

Cada fileira corresponde a um termo de uma **sequência**. Escrevemos $a_n$ para a quantidade de lugares da fileira de índice $n$. Em $a_4=17$, o $4$ indica a posição e $17$ indica o valor naquela posição.

## Da contagem à expressão geral

Para chegar à fileira $n$, partimos da primeira, que já tem cinco lugares, e acrescentamos quatro lugares $n-1$ vezes. Por isso

$$
a_n=5+4(n-1)=5+4n-4=4n+1.
$$

Essa é uma **lei de formação**. Para $n=100$, obtemos $401$ lugares. Se contássemos cem acréscimos, o resultado seria $405$, capacidade da fileira seguinte.

O raciocínio independe dos números do exemplo. Se o primeiro termo é $a_1$ e a diferença de cada termo para o anterior é sempre $d$, então $a_n=a_1+(n-1)d$. Reorganizando, obtemos $a_n=dn+(a_1-d)$. A constante no final corrige o fato de a contagem começar em um.

Assim, começando em $3$ e somando $3$ a cada passo, obtemos $3n$. Começando em $10$ e somando $5$, obtemos $5n+5$. A diferença entre os termos determina o coeficiente de $n$, mas não basta para determinar a sequência inteira.

## Duas maneiras de contar a mesma figura

Construa uma figura com um quadradinho central e $n$ quadradinhos de cada lado. O quadradinho vazio marca o centro e entra na contagem.

$$
\begin{array}{c|c}
1&\blacksquare\ \square\ \blacksquare\\
2&\blacksquare\blacksquare\ \square\ \blacksquare\blacksquare\\
3&\blacksquare\blacksquare\blacksquare\ \square\ \blacksquare\blacksquare\blacksquare
\end{array}
$$

Contando os lados e o centro, encontramos $n+1+n=2n+1$. Contando os acréscimos desde a primeira figura, encontramos $3+2(n-1)$. As duas expressões concordam para qualquer posição, pois $3+2(n-1)=3+2n-2=2n+1$.

Com $n=1,2,3,\ldots$ produzimos os ímpares a partir de $3$. Para incluir $1$, basta admitir a figura de índice zero, formada só pelo centro.

## O que podemos deduzir de uma lista curta?

Os números $3,5,7$, sozinhos, não dizem como a figura seguinte deve ser construída. Uma regra poderia mandar acrescentar dois sempre. Outra poderia mandar acrescentar dois até a terceira figura e quatro a partir da quarta. Ambas reproduzem o trecho inicial. Foi a informação sobre os dois lados do quadradinho central que permitiu justificar a fórmula para todas as posições.

:::tente
Uma figura da sequência com quadradinho central pode ter exatamente $50$ quadradinhos? E $51$?
:::resposta
Retirado o centro, o restante precisa ser dividido em duas partes iguais, com um número inteiro de quadradinhos de cada lado. De $50$ sobrariam $49$, o que é impossível. De $51$ sobram $50$, isto é, $25$ de cada lado. Essa é a figura de índice $25$.
:::

## Prática de generalização

1. Admitindo diferença constante, encontre uma lei para $2,4,6,8,\ldots$.
2. Sob a mesma hipótese, encontre a lei de $7,10,13,16,\ldots$.
3. Qual é o vigésimo termo de $a_n=5n-2$?
4. Uma figura usa $3n$ palitos na posição $n$. Quantos usa na posição oito?
5. Descreva como construir figuras cujas quantidades sejam dadas por $2n+4$.
