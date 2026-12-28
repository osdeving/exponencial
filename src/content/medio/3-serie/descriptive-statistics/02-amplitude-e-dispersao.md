---
id: descriptive-dispersion
topicId: descriptive-statistics
title: Amplitude e Dispersão
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Medir a dispersão em torno da média.
status: ready
goals:
  - Medir a dispersão em torno da média
prerequisites:
tags:
canonicalIds:
  - DAT.02.01
  - DAT.02.02
  - DAT.02.07
  - DAT.02.08
  - DAT.02.09
  - DAT.02.10
---
## Tempos iguais em média, esperas bem diferentes

Um programa executou três tarefas em 4, 4 e 4 segundos. Outro levou 2, 4 e 6 segundos. Ambos gastaram 12 segundos e têm a mesma média. Se cada tarefa precisa terminar em até 5 segundos, só o primeiro cumpriu os três prazos.

A diferença entre os tempos extremos já separa esses dois casos. Mas compare as listas $(2,4,4,4,6)$ e $(2,2,4,6,6)$. Ambas têm média 4 e extremos 2 e 6. A primeira reúne três observações bem no centro. A segunda tem quatro nas pontas.

A amplitude é o maior valor menos o menor. Para levar em conta todas as observações, meça cada desvio em relação à média. Como a soma dos desvios é zero, a média simples desses desvios não distingue dados concentrados de dados dispersos.

Na variância populacional, elevamos os desvios ao quadrado e tomamos a média dos quadrados. A raiz quadrada é o desvio padrão, expresso na unidade original.

## Exemplo resolvido

Os tempos 2, 4 e 6 segundos têm média 4 e amplitude 4. Os desvios são $-2,0,2$, de soma zero. Os quadrados somam 8. Portanto a variância populacional é $8/3$ segundos quadrados e o desvio padrão é $\sqrt{8/3}$ segundos.

Aqui os três tempos são toda a população de interesse. Na estimativa usual da variância populacional por amostra aleatória independente com média desconhecida, usa-se o divisor $n-1$ para $n>1$.

## Por que os desvios se anulam?

Chame a média dos $n$ valores de $\bar x$. Somar os desvios equivale a somar as observações e subtrair a média $n$ vezes. Pela definição da média,

$$
\sum_{i=1}^n(x_i-\bar x)=\sum_{i=1}^n x_i-n\bar x=0.
$$

Tomar o valor absoluto de cada desvio resolveria o problema dos sinais e daria outra medida, o desvio médio absoluto em relação à média. Elevar ao quadrado também impede o cancelamento e dá peso maior aos desvios grandes. Um desvio de 4 contribui com 16, quatro vezes a contribuição de um desvio de 2.

Nas duas listas com cinco observações, a primeira soma de quadrados é $4+0+0+0+4=8$. A segunda dá $4+4+0+4+4=16$. As variâncias populacionais são $8/5$ e $16/5$. O segundo desvio padrão é $\sqrt2$ vezes o primeiro.

## Quanto vale um desvio padrão?

Para comparar uma observação com a média em unidades de desvio padrão, subtraia a média e divida pelo desvio padrão positivo. No segundo programa, o tempo de 6 segundos fica $(6-4)/\sqrt{8/3}=\sqrt{3/2}$ desvios padrão acima da média. Essa medida é chamada **escore padronizado**. Converter tudo para milissegundos multiplica cada desvio por mil. A variância cresce por um fator de um milhão, e sua raiz cresce por mil. O quociente padronizado permanece o mesmo. No primeiro programa, todos os tempos são iguais e essa divisão fica indefinida.

:::tente
Se cada tarefa passar a ter dois segundos adicionais de preparação, como mudam a média e o desvio padrão?
:::resposta
A média aumenta dois segundos. Cada tempo e a média aumentam juntos, logo $(x_i+2)-(\bar x+2)=x_i-\bar x$. Os desvios permanecem iguais, assim como o desvio padrão.
:::
