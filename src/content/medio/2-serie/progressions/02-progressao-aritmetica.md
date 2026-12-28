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

## Reconstruir a progressão a partir de duas posições

Sabemos que $a_4=17$ e $a_{10}=5$. Para sair da quarta posição e chegar à décima, damos seis passos, ainda que haja sete termos contando as duas extremidades. A diferença total é $5-17=-12$. Logo $6r=-12$ e $r=-2$. Recuando três passos a partir da quarta posição, obtemos $a_1=17-3(-2)=23$.

A expressão $a_n=23-2(n-1)=25-2n$ permite decidir se um número aparece nessa lista. Para $a_n=1$, encontramos $n=12$, uma posição válida. Já para $a_n=0$, resulta $n=12{,}5$. A sequência passa de $1$ a $-1$ sem passar por zero. Um gráfico que ligasse os pontos com uma linha esconderia essa distinção.

## A média dos vizinhos

Em três termos consecutivos $u,v,w$, o avanço de $u$ a $v$ é igual ao de $v$ a $w$. Assim $v-u=w-v$, ou $v=(u+w)/2$. O argumento continua válido se tomarmos o mesmo número de passos de cada lado do termo central. Para a PA anterior, $a_7=(a_4+a_{10})/2=11$.

:::tente
Qual é a soma dos termos da quarta à décima posição, inclusive, na PA estudada?
:::resposta
São $10-4+1=7$ termos, de extremos $17$ e $5$. A soma vale $7(17+5)/2=77$. Também se pode multiplicar o número de termos pelo termo central, que é a média dos extremos.
:::
