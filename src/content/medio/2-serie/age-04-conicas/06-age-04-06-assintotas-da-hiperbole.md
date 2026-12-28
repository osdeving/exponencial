---
id: age-04-conicas-age-04-06
topicId: age-04-conicas
title: Assíntotas da hipérbole
difficulty: Médio
estimatedMinutes: 15
order: 6
summary: Deduzir as assíntotas e justificar a aproximação da curva a uma reta.
status: ready
goals:
  - Deduzir as assíntotas e justificar a aproximação da curva a uma reta
prerequisites:
tags:
  - age-04-06
canonicalIds:
  - AGE.04.06
---
## Assíntotas da hipérbole

Na hipérbole $x^2/a^2-y^2/b^2=1$, com $a,b>0$, tome o ramo no primeiro quadrante. Temos $y=(b/a)\sqrt{x^2-a^2}$. Para comparar com a reta $y=(b/a)x$, calcule a distância vertical entre os gráficos.

Multiplicando a diferença pelo conjugado e dividindo pelo mesmo número, obtemos

$(b/a)(x-\sqrt{x^2-a^2})=ab/(x+\sqrt{x^2-a^2})$.

O denominador cresce sem limite. A diferença tende a zero, o que justifica chamar essa reta de **assíntota**. Pelas simetrias, as duas assíntotas são $y=\pm(b/a)x$.

### Hipérbole deslocada

Em $(x-2)^2/9-(y+1)^2/4=1$, use coordenadas relativas ao centro $(2,-1)$. Temos $a=3$ e $b=2$. As retas passam pelo centro e satisfazem $y+1=\pm(2/3)(x-2)$.

Zerar o segundo membro da forma reduzida dá as retas, mas os pontos dessas retas não satisfazem a equação original da hipérbole.
