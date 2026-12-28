---
id: analytic-points
topicId: analytic-geometry
title: Distância entre Pontos e Ponto Médio
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Calcular distância, ponto médio e área com diferenças de coordenadas.
status: ready
goals:
  - Calcular distância, ponto médio e área com diferenças de coordenadas
prerequisites:
tags:
canonicalIds:
  - AGE.01.01
  - AGE.01.02
  - AGE.01.03
  - AGE.01.04
  - AGE.01.05
---
## Distância entre Pontos e Ponto Médio

No plano cartesiano, o primeiro número de $(x,y)$ indica a abscissa, o segundo a ordenada. De $A=(x_1,y_1)$ até $B=(x_2,y_2)$, os deslocamentos são $u=x_2-x_1$ e $v=y_2-y_1$.

Um triângulo de catetos $\lvert u\rvert,\lvert v\rvert$ dá $AB=\sqrt{u^2+v^2}$. Para parar no ponto médio, faça metade de cada deslocamento. Assim $M=(x_1+u/2,y_1+v/2)$, o par das médias das coordenadas.

Se o deslocamento de $A$ até $C$ é $(s,t)$, a área do triângulo vale $\lvert ut-vs\rvert/2$. Para ver isso, gire a direção $(u,v)$ um quarto de volta e obtenha $(-v,u)$. A projeção de $(s,t)$ nessa direção mede $\lvert -vs+ut\rvert/AB$, a altura do triângulo. Multiplique pela base $AB$ e divida por dois. Se $A=B$, a área é zero diretamente.

### Uma verificação de alinhamento

Com $A=(1,2)$, $B=(4,6)$, o deslocamento é $(3,4)$. Daí $AB=5$ e $M=(5/2,4)$. Para $C=(7,10)$, o deslocamento é $(6,8)$. A área vale $\lvert3\cdot8-4\cdot6\rvert/2=0$. O ponto $C$ prolonga o segmento na mesma direção.

O valor absoluto é necessário. Trocar os papéis de $B$ e $C$ muda o sinal de $ut-vs$, mas a área geométrica continua igual.
