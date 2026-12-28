---
id: probability-basics
topicId: statistics-probability
title: Experimentos Aleatórios e Probabilidade Básica
difficulty: Médio
estimatedMinutes: 18
order: 3
summary: Trabalha espaço amostral simples e chance de eventos.
status: ready
goals:
  - Descrever espaço amostral
  - Calcular probabilidades simples
  - Interpretar resultados
prerequisites:
  - Frações
  - Porcentagem
  - Tabelas
tags:
canonicalIds:
  - DAT.04.01
  - DAT.04.02
  - DAT.04.03
  - DAT.04.04
  - DAT.04.05
  - DAT.04.06
  - DAT.04.09
---
## Dois resultados podem ter chances diferentes

Uma sacola contém três bolas vermelhas e duas azuis, iguais em tamanho e peso. Misturamos as bolas e retiramos uma ao acaso, supondo que todas tenham a mesma chance. Embora haja duas cores, o vermelho dispõe de três maneiras de aparecer e o azul de apenas duas.

Para distinguir essas maneiras, numere as bolas. O conjunto $S=\{V_1,V_2,V_3,A_1,A_2\}$ lista os resultados possíveis do **experimento aleatório**. Antes da retirada conhecemos a lista, mas ainda não sabemos qual bola sairá. Chamamos essa lista de **espaço amostral**. Um **evento** é um subconjunto desse espaço. O evento “sair azul” reúne $A_1$ e $A_2$.

Como as cinco chances são iguais e somam 1, cada uma vale $1/5$. Só pode sair uma bola. Por isso podemos somar as chances dos dois casos favoráveis, obtendo $1/5+1/5=2/5=40\%$.

## Quando basta contar

O argumento se repete sempre que há um número finito de resultados igualmente prováveis. Se forem $n$, cada um terá chance $1/n$. Um evento $E$ com $k$ desses resultados terá

$$
P(E)=\frac{\text{número de resultados favoráveis}}{\text{número de resultados possíveis}}=\frac{k}{n}.
$$

Em um dado comum e honesto, $S=\{1,2,3,4,5,6\}$. O evento “sair par” contém $2,4,6$, logo sua probabilidade é $3/6=1/2$. Sair 7 é impossível. O conjunto favorável é vazio e a probabilidade é $0/6=0$.

Para sair mais de 4, servem 5 e 6. Para o contrário, servem 1, 2, 3 e 4. Os dois eventos cobrem a lista toda, sem sobreposição. Se $E^c$ denota o **complementar** de $E$, temos $P(E)+P(E^c)=1$. Portanto a chance de sair no máximo 4 é $1-2/6=2/3$.

## Dois lançamentos da mesma moeda

Suponha uma moeda justa e lançamentos independentes. Mesmo sabendo o resultado do primeiro, a chance de cara no segundo continua sendo $1/2$. Escreva $C$ para cara e $K$ para coroa.

![Espaço amostral de dois lançamentos de moeda](/content-assets/fundamental/probability-sample-space.svg)

A primeira letra marca o primeiro lançamento. Assim $CK$ e $KC$ são resultados diferentes. Cada uma das duas possibilidades iniciais se divide em duas igualmente prováveis, dando quatro sequências de chance $1/4$. Duas caras só aparecem em $CC$. Já o evento “pelo menos uma cara” inclui $CC,CK,KC$. Também podemos excluir a única sequência sem cara, $KK$, obtendo $1-1/4=3/4$.

:::tente
Depois de duas caras seguidas, aumenta a chance de coroa no próximo lançamento?
:::resposta
Não. A hipótese de independência mantém a chance de coroa em $1/2$ após qualquer sequência já observada. As duas continuações de $CC$, ou seja, $CCC$ e $CCK$, têm a mesma probabilidade.
:::

## Comparar previsão e observação

| Lançamentos | Caras observadas | Frequência de caras |
| --- | --- | --- |
| 10 | 7 | 70% |
| 100 | 53 | 53% |
| 1.000 | 508 | $50{,}8\%$ |

A tabela ilustra uma sequência possível. Nos mil lançamentos houve oito caras a mais que a metade, mas o excesso representa apenas $8/1\,000=0{,}8\%$ do total. Com muitas repetições independentes nas mesmas condições, torna-se provável observar uma frequência relativa próxima da probabilidade teórica. A aproximação pode piorar de uma etapa para outra.

## Exercícios sugeridos

1. Escreva o espaço amostral do lançamento de um dado.
2. No dado, qual é a probabilidade de sair número maior que $2$?
3. No dado, qual é a probabilidade de sair múltiplo de $3$?
4. Em uma urna há $3$ bolas vermelhas e $2$ azuis. Qual é a probabilidade de retirar uma bola azul?
5. Ao lançar duas moedas, qual é a probabilidade de sair exatamente uma cara?
6. Explique por que $50\%$ de chance não significa alternância perfeita entre cara e coroa.
