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
# Programação linear

Em programação linear escolhemos variáveis reais, uma expressão linear a maximizar ou minimizar e igualdades ou desigualdades lineares que limitam as escolhas. A região viável contém as escolhas que satisfazem todas as restrições.

Em um polígono convexo fechado e limitado, cada ponto é uma média ponderada dos vértices com pesos não negativos de soma 1. A expressão linear mantém essa média, portanto não ultrapassa o maior valor num vértice.

## Exemplo resolvido

Maximize $3x+2y$ com $x,y\ge0$, $x+y\le5$ e $x\le3$. Reescreva $3x+2y=2(x+y)+x\le10+3=13$. Para haver igualdade, escolha $x=3$ e $y=2$. O par é viável e atinge o limite. Isso prova o máximo.

Uma restrição estrita pode impedir que o limite seja atingido. Para $0\le x<3$, sempre há um valor permitido entre $x$ e 3. Não há máximo.
