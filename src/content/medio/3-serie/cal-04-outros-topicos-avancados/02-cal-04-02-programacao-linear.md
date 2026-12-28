---
id: cal-04-outros-topicos-avancados-cal-04-02
topicId: cal-04-outros-topicos-avancados
title: Programação linear
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Otimizar uma expressão linear sob restrições.
status: ready
goals:
  - Otimizar uma expressão linear sob restrições
prerequisites:
tags:
  - cal-04-02
canonicalIds:
  - CAL.04.02
---
## Duas linhas de produção e um recurso comum

Uma oficina dispõe de cinco horas de máquina. Cada hora dedicada à peça A rende três unidades de lucro. Cada hora dedicada à B rende duas. O material especial da peça A basta para três horas. Podemos dividir o tempo em frações de hora.

Chamemos de $x$ e $y$ os tempos dedicados a A e B. O par $(2,3)$ ocupa as cinco horas e rende $3\cdot2+2\cdot3=12$. Já $(4,1)$ renderia 14, mas requer material demais. A escolha precisa respeitar ao mesmo tempo o limite de horas e o de matéria-prima.

Em programação linear escolhemos variáveis reais, uma expressão linear a maximizar ou minimizar e igualdades ou desigualdades lineares que limitam as escolhas. A região viável contém as escolhas que satisfazem todas as restrições.

Em um polígono convexo fechado e limitado, cada ponto é uma média ponderada dos vértices com pesos não negativos de soma 1. A expressão linear mantém essa média, portanto não ultrapassa o maior valor num vértice.

## Exemplo resolvido

Maximize $3x+2y$ com $x,y\ge0$, $x+y\le5$ e $x\le3$. Reescreva $3x+2y=2(x+y)+x\le10+3=13$. Para haver igualdade, escolha $x=3$ e $y=2$. O par é viável e atinge o limite. Isso prova o máximo.

Uma restrição estrita pode impedir que o limite seja atingido. Para $0\le x<3$, sempre há um valor permitido entre $x$ e 3. Não há máximo.

## O desenho das restrições

No primeiro quadrante, trace o segmento que liga $(0,5)$ a $(5,0)$. Os pontos abaixo dele ou sobre ele atendem ao limite de tempo. A reta vertical $x=3$ corta esse segmento em $(3,2)$. Descarte a parte à direita dessa reta. Sobram os seguintes cantos do polígono.

| Horas em A | Horas em B | Lucro |
| --- | --- | --- |
| 0 | 0 | 0 |
| 3 | 0 | 9 |
| 3 | 2 | 13 |
| 0 | 5 | 10 |

A razão geométrica para testar os cantos pode ser vista ao traçar uma horizontal por um ponto interior. O lucro varia em linha reta ao longo dessa seção, ficando entre os valores nas duas pontas. Cada ponta, por sua vez, está em um lado do polígono e seu lucro fica entre os dos dois vértices desse lado. Logo algum vértice rende pelo menos tanto quanto o ponto escolhido.

## Dois motivos para não haver uma resposta ótima

Se a encomenda exigir pelo menos 6 horas de serviço mas a máquina só estiver disponível por 5, as desigualdades $x+y\ge6$ e $x+y\le5$ se contradizem. A região viável é vazia. Se retirarmos o limite de tempo e conservarmos apenas $0\le x\le3$ e $y\ge0$, há muitas escolhas viáveis. Agora o lucro pode crescer sem limite aumentando $y$. No primeiro caso não existe produção possível. No segundo, falta um teto para o lucro.

:::tente
Se o lucro por hora de A cair para duas unidades, qual será a melhor distribuição do tempo?
:::resposta
O lucro passa a $2(x+y)$. Atinge 10 quando $x+y=5$. Todo o segmento entre $(0,5)$ e $(3,2)$ é ótimo, inclusive os pontos que não são vértices.
:::
