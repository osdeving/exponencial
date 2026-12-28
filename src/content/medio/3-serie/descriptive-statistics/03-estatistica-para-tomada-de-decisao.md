---
id: descriptive-decision
topicId: descriptive-statistics
title: Estatística para Tomada de Decisão
difficulty: Difícil
estimatedMinutes: 19
order: 3
summary: Escolher uma medida de acordo com a decisão.
status: ready
goals:
  - Escolher uma medida de acordo com a decisão
prerequisites:
tags:
canonicalIds:
  - DAT.02.03
  - DAT.02.04
  - DAT.02.05
  - DAT.02.06
  - DAT.02.10
---
## O tempo típico e a soma das esperas

Ao organizar uma fila, podemos querer saber quanto espera o usuário que está no meio da lista ou quantas horas de espera se acumulam ao longo do dia. Uma única ocorrência muito longa afeta bastante a segunda resposta. Para medir o efeito, acompanhe o que muda quando o maior tempo passa de 8 a 48 minutos.

Com as cinco esperas de 2, 3, 3, 4 e 8 minutos, o total é 20 e a média é 4. Aumentar a última espera em 40 minutos acrescenta $40/5=8$ à média e mantém o terceiro lugar da lista ocupado pelo mesmo valor.

A média divide o total pelo número de observações. A mediana, após ordenar, é o termo central ou a média dos dois centrais. A moda é um valor de frequência máxima. Para orçar o custo total interessa a média. Para descrever o centro de dados com valores extremos, a mediana costuma ser mais informativa.

## Exemplo resolvido

Os tempos de espera, em minutos, foram 2, 3, 3, 4 e 48. O total é 60, logo a média é 12. A mediana e a moda são 3. Usar 3 para estimar o total daria 15 minutos, ignorando o custo da espera longa.

Ao reunir turmas, multiplique a média de cada turma pelo seu tamanho para recuperar os totais. Uma média simples das médias pode dar peso excessivo à turma menor.

## As duas turmas

Um sistema atende 90 pedidos pela manhã, com média de 2 minutos, e 10 à tarde, com média de 12 minutos. O tempo de espera acumulado é $90\cdot2+10\cdot12=300$ minutos. Dividindo pelos 100 pedidos, obtemos 3 minutos por pedido. A conta $(2+12)/2=7$ responderia a outra pergunta. Ela atribui a mesma importância a cada turno, independentemente do volume de serviço.

Em geral, se $n_1$ e $n_2$ são os tamanhos de dois grupos disjuntos e $m_1$ e $m_2$ suas médias, a média conjunta é

$$
\frac{n_1m_1+n_2m_2}{n_1+n_2}.
$$

Cada média entra com peso igual à fração de pedidos do respectivo grupo. Por isso o resultado deve ficar entre as médias dos dois grupos.

## Uma pergunta que a média deixa em aberto

A meta da equipe é atender pelo menos 90% dos pedidos em até cinco minutos. Cem pedidos de três minutos cada cumpririam a meta. Se 80 pedidos demorassem um minuto e os outros 20 demorassem onze, o total ainda seria $80+220=300$ minutos, mas só 80% cumpririam o prazo. Para acompanhar a meta, a equipe precisa contar os pedidos dentro do prazo e dividir pelo total de pedidos.

Se a contagem incluir apenas quem esperou até ser atendido, clientes que desistiram da fila ficarão de fora. É preciso definir antes da coleta como registrar as desistências e a qual população a conclusão se aplica.

:::tente
Uma turma com 20 estudantes teve média 6. Depois de incluir as notas de mais cinco estudantes, a média passou para $6{,}4$. Qual foi a média dos cinco?
:::resposta
A soma inicial era $20\cdot6=120$. A nova é $25\cdot6{,}4=160$. Os cinco acrescentaram 40 pontos, portanto sua média foi $40/5=8$.
:::
