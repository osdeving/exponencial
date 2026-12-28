---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-01
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Translação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Obter um deslocamento a partir de dois pontos correspondentes e desfazê-lo.
status: ready
goals:
  - Obter um deslocamento a partir de dois pontos correspondentes e desfazê-lo
prerequisites:
tags:
  - geo-07-01
canonicalIds:
  - GEO.07.01
---
## Translação

Desenhe uma letra F na malha. Desloque cada vértice três casas para a direita e duas para baixo. Tanto a ponta superior como o pé da letra obedecem à mesma ordem. Esse movimento é uma **translação**.

Em coordenadas, somamos um par fixo $(a,b)$ a cada ponto. Uma diferença horizontal passa de $x_2-x_1$ a $(x_2+a)-(x_1+a)$, que dá o mesmo valor. O mesmo ocorre na vertical. Os segmentos conservam comprimento e direção.

### A cópia de um triângulo

Se $A=(2,1)$ foi parar em $A'=(5,-1)$, o deslocamento foi $(5-2,-1-1)=(3,-2)$. Assim $B=(-1,4)$ vai a $(2,2)$. Para recuperar a figura, some $(-3,2)$ a cada ponto da cópia.

Comparar apenas o tamanho engana. Uma rotação também conserva comprimentos. Na translação, todos os pontos têm o mesmo deslocamento.
