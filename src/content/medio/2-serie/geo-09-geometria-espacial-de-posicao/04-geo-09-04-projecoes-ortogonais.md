---
id: geo-09-geometria-espacial-de-posicao-geo-09-04
topicId: geo-09-geometria-espacial-de-posicao
title: Projeções ortogonais
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Calcular comprimentos projetados e recuperar uma distância espacial.
status: ready
goals:
  - Calcular comprimentos projetados e recuperar uma distância espacial
prerequisites:
tags:
  - geo-09-04
canonicalIds:
  - GEO.09.04
---
## Projeções ortogonais

A projeção ortogonal num plano leva cada ponto ao pé de sua perpendicular. No plano $z=0$, a imagem de $(x,y,z)$ é $(x,y,0)$. O deslocamento entre as imagens conserva as duas primeiras componentes e perde a variação vertical.

Se um segmento de comprimento $L$ faz ângulo $\theta$ com o plano, sua projeção mede $L\cos\theta$. Num corte vertical, ela é o cateto adjacente. Com desnível $h$, a mesma relação dá $L^2=L_{\rm proj}^2+h^2$.

### O comprimento de um cabo

Entre $(1,2,3)$ e $(4,6,15)$, a vista de cima mostra diferenças de $3$ e $4$. A projeção mede $5$. O desnível é $12$, portanto o comprimento real é $\sqrt{25+144}=13$.

A projeção preserva o comprimento quando as alturas são iguais, mesmo que os pontos estejam longe do piso.
