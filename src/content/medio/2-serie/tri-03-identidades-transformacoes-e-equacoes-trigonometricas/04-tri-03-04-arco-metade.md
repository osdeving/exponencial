---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-04
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Arco metade
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Determinar o sinal correto ao calcular seno ou cosseno de meio arco.
status: ready
goals:
  - Determinar o sinal correto ao calcular seno ou cosseno de meio arco
prerequisites:
tags:
  - tri-03-04
canonicalIds:
  - TRI.03.04
---
## Dividir uma direção em duas partes

A diagonal de um quadrado divide um ângulo reto em duas partes iguais. Se dividirmos mais uma vez o ângulo de $45^\circ$, chegaremos a $22{,}5^\circ$. Para encontrar seu seno, convém procurar uma igualdade que envolva simultaneamente o novo ângulo e o dobro dele.

Na identidade $\cos(2t)=1-2\sin^2t$, faça $t=a/2$. Isolando o quadrado, $\sin^2(a/2)=(1-\cos a)/2$. Pela versão $\cos(2t)=2\cos^2t-1$, temos $\cos^2(a/2)=(1+\cos a)/2$.

A raiz quadrada dá o módulo da razão. Para recuperar o sinal, localize a extremidade de $a/2$ no círculo. É o meio arco que interessa.

### O cosseno de 135 graus

Tome $a=270^\circ$. Como $\cos a=0$, o quadrado do cosseno de $135^\circ$ vale $1/2$. O ponto está no segundo quadrante, à esquerda. Logo $\cos135^\circ=-\sqrt2/2$.

Somar uma volta antes de dividir por dois pode mudar o sinal. Os ângulos $0^\circ$ e $360^\circ$ terminam juntos, mas suas metades são $0^\circ$ e $180^\circ$.

### Bissetriz de um ângulo de 45 graus

Como $\cos45^\circ=\sqrt2/2$, a fórmula do quadrado do seno fornece

$$
\sin^2(22{,}5^\circ)=
\frac{1-\sqrt2/2}{2}=\frac{2-\sqrt2}{4}.
$$

O número $2-\sqrt2$ é positivo, pois $2^2>2$. O ângulo está no primeiro quadrante, portanto tomamos a raiz positiva e obtemos $\sqrt{2-\sqrt2}/2$. Em particular, o resultado é menor que $1/2$, como esperávamos por se tratar de um ângulo menor que $30^\circ$ no primeiro quadrante.

### Uma forma sem raiz para a tangente

Escreva $a=2t$. Das fórmulas do arco duplo obtemos $\sin a=2\sin t\cos t$ e $1+\cos a=2\cos^2t$. Dividindo as duas igualdades quando $\cos t\ne0$, resta

$$
\tan\frac a2=\frac{\sin a}{1+\cos a}.
$$

No exemplo, a tangente de $22{,}5^\circ$ vale $\sqrt2/(2+\sqrt2)$. Multiplicando em cima e embaixo por $2-\sqrt2$ chegamos a $(2\sqrt2-2)/2=\sqrt2-1$. Aqui não tivemos de escolher um sinal, pois conservamos a informação contida em $\sin a$.

:::tente
As direções $60^\circ$ e $420^\circ$ coincidem. Os cossenos das respectivas metades também coincidem?
:::resposta
As metades são $30^\circ$ e $210^\circ$. Seus cossenos são $\sqrt3/2$ e $-\sqrt3/2$. Acrescentar uma volta antes de dividir por dois acrescenta meia-volta ao resultado. É por isso que conhecer apenas $\cos a$ determina o módulo de $\cos(a/2)$, mas em geral deixa o sinal em aberto.
:::
