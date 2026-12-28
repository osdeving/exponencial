---
id: cal-04-outros-topicos-avancados-cal-04-01
topicId: cal-04-outros-topicos-avancados
title: Equações diferenciais elementares
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Testar uma solução de equação diferencial e usar a condição inicial.
status: ready
goals:
  - Testar uma solução de equação diferencial e usar a condição inicial
prerequisites:
tags:
  - cal-04-01
  - elementar
canonicalIds:
  - CAL.04.01
---
# Equações diferenciais elementares

Em uma equação diferencial, a incógnita é uma função e a equação menciona uma ou mais derivadas. Verificar uma proposta consiste em derivá-la e substituir, respeitando o intervalo. A condição inicial fornece um valor da função em um ponto.

Quando $y'=g(t)$, procure uma primitiva de $g$. Em um intervalo, a constante de integração é determinada por uma condição inicial.

## Exemplo resolvido

Um reservatório recebe água à taxa $2t+1$ litros por minuto, com $t\ge0$ e volume inicial de 5 litros. Procuramos $V'(t)=2t+1$. A função $V(t)=t^2+t+C$ tem a taxa pedida. Como $V(0)=5$, vem $C=5$ e $V(3)=17$ litros, enquanto houver capacidade.

A função $t^2+t$ satisfaz a equação da taxa, mas deixa o tanque vazio no instante inicial.
