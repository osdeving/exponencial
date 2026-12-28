---
id: systems-problems
topicId: linear-systems
title: Problemas com Sistemas
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Como extrair duas condições independentes e interpretar o resultado.
status: ready
goals:
  - Montar sistemas por texto
  - Interpretar solução
  - Comparar métodos
prerequisites:
tags:
canonicalIds:
  - ALG.05.07
---
Uma caixa contém 11 peças, umas de 2 g e outras de 5 g. O conteúdo pesa 37 g. Se $x$ e $y$ contam, respectivamente, as leves e as pesadas, as duas contagens dão $x+y=11$ e $2x+5y=37$. O primeiro total é de peças e o segundo, de gramas.

## Substituição ou eliminação

Por substituição, $x=11-y$ leva a $22-2y+5y=37$. Assim $3y=15$, $y=5$ e $x=6$.

Por eliminação, subtraia o dobro da primeira equação da segunda. Sobram os mesmos $3y=15$. Isso equivale a pesar as peças como se todas fossem leves e atribuir a cada pesada os $3$ g excedentes.

Se o peso fosse $38$ g, obteríamos $y=16/3$. O sistema ainda teria solução real, mas não existiria tal caixa de peças inteiras.
