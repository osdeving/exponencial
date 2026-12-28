---
id: arithmetic-progression
topicId: progressions
title: Progressão Aritmética
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: O número de intervalos entre termos e a soma dos extremos de uma PA.
status: ready
goals:
  - Calcular razão
  - Encontrar termo geral
  - Somar termos
prerequisites:
tags:
canonicalIds:
  - ALG.10.03
  - ALG.10.04
  - ALG.10.05
---
Em $5,8,11,14,\ldots$ cada termo se obtém do anterior somando $3$. Uma progressão aritmética, ou PA, tem diferença constante $r=a_{n+1}-a_n$. Do primeiro termo ao de índice $n$ há $n-1$ acréscimos, logo $a_n=a_1+(n-1)r$.

Escreva a soma $S_n$ em ordem direta e outra vez na ordem inversa. Em cada coluna a soma é $a_1+a_n$, pois avançar uma posição na primeira fila acrescenta $r$ e recuar uma na segunda retira $r$. Como são $n$ colunas, $2S_n=n(a_1+a_n)$.

## Duas cópias da mesma soma

Calcule a soma dos vinte primeiros termos da PA iniciada em $5$ com razão $3$. O último é $a_{20}=5+19\cdot3=62$. As duas cópias somam $20(5+62)=1340$. A soma procurada é $670$.

O argumento vale inclusive para $n$ ímpar. Na coluna central, o mesmo termo aparece nas duas cópias. E se $r=0$, a fórmula devolve $na_1$, como deve ocorrer.
