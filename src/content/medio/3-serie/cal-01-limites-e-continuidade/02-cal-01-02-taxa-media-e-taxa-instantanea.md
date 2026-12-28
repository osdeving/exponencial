---
id: cal-01-limites-e-continuidade-cal-01-02
topicId: cal-01-limites-e-continuidade
title: Taxa média e taxa instantânea
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Passar de uma velocidade média à velocidade em um instante.
status: ready
goals:
  - Passar de uma velocidade média à velocidade em um instante
prerequisites:
tags:
  - cal-01-02
  - ponte
canonicalIds:
  - CAL.01.02
---
# Taxa média e taxa instantânea

Um móvel percorre uma reta com posição $s(t)$ em metros e tempo em segundos. A velocidade média no intervalo de $t$ a $t+h$ é a variação de posição dividida pelo tempo decorrido, $[s(t+h)-s(t)]/h$ para $h>0$.

Se esse quociente tem um limite comum para incrementos positivos e negativos tendendo a zero, o limite define a velocidade instantânea num instante interior.

## Exemplo resolvido

Para $s(t)=t^2$, em $t=3$ temos $[(3+h)^2-9]/h=(6h+h^2)/h=6+h$ com $h\ne0$. No intervalo de 3 a 4 a média é 7. Em intervalos cada vez menores perto de 3, o quociente tende a 6 metros por segundo.

Substituir $h=0$ no quociente original causa divisão por zero. Cancelar para $h\ne0$ primeiro é o que permite examinar a aproximação.
