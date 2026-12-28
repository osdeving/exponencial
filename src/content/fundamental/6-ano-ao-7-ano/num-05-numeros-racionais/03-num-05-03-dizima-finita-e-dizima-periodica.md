---
id: num-05-numeros-racionais-num-05-03
topicId: num-05-numeros-racionais
title: Dízima finita e dízima periódica
difficulty: Médio
estimatedMinutes: 20
order: 3
summary: Prever se a divisão termina ou passa a repetir algarismos.
status: ready
goals:
  - Prever se a divisão termina ou passa a repetir algarismos
prerequisites:
tags:
  - num-05-03
canonicalIds:
  - NUM.05.03
---
# Dízima finita e dízima periódica

Dividindo 1 por 8, a conta acaba em três casas. Dividindo 1 por 6, logo parece que o algarismo 6 nunca mais vai embora. Para ter certeza, escreva os restos ao lado do quociente.

## O que uma casa decimal deixa para a próxima

Na divisão de 1 por 6, temos zero unidade inteira e sobra uma unidade. Trocando-a por dez décimos, damos um décimo a cada uma das seis partes. Sobram quatro décimos.

| Casa | Conta | Resto |
| --- | --- | --- |
| décimos | $10=1\cdot6+4$ | 4 |
| centésimos | $40=6\cdot6+4$ | 4 |
| milésimos | $40=6\cdot6+4$ | 4 |

Terminamos a segunda linha exatamente na situação da primeira. A unidade de medida se tornou menor, mas a conta que decide o algarismo é a mesma. Por isso $1/6=0{,}1666\ldots=0{,}1\overline6$. O algarismo 1 inicial não se repete. A barra cobre apenas o 6.

Ver o mesmo algarismo duas vezes não basta para identificar um período. Por exemplo, $1/1200=0{,}0008\overline3$ tem três zeros seguidos antes de começar a repetição dos três. Em $1/18=0{,}0555\ldots$ o ciclo é visível cedo. Já em $1/101=0{,}00990099\ldots$ aparecem dois zeros logo no começo. Declarar, por esse fato, que só haveria zeros levaria ao absurdo de concluir que a fração vale zero.

## Por que todo racional termina ou se repete

Seja $b$ um divisor inteiro positivo. O resto de uma divisão por $b$ só pode ser $0,1,\ldots,b-1$. Se for zero, já distribuímos tudo. Se jamais for zero, dispomos de apenas $b-1$ restos possíveis para preencher uma lista sem fim.

Depois de registrar $b$ restos não nulos, pelo menos um deles terá aparecido duas vezes. A partir de um resto $r$, a conta seguinte consiste em dividir $10r$ por $b$. Como quociente inteiro e resto são determinados, voltar ao mesmo $r$ obriga a repetir todos os passos que vieram depois dele. Isso explica tanto a existência de um período quanto o limite de $b-1$ casas para seu comprimento.

Para um programador, o resto é toda a informação necessária para continuar a divisão. Guardar a primeira posição de cada resto informa inclusive onde pôr a barra. O teste de parada é encontrar o resto zero ou um resto já registrado.

## Como prever se haverá uma última casa

Suponha que $a/b$ esteja reduzida. Se ela termina depois de $k$ casas, então vale $M/10^k$ para algum inteiro $M$. Da igualdade $a10^k=bM$ concluímos que os fatores primos de $b$ devem aparecer em $10^k$, com as respectivas multiplicidades. Não podem vir de $a$, pois os dois termos da fração já não têm fator comum maior que 1.

Ora, $10^k=2^k5^k$. Só podem ocorrer os primos 2 e 5 no denominador. Reciprocamente, se $b=2^u5^v$, tome para $k$ o maior dos dois expoentes. A potência $10^k$ contém todos os fatores de $b$. Basta completar os fatores que faltam para obter uma fração decimal.

Por exemplo, $40=2^3\cdot5$. Para chegar a $2^35^3=1000$ faltam dois fatores 5. Assim, $7/40=175/1000=0{,}175$. Já em $7/30$ persiste um fator 3 no denominador, qualquer que seja a potência de dez usada.

:::tente
Sem dividir, decida quais das três frações $3/12$, $7/12$ e $9/45$ admitem escrita decimal finita.
:::resposta
Reduza primeiro. $3/12=1/4$ e $9/45=1/5$ terminam. Em $7/12$, a fração já está reduzida e $12=2^2\cdot3$ contém um fator proibido. Usar o denominador antes da redução levaria a duas conclusões erradas.
:::

## Uma repetição que nunca se estabelece

Na escrita $0{,}101001000100001\ldots$, ponha entre dois algarismos 1 sucessivos um zero a mais a cada vez. Nenhum bloco fixo explica o trecho final. Se esse bloco contivesse 1, o número de zeros seguidos ficaria limitado. Se contivesse apenas zeros, não apareceria outro 1. As duas possibilidades falham. Pelo resultado que acabamos de provar, esse número não é racional.
