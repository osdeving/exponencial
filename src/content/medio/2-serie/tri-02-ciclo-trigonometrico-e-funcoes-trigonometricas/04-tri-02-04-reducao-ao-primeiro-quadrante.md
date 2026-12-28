---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-04
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Redução ao primeiro quadrante
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Recuperar os sinais das razões trigonométricas por reflexão.
status: ready
goals:
  - Recuperar os sinais das razões trigonométricas por reflexão
prerequisites:
tags:
  - tri-02-04
canonicalIds:
  - TRI.02.04
---
## Reconhecer um ângulo familiar

O ponto de $150^\circ$ está acima do eixo horizontal, à esquerda do centro. Seu raio faz um ângulo de $30^\circ$ com a parte negativa desse eixo. Ao traçar a perpendicular até a horizontal, obtemos um triângulo com os mesmos comprimentos do que aparece em $30^\circ$. Só a projeção horizontal tem sentido oposto.

Chamamos de **ângulo de referência** o ângulo agudo entre o raio terminal e o eixo horizontal, para pontos que não estejam sobre os eixos. Em $150^\circ$, a distância angular até o eixo vertical é $60^\circ$. Usá-la como referência sem trocar seno por cosseno confundiria as duas projeções.

Uma reflexão no eixo vertical troca o sinal da abscissa e conserva a ordenada. Assim, para um ângulo agudo $\alpha$, $\cos(\pi-\alpha)=-\cos\alpha$ e $\sin(\pi-\alpha)=\sin\alpha$.

Uma meia-volta leva $(x,y)$ a $(-x,-y)$, caso de $\pi+\alpha$. A reflexão no eixo horizontal leva a $(x,-y)$, caso de $2\pi-\alpha$. Para obter a tangente, divida a ordenada pela abscissa, se esta for diferente de zero.

### O ângulo de 210 graus

Escreva $210^\circ=180^\circ+30^\circ$. O ponto de $30^\circ$ é $(\sqrt3/2,1/2)$. A meia-volta troca os dois sinais. Temos $\cos210^\circ=-\sqrt3/2$ e $\sin210^\circ=-1/2$. A tangente é positiva, igual a $1/\sqrt3$.

Nos pontos sobre os eixos, leia as coordenadas diretamente. Em $90^\circ$, a abscissa nula impede calcular a tangente.

### Duas decisões independentes

Para calcular $\cos(-5\pi/3)$ podemos aproveitar a orientação. Somar $2\pi$ dá $\pi/3$. A extremidade está no primeiro quadrante e o cosseno vale $1/2$. Outra maneira é refletir o ponto de $5\pi/3$ no eixo horizontal. A reflexão não muda a abscissa, por isso a resposta coincide.

Considere agora $t=7\pi/4$. O semieixo horizontal mais próximo corresponde à volta completa. Como $2\pi-7\pi/4=\pi/4$, os módulos das projeções são iguais, ambos $\sqrt2/2$. Para escolher os sinais, localize o ponto. Está à direita e abaixo da origem. Logo

$$
\cos t=\frac{\sqrt2}{2},\qquad
\sin t=-\frac{\sqrt2}{2},\qquad
\tan t=-1.
$$

A soma dos quadrados confirma os módulos. Ela não detectaria a troca dos dois sinais. Para isso precisamos voltar ao quadrante, pois o ponto diametralmente oposto também satisfaz a equação do círculo.

:::tente
Determine seno e cosseno de $-120^\circ$ sem usar calculadora.
:::resposta
Some uma volta para obter $240^\circ=180^\circ+60^\circ$. O ponto é o oposto do ponto de $60^\circ$. As duas coordenadas trocam de sinal. O seno vale $-\sqrt3/2$ e o cosseno, $-1/2$.
:::
