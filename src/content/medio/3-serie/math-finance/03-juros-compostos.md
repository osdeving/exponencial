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

## Quanto valem hoje muitos pagamentos

Uma loja aceita três pagamentos de 121 reais ao fim de cada um dos próximos três meses. Para uma taxa efetiva de 10% ao mês, os valores de hoje são $121/1{,}1=110$, $121/1{,}1^2=100$ e $121/1{,}1^3=1\,000/11$ reais. Um pagamento mais distante recebe o fator de desconto mais vezes.

Se $P_j$ é o pagamento no fim do período $j$ e $i>-1$ é constante, o valor de hoje de toda a série é

$$
V=P_0+\sum_{j=1}^{n}\frac{P_j}{(1+i)^j}.
$$

O termo $P_0$ é uma possível entrada. A regra comporta meses sem pagamento, bastando registrar zero. Se quisermos o valor na data $n$, multiplicamos a soma inteira por $(1+i)^n$. Cada parcela vira $P_j(1+i)^{n-j}$, pois faltavam $n-j$ períodos depois de seu pagamento.

### Prestações iguais no fim ou no começo do período

Com $P_0=0$ e $P_1=\cdots=P_n=P$, escreva $v=1/(1+i)$. A soma é $P(v+v^2+\cdots+v^n)$. Multiplique a soma por $v$ e subtraia da expressão original. Todos os termos interiores se cancelam, deixando $V(1-v)=P(v-v^{n+1})$. Para $i\ne0$,

$$
V=P\,\frac{1-(1+i)^{-n}}{i}.
$$

Se $i=0$, o quociente acima é indefinido. A soma original dá diretamente $V=nP$. Se os mesmos pagamentos forem feitos no começo de cada período, do instante zero até $n-1$, cada um recua uma data. O valor de hoje aumenta pelo fator $1+i$ quando $i>0$. A relação multiplicativa vale também para taxas negativas admissíveis, caso em que o valor diminui.

:::tente
Três pagamentos de 121 reais, o primeiro hoje, valem quanto hoje à taxa de 10% por período? Qual seria o valor ao fim do segundo período?
:::resposta
Trazendo as parcelas para hoje obtemos $121+110+100=331$ reais. Levando tudo ao fim do segundo período, $331\cdot1{,}1^2=400{,}51$ reais. A conta direta nessa data é $121\cdot1{,}21+121\cdot1{,}1+121$, que dá o mesmo total.
:::

## A tabela completa de uma dívida

Considere um capital de 9.930 reais, três meses e taxa de 10% ao mês. Usamos uma taxa alta para que as diferenças apareçam em números inteiros. No início do contrato, o saldo devedor é $B_0=9\,930$. A cada mês calculamos os juros sobre o saldo anterior. **Amortização** é a parte do pagamento destinada a reduzir o principal.

$$
J_j=iB_{j-1},\qquad A_j=P_j-J_j,\qquad B_j=B_{j-1}-A_j.
$$

Combinando as expressões, $B_j=(1+i)B_{j-1}-P_j$. Se a prestação nem cobrir os juros, a amortização será negativa e o saldo crescerá. Se a dívida for quitada na última data, $B_n=0$ e a soma das amortizações deve dar o capital inicial.

### Sistema de amortização constante

No SAC dividimos o principal em três partes iguais, $9\,930/3=3\,310$. Os juros diminuem porque incidem sobre saldos cada vez menores. Todos os valores das tabelas estão em reais.

| Mês | Saldo inicial | Juros | Amortização | Prestação | Saldo final |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.930 | 993 | 3.310 | 4.303 | 6.620 |
| 2 | 6.620 | 662 | 3.310 | 3.972 | 3.310 |
| 3 | 3.310 | 331 | 3.310 | 3.641 | 0 |
| Total | — | 1.986 | 9.930 | 11.916 | — |

### Prestações constantes na tabela Price

Na tabela Price, com taxa fixa e pagamentos no fim de cada período, igualamos o valor de hoje das prestações ao capital recebido. A fórmula da série dá

