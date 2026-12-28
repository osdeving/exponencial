---
id: systems-substitution
topicId: linear-systems
title: Método da Substituição
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Por que substituir uma variável pelo seu valor preserva as soluções.
status: ready
goals:
  - Isolar variáveis
  - Substituir corretamente
  - Verificar solução
prerequisites:
tags:
canonicalIds:
  - ALG.05.02
  - ALG.05.03
  - ALG.05.04
---
Se $y=2x-1$, todo par admissível tem a forma $(x,2x-1)$. Impor outra igualdade $3x-2y=4$ equivale a exigir $3x-2(2x-1)=4$ para a primeira coordenada. Depois de determinar $x$, reconstruímos $y$. Assim cada solução do sistema fornece uma solução da equação reduzida e vice-versa.

## Parênteses na substituição

Abra os parênteses. De $3x-4x+2=4$ vem $-x=2$, portanto $x=-2$. Voltando à expressão inicial, $y=2(-2)-1=-5$. Na segunda equação, $3(-2)-2(-5)=-6+10=4$.

Substituir apenas parte de $y$ daria $3x-4x-1$. O número $-1$ também faz parte da expressão multiplicada por $-2$. Um teste em $x=0$ já distingue os resultados.

## Adição e comparação

Considere as equações $2x+3y=12$ e $x-y=1$. Pelo **método da adição**, multiplique a segunda por três. Somando $3x-3y=3$ à primeira, vem $5x=15$, logo $x=3$. Na segunda equação, $3-y=1$ dá $y=2$.

A soma sozinha não substitui o sistema. Conservamos uma equação e substituímos a outra pela soma. A operação é reversível, pois subtrair a equação conservada com o mesmo multiplicador recupera a anterior.

Pelo **método da comparação**, isole a mesma incógnita nas duas igualdades. Encontramos $x=(12-3y)/2$ e $x=1+y$. Os dois valores de $x$ precisam coincidir. Portanto $12-3y=2+2y$, dando $10=5y$ e $y=2$. Substituir em qualquer expressão de $x$ devolve $3$.

Quando os coeficientes de uma incógnita já são opostos, a adição poupa trabalho. Se a mesma letra já está isolada nas duas condições, a comparação é imediata.
