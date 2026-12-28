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

Com $S_0=100$ e $i=0{,}1$, em quantos períodos inteiros o saldo alcança $130$? De $1{,}1^n\ge1{,}3$ segue $n\ge\log_{10}(1{,}3)/\log_{10}(1{,}1)$, pois o logaritmo de base 10 é crescente e seu valor em $1{,}1$ é maior que o valor em 1, que é zero. Sem aproximar logaritmos, confira $1{,}1^2=1{,}21$ e $1{,}1^3=1{,}331$. O primeiro período suficiente é o terceiro.

Numa escala $L=\log_{10}(I/I_0)$, com intensidade e referência positivas, subtrair dois níveis dá $L_2-L_1=\log_{10}(I_2/I_1)$. A referência comum se cancela. Aumentar dois pontos multiplica a intensidade por $100$.

Duas variações opostas de $10\%$ não se desfazem. Os fatores $1{,}1$ e $0{,}9$ têm produto $0{,}99$. A segunda taxa incide sobre outra base.

## Descobrir a taxa a partir dos saldos

Um saldo de $200$ unidades passa a $242$ em dois períodos, sem outros movimentos. Se a taxa $i$ for a mesma em ambos, o fator acumulado é

$$
(1+i)^2=\frac{242}{200}=1{,}21.
$$

Exigindo $1+i>0$, obtemos $1+i=1{,}1$. A taxa por período é de $10\%$. Dividir o aumento total de $21\%$ por dois daria $10{,}5\%$, pois repartiria o acréscimo em duas parcelas iguais de $21$ unidades. No modelo composto, os acréscimos reais são $20$ e $22$.

## Um exemplo de decaimento

Certa quantidade se reduz à metade a cada três horas. Se no início havia $80$ unidades, após $t$ horas o modelo exponencial dá $Q(t)=80(1/2)^{t/3}$. Dividimos $t$ por três porque o expoente conta quantos intervalos de três horas decorreram.

Para que sobrem no máximo dez unidades, precisamos de $(1/2)^{t/3}\le1/8=(1/2)^3$. O decrescimento inverte a comparação entre os expoentes. Daí $t/3\ge3$, ou $t\ge9$ horas. Acompanhando a quantidade de três em três horas, obtemos $80,40,20,10$, o que confere com a conta.

## Medir o tempo em outra base

Uma expressão exponencial de base positiva $a$ pode ser escrita usando a base natural $e$. Pela definição de logaritmo, $e^{\ln a}=a$, logo $a^t=e^{t\ln a}$. No exemplo da redução à metade, isso permite escrever $Q(t)=80e^{-t(\ln2)/3}$. Para $t=3$ o expoente vale $-\ln2$, portanto o fator é $1/2$. A troca de base altera o coeficiente que acompanha o tempo e conserva a previsão para cada hora.

:::tente
Na escala $L=\log_{10}(I/I_0)$, a que fator na intensidade corresponde uma subida de meio ponto?
:::resposta
A razão das intensidades deve satisfazer $\log_{10}(I_2/I_1)=1/2$. Portanto $I_2/I_1=10^{1/2}=\sqrt{10}$. Duas subidas iguais multiplicam a intensidade por $10$.
:::
