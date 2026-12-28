---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-08
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Projeção ortogonal
difficulty: Médio
estimatedMinutes: 12
order: 8
summary: Encontrar o pé da perpendicular e justificar a menor distância a uma reta.
status: ready
goals:
  - Encontrar o pé da perpendicular e justificar a menor distância a uma reta
prerequisites:
tags:
  - geo-07-08
  - intermediario
canonicalIds:
  - GEO.07.08
---
## Projeção ortogonal

Imagine uma linha reta pintada no chão. De um ponto $P$ fora dela, trace a perpendicular à linha. Chame o encontro de $H$. Esse ponto é a **projeção ortogonal** de $P$ na reta.

Para qualquer outro ponto $Q$ da linha forma-se o triângulo retângulo $PHQ$. Por Pitágoras, $PQ^2=PH^2+HQ^2$. Como $HQ^2>0$, o caminho até $H$ é o mais curto.

### Do ponto à linha horizontal

De $(3,6)$ até a reta $y=2$, desça verticalmente. A projeção é $(3,2)$ e a distância é $6-2=4$. Se escolher $(6,2)$, andará também três unidades na horizontal e a distância direta será $\sqrt{4^2+3^2}=5$.

Para um segmento finito, o pé da perpendicular pode cair no prolongamento. Nesse caso, o ponto do segmento mais próximo é a extremidade mais perto do pé.
