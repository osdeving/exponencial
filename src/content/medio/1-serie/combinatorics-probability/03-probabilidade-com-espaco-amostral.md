---
id: probability-combinatorics
topicId: combinatorics-probability
title: Probabilidade com Espaço Amostral Finito
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Escolher resultados elementares equiprováveis.
status: ready
goals:
  - Escolher resultados elementares equiprováveis
prerequisites:
tags:
canonicalIds:
  - DAT.04.07
  - DAT.04.08
  - DAT.04.10
  - DAT.03.09
  - DAT.04.01
  - DAT.04.02
  - DAT.04.03
  - DAT.04.04
  - DAT.04.05
  - DAT.04.06
  - DAT.04.09
---
## Escolher um espaço de resultados

Uma urna contém duas fichas azuis e uma branca. Se anotarmos apenas a cor após sortear uma ficha, temos dois resultados possíveis. Seria precipitado atribuir metade da chance a cada cor. Supondo que todas as fichas sejam igualmente prováveis, numere as azuis como $A_1$ e $A_2$ e chame a branca de $B$. Entre as três fichas, duas atendem ao pedido “sair azul”. A probabilidade é $2/3$.

Um espaço amostral finito $\Omega$ lista os resultados elementares. Um evento é um subconjunto. As probabilidades elementares são não negativas e somam 1. Se todas são iguais, cada uma vale $1/\lvert\Omega\rvert$ e um evento $A$ tem probabilidade $\lvert A\rvert/\lvert\Omega\rvert$.

Somar probabilidades de eventos disjuntos funciona porque as listas de resultados não se sobrepõem. Para o complemento, $P(A^c)=1-P(A)$.

## Exemplo resolvido

Lance dois dados comuns, honestos e independentes. Distinga o primeiro do segundo. Cada um dos 36 pares tem a mesma chance. Para somar 5 servem $(1,4),(2,3),(3,2),(4,1)$. A probabilidade é $4/36=1/9$.

Os valores das somas de 2 a 12 não são equiprováveis. O 2 só aparece em $(1,1)$. Já 7 aparece de seis maneiras.

## A união de dois eventos

Num único dado honesto, considere $A$, sair par, e $B$, sair mais que 4. Somar $3/6$ e $2/6$ contaria o 6 duas vezes. Desconte uma ocorrência para obter $P(A\cup B)=3/6+2/6-1/6=4/6$. Em geral,

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Essa correção vale mesmo para resultados com chances diferentes. Cada resultado comum apareceu duas vezes com a sua própria probabilidade. Subtrair a probabilidade da interseção deixa uma cópia de cada um.

## Condicionar e testar independência

Uma informação pode reduzir o espaço de resultados. Se $P(B)>0$, a probabilidade de $A$ dado $B$ é $P(A\mid B)=P(A\cap B)/P(B)$. Contamos apenas a parte de $A$ que permanece dentro de $B$ e dividimos pela massa total que permaneceu.

Num dado honesto, a chance de sair 6 é $1/6$. Se já sabemos que saiu par, restam 2, 4 e 6, com chances iguais. A probabilidade passa a $1/3$. Portanto sair 6 e sair par são eventos dependentes.

Dois eventos são independentes quando $P(A\cap B)=P(A)P(B)$. Para $P(B)>0$ isso equivale a $P(A\mid B)=P(A)$. Eventos disjuntos com probabilidades positivas são dependentes. Sabendo que um ocorreu, o outro se torna impossível.

## O número de sucessos

Uma distribuição discreta indica os valores possíveis de uma variável e a probabilidade de cada um. Tome $n$ tentativas independentes, com a mesma probabilidade $p$ de sucesso por tentativa. O número $X$ de sucessos tem distribuição binomial. Para $0<p<1$, cada sequência com $k$ sucessos tem probabilidade $p^k(1-p)^{n-k}$ pela independência. Há $\binom nk$ escolhas das posições vitoriosas, mutuamente exclusivas. Logo

$$
P(X=k)=\binom nk p^k(1-p)^{n-k},\quad 0\le k\le n.
$$

Por exemplo, com duas moedas justas independentes, 0, 1 e 2 caras têm probabilidades $1/4,1/2,1/4$. A soma é 1. Se $p=0$ todo o peso fica em zero, e se $p=1$ fica em $n$. Numa retirada sem reposição de uma urna pequena, a chance pode mudar após cada retirada. Nesse caso a hipótese binomial exige revisão.

:::tente
Na urna das três fichas, retiramos duas ao acaso, sem reposição. Qual é a probabilidade de sair exatamente uma azul? O que mudaria com reposição e novo sorteio independente?
:::resposta
Sem reposição há seis pares ordenados de fichas distintas, todos com a mesma chance. Quatro contêm a branca, pois ela pode vir antes ou depois de cada azul. A probabilidade é $4/6=2/3$. Com reposição são nove pares equiprováveis, inclusive os de fichas repetidas. Os quatro favoráveis continuam os mesmos e a probabilidade cai para $4/9$.
:::
