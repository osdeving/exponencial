---
id: age-05-vetores-age-05-03
topicId: age-05-vetores
title: Módulo, direção e sentido
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Comparar módulo, direção e sentido de dois vetores não nulos.
status: ready
goals:
  - Comparar módulo, direção e sentido de dois vetores não nulos
prerequisites:
tags:
  - age-05-03
canonicalIds:
  - AGE.05.03
---
## Módulo, direção e sentido

O módulo é o comprimento da seta. A direção é a da reta que a contém, considerada também em todas as suas paralelas. O sentido distingue as duas orientações possíveis nessa direção.

Para $v=(a,b)$, Pitágoras fornece $\lVert v\rVert=\sqrt{a^2+b^2}$. Para obter uma seta unitária na mesma direção e sentido, divida cada componente pelo módulo. O quadrado do novo comprimento vale $(a^2+b^2)/(a^2+b^2)=1$.

### Mesma direção, sentidos opostos

Tome $v=(3,-4)$ e $w=(-6,8)$. O módulo de $v$ é $5$. Como $w=-2v$, seu módulo é $10$ e o sentido se inverte. O vetor unitário de mesmo sentido de $v$ é $(3/5,-4/5)$.

O vetor nulo não tem direção ou sentido definidos. Tentar normalizá-lo exigiria dividir por zero.
