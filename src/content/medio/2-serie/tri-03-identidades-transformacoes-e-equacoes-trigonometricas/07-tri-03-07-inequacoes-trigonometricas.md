---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-07
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Inequações trigonométricas
difficulty: Médio
estimatedMinutes: 15
order: 7
summary: Ler uma inequação trigonométrica como seleção de arcos.
status: ready
goals:
  - Ler uma inequação trigonométrica como seleção de arcos
prerequisites:
tags:
  - tri-03-07
canonicalIds:
  - TRI.03.07
---
## Qual parte da volta satisfaz a condição?

Uma roda tem o centro a 3 m do solo e raio de 2 m. Se começarmos no ponto mais à direita, a altura de um passageiro ao final de um giro de ângulo $x$ é $3+2\sin x$ metros. Para ficar **acima** de 4 m, precisamos de $3+2\sin x>4$. Tirar 3 dos dois lados e dividir pelo fator positivo 2 dá $\sin x>1/2$. Agora interessa todo um conjunto de posições.

Para resolver $\sin x>c$, pinte a parte do círculo unitário acima da reta $y=c$. Para $\cos x\le c$, use a parte à esquerda de $x=c$ no plano de coordenadas, incluindo a reta. Em cada caso, converta os pontos de corte em ângulos.

Na tangente há uma precaução adicional. Os pontos $\pi/2+k\pi$ separam os ramos e estão sempre excluídos. Em cada ramo a inclinação cresce, o que permite comparar os ângulos dentro dele.

### Um arco no semicírculo superior

Em $[0,2\pi)$, os pontos de altura $1/2$ correspondem a $\pi/6$ e $5\pi/6$. O arco entre eles passa por $\pi/2$, cuja altura é $1$. Portanto $\sin x>1/2$ quando $\pi/6<x<5\pi/6$. Para a solução real completa, some $2k\pi$ a ambos os extremos, com $k$ inteiro.

Ao multiplicar uma inequação com $\tan x$ por $\cos x$, determine antes o sinal do cosseno. No segundo quadrante o sentido da desigualdade se inverte.

No problema da roda, o comprimento angular do intervalo procurado é $5\pi/6-\pi/6=2\pi/3$. Dividindo pela volta completa, obtemos $(2\pi/3)/(2\pi)=1/3$. Se o movimento tiver velocidade angular constante, o passageiro passa um terço do tempo acima de 4 m. A hipótese sobre a velocidade é necessária para converter a fração do giro em fração do tempo.

### Quando a solução cruza a origem dos ângulos

Em $[0,2\pi)$, procure as direções em que $\cos x\ge\sqrt3/2$. O ponto mais à direita, de ângulo zero, satisfaz a condição. Os pontos de igualdade ficam a $\pi/6$ de cada lado dele. Na escrita do intervalo dado, isso exige duas partes.

$$
[0,\pi/6]\ \cup\ [11\pi/6,2\pi).
$$

Incluímos os pontos de igualdade porque a comparação permite a igualdade. Excluímos $2\pi$ porque ele não pertence ao intervalo original, embora seu cosseno valha 1.

:::tente
Resolva $\tan x>1$ em $(-\pi/2,\pi/2)$.
:::resposta
A tangente vale 1 em $\pi/4$ e cresce nesse ramo. A resposta é $(\pi/4,\pi/2)$. A extremidade direita não admite tangente.
:::
