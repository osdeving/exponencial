---
id: geo-09-geometria-espacial-de-posicao-geo-09-04
topicId: geo-09-geometria-espacial-de-posicao
title: Projeções ortogonais
difficulty: Médio
estimatedMinutes: 16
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

### O que acontece com a área de uma placa inclinada

Uma placa retangular de $6$ m por $4$ m gira em torno de um lado de comprimento $6$ apoiado no chão. Ela para quando faz $60^\circ$ com a horizontal. Na vista de cima, o lado apoiado continua medindo $6$ m. Os lados de $4$ m se projetam em segmentos de $4\cos60^\circ=2$ m, perpendiculares ao lado fixo.

A sombra sob luz vertical tem área $6\cdot2=12$ m², metade dos $24$ m² da placa. Aplicar o fator $\cos60^\circ$ aos dois comprimentos teria produzido apenas $6$ m². Todo segmento paralelo ao eixo de giro ficou à mesma altura de uma ponta à outra e conservou o comprimento.

O mesmo princípio explica o fator de área para uma figura poligonal plana. Divida-a em triângulos. Em cada triângulo trace pelo vértice de altura intermediária uma paralela ao eixo de giro até o lado oposto. Os dois triângulos menores terão essa base comum paralela ao eixo. Se dois vértices já tiverem a mesma altura, use o lado entre eles como base. Em cada parte, a base se conserva e a altura recebe o fator $\cos\theta$, onde $\theta$ é a inclinação do plano. A soma das áreas recebe o mesmo fator.

:::tente
Um telhado plano inclinado a $60^\circ$ cobre uma área horizontal de $30$ m². Qual é a área da cobertura, sem beirais?
:::resposta
A projeção mede metade da área real. Assim $30=A\cos60^\circ=A/2$ e a cobertura mede $60$ m².
:::
