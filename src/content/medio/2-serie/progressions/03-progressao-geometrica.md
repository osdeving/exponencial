---
id: geometric-progression
topicId: progressions
title: Progressão Geométrica
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Fator constante, somas finitas e condição de convergência de uma PG.
status: ready
goals:
  - Calcular razão geométrica
  - Encontrar termos
  - Comparar PA e PG
prerequisites:
tags:
canonicalIds:
  - ALG.10.06
  - ALG.10.07
  - ALG.10.08
  - ALG.10.09
---
Na sequência $3,6,12,24,\ldots$, dobra-se o termo anterior. Uma progressão geométrica, ou PG, satisfaz $a_{n+1}=qa_n$ para uma constante $q$. As $n-1$ multiplicações dão $a_n=a_1q^{n-1}$ para $n\ge2$. A recorrência admite ainda $q=0$, quando todos os termos após o primeiro se anulam.

Se $S_n=a_1+\cdots+a_n$, então $qS_n=a_2+\cdots+a_{n+1}$. Subtrair cancela os termos comuns e dá $(1-q)S_n=a_1(1-q^n)$. Portanto

$$

S_n=a_1\frac{1-q^n}{1-q}\quad(q\ne1).

$$

## Somar cancelando os termos comuns

Em $8+4+2+1$, a razão é $1/2$. Para $n=4$ obtemos $8(1-1/16)/(1/2)=15$. Continuando indefinidamente, as somas são $16(1-2^{-n})$ e se aproximam de $16$. Nenhuma soma parcial é exatamente $16$.

Em geral, se $|q|<1$, então $q^n$ tende a zero. Para $0<|q|<1$, escreva $1/|q|=1+t$ com $t>0$. Então $|q|^n\le1/(1+nt)$ pelo desenvolvimento de $(1+t)^n$. A soma infinita, definida pelo limite das somas parciais, vale $a_1/(1-q)$.

Se $q=1$, a soma finita é $na_1$. Se $a_1\ne0$ e $|q|\ge1$, os termos não tendem a zero. Isso impede a convergência, pois a diferença de duas somas parciais consecutivas deveria tender a zero.
