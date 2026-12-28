---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-03
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Círculo trigonométrico
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Ler seno e cosseno como coordenadas de um ponto da circunferência unitária.
status: ready
goals:
  - Ler seno e cosseno como coordenadas de um ponto da circunferência unitária
prerequisites:
tags:
  - tri-02-03
canonicalIds:
  - TRI.02.03
---
## Do triângulo ao círculo

Desenhe uma circunferência de raio 5 e marque nela o ponto $(3,4)$. É possível conferir que o ponto está na borda porque $3^2+4^2=5^2$. Trace o segmento que liga esse ponto ao centro na origem. Se $t$ é o ângulo que o segmento faz com o semieixo positivo das abscissas, a razão entre a projeção horizontal e o raio é $3/5$. A vertical fornece $4/5$.

Agora divida todas as medidas por 5. O ponto passa a $(3/5,4/5)$ e o raio passa a 1. A direção permanece. Foi essa mudança de escala que transformou as razões dos lados nas próprias coordenadas do ponto.

A partir de $(1,0)$, percorra um arco orientado de medida $t$ numa circunferência de raio $1$. Se a extremidade é $P=(x,y)$, definimos $\cos t=x$ e $\sin t=y$.

No primeiro quadrante, a perpendicular ao eixo horizontal forma um triângulo retângulo com hipotenusa $1$. As razões usuais dão exatamente essas coordenadas. Nos outros quadrantes as coordenadas podem ser negativas, embora as distâncias permaneçam positivas.

Como $P$ está na circunferência, $x^2+y^2=1$. Portanto $\cos^2 t+\sin^2 t=1$.

### Uma coordenada perdida

Num ponto do segundo quadrante, o seno vale $4/5$. Então o quadrado do cosseno é $1-16/25=9/25$. A abscissa tem de ser negativa, pois o ponto está à esquerda da origem. Logo $\cos t=-3/5$.

A equação do círculo sozinha não determina o sinal. Uma reta horizontal pode encontrar a borda duas vezes.

### Percorrer a borda

No laboratório, parta do extremo direito e faça uma volta positiva. Registre as coordenadas a cada quarto de volta.

| Giro | Coordenada horizontal | Coordenada vertical |
| --- | --- | --- |
| $0$ | $1$ | $0$ |
| $\pi/2$ | $0$ | $1$ |
| $\pi$ | $-1$ | $0$ |
| $3\pi/2$ | $0$ | $-1$ |
| $2\pi$ | $1$ | $0$ |

Entre $\pi/2$ e $\pi$ a abscissa diminui de zero até $-1$ e a ordenada diminui de 1 até zero. Escolhido o valor da ordenada, a abscissa nesse trecho é única. Na circunferência inteira, a mesma escolha pode permitir duas abscissas.

Pode um ângulo ter simultaneamente seno $3/4$ e cosseno $3/4$? Cada valor está entre $-1$ e $1$, mas a soma dos quadrados seria $18/16>1$. O ponto ficaria fora da circunferência. A restrição sobre o par é mais forte que as duas restrições isoladas.

:::tente
Um ponto no círculo trigonométrico tem abscissa $-5/13$ e está abaixo do eixo horizontal. Qual é a ordenada?
:::resposta
A equação $x^2+y^2=1$ dá $y^2=1-25/169=144/169$. As possibilidades são $12/13$ e $-12/13$. A posição abaixo do eixo seleciona $-12/13$.
:::
