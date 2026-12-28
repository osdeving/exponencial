---
id: set-03-relacoes-e-correspondencias-set-03-04
topicId: set-03-relacoes-e-correspondencias
title: Representações por conjunto, tabela, diagrama e gráfico
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Traduzir uma relação entre tabela, setas e gráfico.
status: ready
goals:
  - Traduzir uma relação entre tabela, setas e gráfico
prerequisites:
tags:
  - set-03-04
canonicalIds:
  - SET.03.04
---
# Representações por conjunto, tabela, diagrama e gráfico

Cada par $(x,y)$ de uma relação pode virar uma linha de tabela, uma seta de $x$ para $y$ ou um ponto de abscissa $x$ e ordenada $y$. Alteramos a representação, mantendo a informação de quais pares são admitidos.

## Exemplo resolvido

Para $x\in\{-1,0,2\}$ e $y=2x+1$, as substituições dão $-1,1,5$. A tabela tem três linhas e as setas são $-1\mapsto-1$, $0\mapsto1$ e $2\mapsto5$. Os três pontos do gráfico são $(-1,-1),(0,1),(2,5)$.

Unir os pontos por segmentos introduziria, por exemplo, $(1,3)$. A entrada 1 não faz parte do domínio dado.

## Conferir as representações

| Entrada $x$ | Substituição | Saída $y$ |
| --- | --- | --- |
| $-1$ | $2(-1)+1$ | $-1$ |
| $0$ | $2(0)+1$ | $1$ |
| $2$ | $2(2)+1$ | $5$ |

![As setas de menos um, zero e dois levam a menos um, um e cinco. No plano há apenas os três pontos correspondentes.](/content-assets/fundamental/relacao-finita.svg)

No diagrama, o conjunto de chegada foi escolhido como $\{-1,1,3,5\}$. A ausência de seta para 3 informa que esse elemento ficou fora da imagem. No gráfico, o contradomínio escolhido não pode ser recuperado apenas olhando os pontos. Poderíamos ampliar o conjunto de chegada sem alterar nenhum dos pares.

Para testar se uma relação é função no domínio declarado, percorra cada entrada do diagrama. Uma seta saindo dela é obrigatória. Duas setas para valores diferentes são proibidas. No gráfico, os pontos com a mesma primeira coordenada ficam na mesma vertical. Por isso a linha vertical de cada entrada do domínio deve encontrar o gráfico **exatamente uma vez**. Fora do domínio, não haverá ponto.

## Um gráfico com mudança de regra

Uma taxa é de 4 reais para tempos $0<t\le1$ hora e de 7 reais para $1<t\le2$ horas. O gráfico é formado por dois segmentos horizontais. Na primeira altura a ponta em $t=1$ é preenchida. Na segunda altura a ponta correspondente é aberta. O cliente que usa uma hora exata paga 4 reais. A convenção nos extremos impede que uma mesma hora receba duas tarifas.

:::tente
Acrescente o par $(1,1)$ à relação dos três pontos e inclua 1 no domínio. Ela continua sendo uma função? E se acrescentássemos $(0,3)$ no lugar desse novo par, mantendo o domínio original?
:::resposta
Com $(1,1)$ há uma única imagem para cada entrada. As entradas 0 e 1 compartilham a saída 1, o que impede injetividade, mas ainda temos uma função. Com $(0,3)$ a vertical de zero encontra dois pontos, pois $(0,1)$ já estava registrado. Essa segunda relação não é função.
:::
