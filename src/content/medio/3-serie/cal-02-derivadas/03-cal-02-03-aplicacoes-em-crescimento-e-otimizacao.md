---
id: cal-02-derivadas-cal-02-03
topicId: cal-02-derivadas
title: Aplicações em crescimento e otimização
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Verificar um máximo comparando todos os valores admissíveis.
status: ready
goals:
  - Verificar um máximo comparando todos os valores admissíveis
prerequisites:
tags:
  - cal-02-03
canonicalIds:
  - CAL.02.03
---
# Aplicações em crescimento e otimização

Num máximo interior de uma função derivável, os incrementos na saída são não positivos para deslocamentos pequenos. Dividindo pelos deslocamentos à direita, os quocientes são não positivos. À esquerda são não negativos. O limite comum só pode ser zero. O argumento para mínimo inverte as desigualdades.

Uma derivada positiva em todo um intervalo implica crescimento ali pelo teorema do valor médio. Esse teorema, aqui enunciado, garante que, entre duas entradas de um intervalo fechado com função contínua e derivável no interior, alguma derivada interna coincide com a taxa média.

## Exemplo resolvido

Um retângulo de perímetro 20 tem lados $x$ e $10-x$, com $0<x<10$. A área é $10x-x^2$ e sua derivada é $10-2x$. O candidato é $x=5$. Para confirmar sem depender de outro teorema, reescreva $A=25-(x-5)^2$. O quadrado é não negativo e só zera em 5. A área máxima é 25.

A condição $f'(a)=0$ sozinha não garante extremo. Para $x^3$ na origem, o quociente $h^3/h=h^2$ tende a zero, mas a função assume sinais opostos de cada lado.
