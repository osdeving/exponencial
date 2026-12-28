---
id: age-04-conicas-age-04-05
topicId: age-04-conicas
title: Posições relativas entre reta e cônica
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Analisar as interseções de uma reta com uma cônica por substituição.
status: ready
goals:
  - Analisar as interseções de uma reta com uma cônica por substituição
prerequisites:
tags:
  - age-04-05
canonicalIds:
  - AGE.04.05
---
## Posições relativas entre reta e cônica

Substitua a equação da reta na da cônica. Se restar $At^2+Bt+C=0$ com $A\ne0$, o sinal de $\Delta=B^2-4AC$ conta os encontros reais. Isso decorre da forma $(2At+B)^2=\Delta$.

Dois encontros distintos dão uma secante. Numa cônica não degenerada, uma raiz dupla indica tangência. Um valor negativo de $\Delta$ exclui encontros reais.

### Quando dois encontros se fundem

Na parábola $y=x^2$, tome a família $y=2x+k$. A substituição dá $(x-1)^2=1+k$. Se $k>-1$, há dois valores de $x$. Se $k=-1$, a reta toca a curva em $(1,1)$. Para $k<-1$, não há solução real.

Confira se a equação continuou quadrática. A vertical $x=2$ encontra a parábola $y=x^2$ uma única vez, mas não é tangente. A curva atravessa a vertical de um lado para o outro.

### Uma reta que encontra um ramo só

Considere a hipérbole $x^2-y^2=1$. A reta $y=x+1$ dá, por substituição, $x^2-(x+1)^2=1$. Ao abrir os parênteses, $x^2$ cancela com $-x^2$. Resta $-2x-1=1$, isto é, $x=-1$. A única interseção é $(-1,0)$.

Por que a reta atravessa a curva, apesar de haver um único encontro? Calcule $x^2-y^2-1$ ao longo da reta. A expressão vale $-2(x+1)$. À esquerda de $x=-1$ é positiva e à direita é negativa. O ponto móvel passa de uma região à outra. Se houvesse uma raiz dupla de uma quadrática, a expressão seria um múltiplo de um quadrado e conservaria o sinal.

No mesmo ponto, teste a vertical $x=-1$. A substituição em $x^2-y^2-1$ produz $-y^2$. Temos uma raiz dupla em $y=0$ e o sinal é o mesmo dos dois lados. Essa é a tangente. Contar os pontos do encontro, sem olhar o grau da equação, teria levado à mesma classificação para as duas retas.

:::tente
Desloque a primeira reta para $y=x$. Quantos pontos comuns haverá?
:::resposta
A substituição exige $x^2-x^2=1$, isto é, $0=1$. Nenhum ponto serve. Essa reta é uma das assíntotas da hipérbole.
:::
