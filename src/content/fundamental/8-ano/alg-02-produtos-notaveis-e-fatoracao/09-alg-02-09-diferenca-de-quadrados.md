---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-09
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Diferença de quadrados
difficulty: Médio
estimatedMinutes: 12
order: 9
summary: Fatoração de uma diferença de quadrados e aplicações à divisibilidade.
status: ready
goals:
  - Reconhecer dois quadrados e decompor sua diferença
  - Justificar a paridade da diferença de quadrados consecutivos
prerequisites:
tags:
  - alg-02-09
canonicalIds:
  - ALG.02.09
---
Se $A$ e $B$ são números reais, $A^2-B^2=(A-B)(A+B)$. A expansão do segundo membro produz os termos opostos $AB$ e $-BA$. A identidade continua válida quando $A$ e $B$ são expressões inteiras, por exemplo $A=x+1$ e $B=x$.

## Dois quadrados consecutivos

Para os quadrados consecutivos $(n+1)^2$ e $n^2$, o primeiro fator é $(n+1)-n=1$ e o outro é $(n+1)+n=2n+1$. A diferença é sempre ímpar para $n$ inteiro. Assim, $51^2-50^2=101$ sem calcular os quadrados.

A soma $A^2+B^2$ não admite essa mesma fatoração. Basta tomar $A=B=1$. A soma vale $2$, mas o produto proposto vale zero.

## Procurar as bases antes de abrir os parênteses

Para fatorar $(2x+3)^2-(x-4)^2$, pode parecer conveniente começar pelos quadrados. Mas a subtração já separa duas expressões elevadas ao quadrado. Use $A=2x+3$ e $B=x-4$. No primeiro fator é preciso retirar de $A$ o binômio $B$ inteiro.

$$
\begin{aligned}
A-B&=2x+3-x+4=x+7,\\
A+B&=2x+3+x-4=3x-1.
\end{aligned}
$$

O resultado é $(x+7)(3x-1)$. O sinal diante de 4 na primeira linha merece uma conferência. Em $x=0$, a expressão inicial vale $9-16=-7$. O produto dá $7(-1)=-7$. Deixar o 4 negativo naquela linha mudaria o resultado.

## Descobrir dois inteiros por meio de seus quadrados

Suponha que $u>v>0$ sejam inteiros e $u^2-v^2=15$. Os fatores positivos $u-v$ e $u+v$ precisam multiplicar-se para dar 15. Como o segundo é maior, só há os pares $(1,15)$ e $(3,5)$.

Se $u-v=1$ e $u+v=15$, a soma dá $2u=16$. Assim $u=8$ e $v=7$. Para o outro par, $2u=8$, logo $u=4$ e $v=1$. A lista acabou porque esgotamos os pares de divisores positivos de 15.

:::tente
Pode a diferença entre dois quadrados de inteiros ser 14? Examine os fatores positivos do número 14 e a paridade deles.
:::resposta
Não. Os fatores $u-v$ e $u+v$ têm a mesma paridade, pois a diferença entre eles é $2v$. Admitindo os módulos dos inteiros com $u>v\ge0$, os pares possíveis para 14 são $(1,14)$ e $(2,7)$. Em ambos, um fator é par e o outro é ímpar.
:::
