---
id: num-05-numeros-racionais-num-05-01
topicId: num-05-numeros-racionais
title: Fração como número racional
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Reconhecer escritas diferentes do mesmo racional.
status: ready
goals:
  - Reconhecer escritas diferentes do mesmo racional
prerequisites:
tags:
  - num-05-01
canonicalIds:
  - NUM.05.01
---
# Fração como número racional

Há três pães para repartir igualmente entre quatro pessoas. Podemos cortar cada pão em quatro partes iguais e dar a cada pessoa um pedaço de cada pão. Cada um receberá três quartos de pão. Se pesarmos as quatro porções juntas, recuperaremos os três pães.

O mesmo número apareceu de duas maneiras. A conta $3\div4$ descreve a partilha. A escrita $3/4$ descreve a quantidade por pessoa, medida em pães. Assim, a barra de fração também indica uma divisão. A igualdade $4\cdot(3/4)=3$ permite conferir a partilha.

## O que o denominador mede

Em $3/4$, o denominador 4 especifica em quantas partes iguais se dividiu a **unidade**. O numerador 3 conta as partes tomadas. Podemos tomar mais de quatro. Por exemplo, $7/4$ é um pão inteiro e mais três quartos de outro.

Se dividirmos um bolo grande e um pequeno em quatro partes cada, um quarto do primeiro pode pesar mais que metade do segundo. Comparar as frações como medidas exige uma unidade comum. Como números, $1/4$ e $1/2$ já pressupõem a mesma unidade 1.

## Um número e suas escritas

Corte agora cada quarto em três pedaços iguais. Um pão terá doze pedaços. Quem antes recebeu três quartos continua com a mesma quantidade, agora distribuída em nove pedaços. Daí $3/4=9/12$. Essa construção serve para qualquer subdivisão em um número positivo de partes.

Em símbolos, para inteiros $a,b,k$ com $b\ne0$ e $k\ne0$,

$$
\frac{ka}{kb}=\frac ab.
$$

Para ver que a regra também se aplica a sinais negativos, use a interpretação de quociente. Se $bx=a$, então $(kb)x=ka$, multiplicando ambos os membros por $k$. No sentido inverso, podemos dividir os dois membros por $k$. O número procurado permanece o mesmo. Tomando $k=-1$, por exemplo, $3/(-4)=(-3)/4$.

Chamamos **racional** a todo número que possui uma escrita assim, com numerador e denominador inteiros e denominador não nulo. O conjunto deles se indica por $\mathbb Q$. Os inteiros estão entre os racionais, pois $a=a/1$.

## Um teste de igualdade

Em vez de procurar como passar de $6/8$ para $9/12$ por uma única subdivisão, escreva ambos em partes de tamanho $1/(8\cdot12)$. O primeiro terá $6\cdot12=72$ partes e o segundo $9\cdot8=72$. É a mesma medida.

Em geral, com $b,d$ positivos,

$$
\frac ab=\frac{ad}{bd},\qquad
\frac cd=\frac{bc}{bd}.
$$

A igualdade das frações equivale a $ad=bc$. Os produtos cruzados são simplesmente os novos numeradores. Passar o sinal de um denominador negativo para o numerador permite usar a mesma comparação.

:::tente
Um colega tentou obter outra fração equivalente a $3/4$ multiplicando ambos os termos por zero. Em qual passagem a justificativa falha?
:::resposta
De $4x=3$ podemos passar a $0x=0$. A volta é impossível, pois a segunda equação admite qualquer valor de $x$. O quociente deixou de determinar uma quantidade. Pela mesma razão, $0/0$ não é uma escrita de um número racional.
:::

## Como reconhecer a forma irredutível

Em $-12/18$ há um fator 6 comum aos dois termos. Dividindo ambos por 6, obtemos $-2/3$. O numerador em módulo e o denominador têm agora apenas 1 como divisor positivo comum. Essa é uma **fração irredutível**. Em geral, dividir os termos pelo máximo divisor comum resolve a redução de uma vez. Se ainda sobrasse um divisor comum maior que 1, multiplicá-lo pelo fator que retiramos daria um divisor comum maior que o máximo.
