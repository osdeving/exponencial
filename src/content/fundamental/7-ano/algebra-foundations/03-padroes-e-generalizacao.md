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

## Uma regra que usa o termo anterior

As fileiras da arquibancada podem ser definidas sem escrever a fórmula $4n+1$. Basta fixar $a_1=5$ e, sempre que soubermos o termo de índice $n$, fazer $a_{n+1}=a_n+4$. Esse tipo de regra se chama **recorrência**. Retirar a primeira informação deixaria várias respostas possíveis, pois começar em um ou em cinco produz sequências diferentes com o mesmo passo.

Podemos provar a equivalência das duas descrições. A fórmula dá $4\cdot1+1=5$ na primeira posição. Se ela dá o valor correto em certa posição $n$, o termo seguinte da recorrência é $4n+1+4=4(n+1)+1$. Assim o acerto na primeira posição se transmite a todas as seguintes. Esse raciocínio é desenvolvido em [Naturais, sucessor e indução](?leitura=fundamentos-aritmetica-01).

Uma recorrência pode exigir mais de um valor inicial. Com $b_1=1$, $b_2=1$ e $b_{n+2}=b_{n+1}+b_n$, obtemos $1,1,2,3,5,8,\ldots$. Para calcular $b_3$ precisamos conhecer os dois primeiros, o que explica a quantidade de dados iniciais.

:::tente
Dê uma recorrência para a sequência de termo $a_n=3n-2$, começando em $n=1$. Verifique o passo por subtração.
:::resposta
A primeira posição dá $3-2=1$. A diferença $[3(n+1)-2]-(3n-2)=3$ vale para todo $n$. Portanto $a_1=1$ e $a_{n+1}=a_n+3$. A sequência começa em $1,4,7,10$.
:::

## O fatorial como regra de contagem

Com três livros diferentes, há três escolhas para o primeiro lugar de uma prateleira. Fixado o primeiro, restam duas para o segundo. A última posição fica determinada. Por isso as ordens possíveis são $3\cdot2\cdot1=6$. Para inserir um quarto livro em cada uma dessas ordens, há quatro lugares possíveis, antes de todos, entre dois livros ou depois de todos. Assim obtemos $4\cdot6=24$ ordens.

Escrevemos $n!$, lido “fatorial de $n$”, para o número de ordens de $n$ elementos distintos. Defina $0!=1$. Há uma única lista vazia. Ao inserir um elemento novo nas ordens de $n$ objetos, temos $n+1$ posições e cada ordem final se reconstrói unicamente, pois retirar o elemento novo devolve a ordem anterior. Daí $(n+1)!=(n+1)n!$.

Essa recorrência dá $1!=1$, $2!=2$ e, em geral, $n!=n(n-1)\cdots2\cdot1$ para $n\ge1$. O símbolo de exclamação pertence à operação. Em $(n+1)!$, o que recebe a operação é a soma inteira.

:::tente
Calcule $8!/6!$ sem escrever os valores completos dos fatoriais. Que escolhas essa conta pode representar?
:::resposta
Como $8!=8\cdot7\cdot6!$, o quociente vale $8\cdot7=56$. É o número de maneiras de escolher, entre oito livros diferentes, o primeiro e o segundo de uma fila. As possíveis ordens dos outros seis não interessam e foram canceladas.
:::
