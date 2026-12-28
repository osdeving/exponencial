---
id: exp-log-applications
topicId: exponential-logarithmic
title: Aplicações em Juros e Escalas
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Do fator multiplicativo ao tempo necessário para alcançar uma meta.
status: ready
goals:
  - Modelar crescimento percentual
  - Interpretar escalas logarítmicas
  - Ler problemas contextualizados
prerequisites:
tags:
canonicalIds:
  - FUN.05.02
  - FUN.05.03
  - FUN.05.04
  - FUN.05.09
  - FUN.05.10
---
Um saldo de $100$ unidades que cresce $10\%$ sobre o valor atual passa a $110$ e depois a $121$. O segundo acréscimo é $11$. Se não há depósitos nem retiradas e a taxa por período é constante, cada atualização multiplica o saldo por $1+i$. Repetindo $n$ vezes, obtemos $S_n=S_0(1+i)^n$.

## Dois usos distintos do logaritmo

Com $S_0=100$ e $i=0{,}1$, em quantos períodos inteiros o saldo alcança $130$? De $1{,}1^n\ge1{,}3$ segue $n\ge\log(1{,}3)/\log(1{,}1)$, pois o denominador é positivo. Sem aproximar logaritmos, confira $1{,}1^2=1{,}21$ e $1{,}1^3=1{,}331$. O primeiro período suficiente é o terceiro.

Numa escala $L=\log_{10}(I/I_0)$, com intensidade e referência positivas, subtrair dois níveis dá $L_2-L_1=\log_{10}(I_2/I_1)$. A referência comum se cancela. Aumentar dois pontos multiplica a intensidade por $100$.

Duas variações opostas de $10\%$ não se desfazem. Os fatores $1{,}1$ e $0{,}9$ têm produto $0{,}99$. A segunda taxa incide sobre outra base.
