---
id: cal-03-integrais-cal-03-01
topicId: cal-03-integrais
title: Área sob curva como acumulação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Aproximar uma acumulação por faixas e controlar o erro.
status: ready
goals:
  - Aproximar uma acumulação por faixas e controlar o erro
prerequisites:
tags:
  - cal-03-01
canonicalIds:
  - CAL.03.01
---
# Área sob curva como acumulação

Se uma taxa é constante, multiplicá-la pelo tempo dá o total. Quando varia, dividimos o tempo em intervalos pequenos e somamos produtos de taxa por duração. Para uma função contínua, essas somas se aproximam de uma integral definida quando o maior comprimento dos intervalos tende a zero.

Para uma função não negativa, a interpretação geométrica é a área entre o gráfico e o eixo horizontal.

## Exemplo resolvido

Para $f(x)=x$ em $[0,2]$, duas faixas de largura 1 dão soma inferior $0+1=1$ e superior $1+2=3$. Com $n$ faixas iguais, cada diferença de altura é $2/n$. A diferença entre as somas é $n(2/n)^2=4/n$ e tende a zero. A região é um triângulo de base 2 e altura 2, de área 2.

Somar só as alturas ignora a largura. Ao dobrar o número de faixas, a largura de cada uma cai pela metade.