$$
P=\frac{9\,930\cdot0{,}10}{1-(1{,}1)^{-3}}=3\,993.
$$

| Mês | Saldo inicial | Juros | Amortização | Prestação | Saldo final |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.930 | 993 | 3.000 | 3.993 | 6.930 |
| 2 | 6.930 | 693 | 3.300 | 3.993 | 3.630 |
| 3 | 3.630 | 363 | 3.630 | 3.993 | 0 |
| Total | — | 2.049 | 9.930 | 11.979 | — |

No primeiro mês, o SAC amortizou 310 reais a mais. No segundo, o saldo inicial da tabela Price era 310 reais maior e gerou 31 reais adicionais de juros. No terceiro, a diferença de saldo era 320, gerando mais 32. Isso explica os $31+32=63$ reais de diferença nominal. Descontadas à taxa contratada, as duas séries valem os mesmos 9.930 reais na data inicial.

Quando a prestação exata tem mais de duas casas decimais, uma tabela que arredonda para centavos em cada linha pode deixar um pequeno saldo. Na última linha, para quitar, some o saldo inicial do mês aos juros efetivamente apurados. A política de arredondamento precisa ser a mesma em cada conferência.

:::tente
Após a primeira prestação Price, o devedor decide quitar todo o restante no fim do segundo mês, sem tarifa. Quanto paga nessa data? Que juro da tabela deixa de existir?
:::resposta
Após o primeiro mês sobraram 6.930 reais. Durante o segundo, vencem $6\,930\cdot0{,}1=693$ reais de juros. O pagamento único nessa data é de 7.623 reais, o mesmo que $3\,993+3\,630$. Não há saldo durante o terceiro mês, portanto os 363 reais de juros finais deixam de ser gerados.
:::

## Taxa variável, tarifa e valor recebido

Um contrato registra 1.000 reais de dívida, retém 20 reais na liberação e cobra 5% no primeiro mês e 10% no segundo. No fim do primeiro mês há pagamento de 450 reais. O saldo passa a $1\,000\cdot1{,}05-450=600$. No segundo mês serão necessários $600\cdot1{,}10=660$ para liquidá-lo. Uma cobrança adicional de 5 reais em cada data eleva os desembolsos para 455 e 665. Essa tarifa é paga separadamente e não reduz o saldo.

Com taxas diferentes $i_1,\ldots,i_n$, todas maiores que $-1$, o fator de acumulação até a data $j$ é $D_j=(1+i_1)\cdots(1+i_j)$. Um pagamento nessa data vale $P_j/D_j$ na origem. Confira o capital contratual antes das tarifas,

$$
\frac{450}{1{,}05}+\frac{660}{1{,}05\cdot1{,}10}=1\,000.
$$

Para medir o custo dos fluxos efetivos numa única taxa por mês, compare agora os 980 reais líquidos com todos os pagamentos. A taxa equivalente $r$ deve resolver

$$
980=\frac{455}{1+r}+\frac{665}{(1+r)^2}.
$$

A 8% o lado direito vale cerca de 991,43 reais. A 9% fica em cerca de 977,15. Como cada parcela positiva descontada diminui continuamente quando $r$ aumenta, existe uma única taxa entre 8% e 9%. Podemos testar o meio do intervalo e conservar repetidamente a metade que contém a solução. A comparação só faz sentido quando todas as datas, os valores líquidos e o período da taxa estão identificados.

:::tente
Se nenhuma tarifa fosse cobrada e houvesse apenas um pagamento no fim dos dois meses, quanto liquidaria os 1.000 reais? Qual seria a taxa constante equivalente por mês?
:::resposta
O saldo seria $1\,000\cdot1{,}05\cdot1{,}10=1\,155$ reais. A taxa mensal equivalente resolve $(1+r)^2=1{,}155$ com $1+r>0$, logo $r=\sqrt{1{,}155}-1$, cerca de 7,47%. A média aritmética de 5% e 10% daria 7,5% e produziria outro fator acumulado.
:::
