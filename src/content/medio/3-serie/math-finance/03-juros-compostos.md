---
id: compound-interest
topicId: math-finance
title: Juros Compostos e Parcelamentos
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Comparar quantias na mesma data em um modelo de juros compostos.
status: ready
goals:
  - Comparar quantias na mesma data em um modelo de juros compostos
prerequisites:
tags:
canonicalIds:
  - NUM.09.07
  - NUM.09.08
  - NUM.09.10
---
## O juro do segundo mês

Um capital de 1.000 reais cresce 10% ao mês. No primeiro mês o juro é de 100 reais. Se esses 100 reais passam a fazer parte do capital, no segundo mês também eles rendem 10%. Aos 100 reais gerados pelo capital original juntam-se mais 10. O saldo passa a 1.210 reais.

| Mês | Saldo inicial | Juro | Saldo final |
| --- | --- | --- | --- |
| 1 | 1.000 | 100 | 1.100 |
| 2 | 1.100 | 110 | 1.210 |
| 3 | 1.210 | 121 | 1.331 |

A cada linha o saldo é multiplicado por $1{,}1$. Temos uma progressão geométrica. Em dois meses a taxa acumulada é $1{,}1^2-1=0{,}21$, ou 21%. Inversamente, se a taxa de dois meses é 21%, a taxa mensal constante equivalente resolve $(1+i)^2=1{,}21$. Como o fator é positivo, usamos a raiz positiva e obtemos $i=0{,}10$.

Quando os juros se incorporam ao saldo, cada período multiplica o saldo anterior por $1+i$. Sem pagamentos intermediários e com taxa constante, após $n$ períodos obtemos $C(1+i)^n$. No sentido inverso, uma quantia $F$ a receber depois de $n$ períodos corresponde hoje a $F/(1+i)^n$, com $1+i>0$.

## Exemplo resolvido

Compare 210 hoje com duas parcelas de 110, ao fim do primeiro e do segundo mês. Suponha taxa efetiva de 10% ao mês, sem tarifas. A primeira vale $110/1{,}1=100$ hoje. A segunda vale $110/1{,}21=1000/11$. O total de hoje é $2100/11\approx190{,}91$, inferior a 210 sob essas hipóteses.

Uma entrada paga hoje não sofre desconto. Mudar as datas ou a taxa pode inverter a comparação. O modelo descreve fluxos específicos.

## Conferindo na data da última parcela

Podemos transportar todos os valores do exemplo para o fim do segundo mês. Os 210 reais de hoje equivalem a $210\cdot1{,}1^2=254{,}10$ nessa data. A parcela do primeiro mês equivale a $110\cdot1{,}1=121$. Juntando os 110 da última parcela, chegamos a 231 reais.

A comparação dá a mesma resposta porque multiplicamos os dois valores de hoje pelo mesmo fator positivo $1{,}1^2$. Somar $110+110$ diretamente e comparar o resultado com 210 equivale a adotar taxa zero.

## Taxas para prazos diferentes

A uma taxa efetiva de 1% ao mês, sem depósitos nem retiradas, cada real vira $1{,}01^{12}$ reais em doze meses. A taxa efetiva anual é $1{,}01^{12}-1\approx0{,}126825$, cerca de $12{,}68\%$. Já em juros simples de 1% sobre o capital inicial a cada mês, a taxa de doze meses seria exatamente 12%. A diferença vem dos juros produzidos pelos acréscimos anteriores.

:::tente
Se o primeiro pagamento de 110 reais ocorrer hoje e o segundo daqui a um mês, quanto valerá a compra na data de hoje, mantendo a taxa de 10% ao mês?
:::resposta
Os primeiros 110 já estão na data escolhida. O segundo pagamento vale $110/1{,}1=100$ reais hoje. A soma de 210 empata com a opção à vista sob as hipóteses do exemplo.
:::
