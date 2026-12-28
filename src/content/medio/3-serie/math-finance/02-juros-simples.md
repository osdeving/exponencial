---
id: simple-interest
topicId: math-finance
title: Juros Simples
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Distinguir o juro do período do montante acumulado.
status: ready
goals:
  - Distinguir o juro do período do montante acumulado
prerequisites:
tags:
canonicalIds:
  - NUM.09.06
  - NUM.09.08
  - NUM.09.09
---
## Parcelas de juro iguais a cada período

Um empréstimo de 600 reais rende ao credor 12 reais por mês, com um único pagamento ao fim do contrato. Ao fim do primeiro mês o saldo é de 612 reais. No segundo, o cálculo continua incidindo sobre os 600 iniciais, de modo que o saldo passa a 624.

| Meses decorridos | Juro acumulado em reais | Saldo em reais |
| --- | --- | --- |
| 0 | 0 | 600 |
| 1 | 12 | 612 |
| 2 | 24 | 624 |
| 3 | 36 | 636 |

Dividir a remuneração de um mês pelo valor emprestado dá $12/600=0{,}02$. Essa é a taxa mensal em forma decimal. Em cada 100 reais de capital, o credor recebe 2 reais por mês.

No regime simples o juro de cada período é calculado sobre o capital inicial $C$. Se $i$ é a taxa por período em forma decimal e $n$ conta períodos, cada parcela de juro vale $Ci$. A soma dos juros é $J=Cin$ e o montante é $M=C(1+in)$.

## Exemplo resolvido

Um capital de 600 a 2% ao mês por cinco meses rende $600\cdot0{,}02=12$ por mês. Em cinco meses são 60 de juros. Acrescentando o principal, obtemos 660.

Uma taxa mensal exige prazo na mesma unidade de tempo. Dez meses não correspondem ao número 10 em uma fórmula com taxa anual. Se a convenção for de proporcionalidade simples, use $10/12$ de ano.

## Descobrir a taxa contratada

Um documento registra um capital de 1.500 reais e um pagamento único de 1.680 reais após oito meses, sem outros encargos. Supondo juros simples, o total de juros é $1\,680-1\,500=180$ reais. Isso corresponde a $180/8=22{,}50$ reais por mês. A taxa mensal é

$$
i=\frac{22{,}50}{1\,500}=0{,}015=1{,}5\%.
$$

A taxa do período inteiro é $180/1\,500=12\%$. Dividir por oito funciona porque o valor em reais de cada parcela de juro é o mesmo. Pela mesma razão, os montantes ao fim de períodos sucessivos formam uma progressão aritmética de razão $Ci$.

## Descobrir o capital

Se o acordo prevê pagar 840 reais em dez meses a 2% ao mês, quanto se tomou emprestado? O montante é $C(1+0{,}02\cdot10)=1{,}2C$. Logo $C=840/1{,}2=700$. Podemos conferir sem voltar à fórmula. Cada mês rende $700\cdot0{,}02=14$ reais. Dez parcelas de 14 somam os 140 reais que faltavam para chegar a 840.

Subtrair 20% de 840 daria um capital de 672 reais. Nessa conta o juro incidiria sobre o montante, que já contém os próprios juros.

## E se houver uma amortização?

Considere um contrato simples de 1.000 reais a 2% ao mês. Após três meses o devedor paga 260 reais. Suponha que o contrato destine o pagamento primeiro aos juros vencidos, abatendo o restante do principal. Os juros são $1\,000\cdot0{,}02\cdot3=60$. Sobram 200 para reduzir a dívida a 800. A partir daí cada mês gera 16 reais de juros, e depois de mais dois meses o saldo é 832 reais. O pagamento mudou o capital sobre o qual calculamos os juros seguintes.

:::tente
A juros simples de $1{,}5\%$ ao mês, em quanto tempo um capital de 800 reais chega a 884 reais, sem outros pagamentos?
:::resposta
Faltam $884-800=84$ reais de juros. Cada mês rende $800\cdot0{,}015=12$ reais. Logo são necessários $84/12=7$ meses.
:::
