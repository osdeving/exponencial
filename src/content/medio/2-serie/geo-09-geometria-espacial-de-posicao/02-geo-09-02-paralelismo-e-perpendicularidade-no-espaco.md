---
id: geo-09-geometria-espacial-de-posicao-geo-09-02
topicId: geo-09-geometria-espacial-de-posicao
title: Paralelismo e perpendicularidade no espaço
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Usar duas direções independentes para testar perpendicularidade a um plano.
status: ready
goals:
  - Usar duas direções independentes para testar perpendicularidade a um plano
prerequisites:
tags:
  - geo-09-02
canonicalIds:
  - GEO.09.02
---
## Paralelismo e perpendicularidade no espaço

Uma reta perpendicular a um plano precisa formar ângulo reto com todas as retas do plano que passam pelo pé da perpendicular. Basta conferir duas delas, desde que sejam distintas e concorrentes nesse pé.

A razão é que qualquer deslocamento no plano se decompõe numa soma de múltiplos dessas duas direções, como os lados de um paralelogramo. Se a projeção de ambas na reta é zero, a projeção de qualquer dessas somas também é zero.

### Teste no piso

No plano $z=0$, tome as direções $(1,0,0)$ e $(0,1,0)$. Uma direção $(a,b,c)$ perpendicular à primeira precisa ter $a=0$. A segunda impõe $b=0$. Só resta $(0,0,c)$, com $c\ne0$, uma direção vertical.

Uma única verificação não basta. A direção $(0,1,0)$ é perpendicular ao eixo $x$ e, ainda assim, está no piso.
