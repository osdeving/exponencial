---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-08
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Projeção ortogonal
difficulty: Médio
estimatedMinutes: 15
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

### A sombra de uma barra

Considere agora os pontos $A=(1,2)$ e $B=(5,5)$. Para projetar a barra $AB$ no eixo horizontal, basta descer cada extremidade perpendicularmente até o eixo. Obtemos $A'=(1,0)$ e $B'=(5,0)$. Entre eles há 4 unidades. A barra original mede 5, pois as diferenças entre as coordenadas são 4 e 3, e $4^2+3^2=5^2$.

O comprimento que desapareceu da medida projetada pode ser recuperado se conhecermos também a variação de altura. Em geral, sobre uma reta horizontal, o quadrado do comprimento da barra é a soma do quadrado da projeção e do quadrado da diferença vertical. A projeção nunca fica maior que o segmento. Fica igual apenas quando as duas extremidades estão à mesma altura.

### Quando o ponto mais próximo é uma extremidade

Volte ao ponto $(3,6)$ e restrinja a linha $y=2$ ao trecho entre $(5,2)$ e $(9,2)$. Para chegar a $(x,2)$, a distância ao quadrado é $16+(x-3)^2$. No trecho permitido, $x-3$ varia de 2 a 6. Seu quadrado é mínimo quando $x=5$. Portanto o ponto mais próximo está no início do trecho e a distância é $\sqrt{20}$.

:::tente
Uma barra de comprimento $8$ tem as duas extremidades sobre a mesma vertical. Quanto mede sua projeção no chão horizontal?
:::resposta
As extremidades caem no mesmo ponto. A projeção mede zero, em acordo com $8^2=0^2+8^2$.
:::
