---
id: geo-09-geometria-espacial-de-posicao-geo-09-02
topicId: geo-09-geometria-espacial-de-posicao
title: Paralelismo e perpendicularidade no espaço
difficulty: Médio
estimatedMinutes: 16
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

### Duas rampas com a mesma inclinação

Sobre uma malha, o plano de uma rampa tem equação $z=x+y$. A altura aumenta uma unidade a cada unidade percorrida no sentido positivo de qualquer dos eixos horizontais, mantendo a outra coordenada fixa. A segunda rampa obedece a $z=x+y+3$. A cada posição horizontal, ela está três unidades acima da primeira. Os planos são paralelos e distintos, pois um ponto comum exigiria $x+y=x+y+3$.

A distância perpendicular entre eles é menor do que o desnível vertical. Para encontrá-la, observe que os deslocamentos $(1,0,1)$ e $(0,1,1)$ estão no primeiro plano. Para testar a perpendicularidade de dois deslocamentos $u$ e $v$ não nulos, desenhe-os com a mesma origem. Pelo teorema de Pitágoras e sua recíproca, o ângulo é reto exatamente quando $\lVert u-v\rVert^2=\lVert u\rVert^2+\lVert v\rVert^2$. Ao expandir os três quadrados das diferenças de coordenadas, sobram os produtos cruzados. A condição equivale a $u_1v_1+u_2v_2+u_3v_3=0$.

O deslocamento $(1,1,-1)$ é perpendicular a ambos. Com o primeiro, a soma dos produtos das coordenadas é $1+0-1=0$. Com o segundo, é $0+1-1=0$.

Partindo da origem, seguimos a perpendicular pelos pontos $(t,t,-t)$. Chegamos à segunda rampa quando $-t=2t+3$, isto é, quando $t=-1$. O trajeto até $(-1,-1,1)$ mede $\sqrt{1+1+1}=\sqrt3$. A mesma construção pode partir de qualquer ponto da primeira rampa, pois os planos são paralelos.

:::tente
O que aconteceria se a segunda rampa fosse dada por $z=x-y+3$?
:::resposta
Igualar as alturas daria $2y=3$. Os planos se encontram ao longo da reta $y=3/2$, $z=x+3/2$. A direção de subida mudou.
:::
