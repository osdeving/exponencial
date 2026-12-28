---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-05
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Transformação de soma em produto
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Fatorar somas de senos e cossenos usando a média dos ângulos.
status: ready
goals:
  - Fatorar somas de senos e cossenos usando a média dos ângulos
prerequisites:
tags:
  - tri-03-05
canonicalIds:
  - TRI.03.05
---
## Duas direções à mesma distância de um ângulo

Para somar $\sin75^\circ$ e $\sin15^\circ$ seria possível calcular cada seno e juntar as frações. Mas os ângulos têm uma simetria útil. Ambos distam $30^\circ$ de $45^\circ$. Assim, escrevemos $75^\circ=45^\circ+30^\circ$ e $15^\circ=45^\circ-30^\circ$. Pela fórmula da adição, a primeira parcela de cada desenvolvimento é $\sin45^\circ\cos30^\circ$. As segundas têm sinais opostos. Ao somar, obtemos

$$
2\sin45^\circ\cos30^\circ
=2\cdot\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}
=\frac{\sqrt6}{2}.
$$

A escolha do ângulo central não foi uma adivinhação. Para escrever dois números como soma e diferença, procure o ponto médio e a distância orientada a esse ponto.

Dados $u,v$, ponha $m=(u+v)/2$ e $d=(u-v)/2$. Assim $u=m+d$ e $v=m-d$. Ao somar as expansões de $\sin(m+d)$ e $\sin(m-d)$, as parcelas com $\sin d$ se cancelam. Resulta $\sin u+\sin v=2\sin m\cos d$.

Subtraindo as expansões obtemos $\sin u-\sin v=2\cos m\sin d$. Para os cossenos, o mesmo cálculo dá $\cos u+\cos v=2\cos m\cos d$ e $\cos u-\cos v=-2\sin m\sin d$.

### Uma soma que desaparece

Em $\cos110^\circ+\cos70^\circ$, a média vale $90^\circ$ e a meia diferença é $20^\circ$. A soma vira $2\cos90^\circ\cos20^\circ=0$. O valor de $\cos20^\circ$ não precisa ser calculado.

O fator $2$ vem das duas parcelas iguais que sobrevivem. Tome $u=v$ e confira se a fórmula da soma devolve o dobro da função.

### Conferência do sinal na diferença de cossenos

Em $\cos(m+d)$ o termo $\sin m\sin d$ aparece com sinal negativo. Em $\cos(m-d)$ ele vem com sinal positivo. Subtrair o segundo desenvolvimento do primeiro deixa $-2\sin m\sin d$. Trocar a ordem de $u$ e $v$ não altera $m$, mas inverte o sinal de $d$. Como o seno é ímpar, a expressão muda de sinal, como toda diferença deve mudar.

### De produto para soma

Na identidade $\cos u+\cos v=2\cos m\cos d$, substitua $u=m+d$ e $v=m-d$. Dividir os dois membros por 2 dá

$$
\cos m\cos d=\frac{\cos(m+d)+\cos(m-d)}2.
$$

Assim $\cos75^\circ\cos15^\circ=(\cos90^\circ+\cos60^\circ)/2=1/4$. Para o produto de senos, comece pela diferença de cossenos e preserve o sinal negativo. Resulta $\sin m\sin d=[\cos(m-d)-\cos(m+d)]/2$. Para o produto misto, a soma de senos dá $\sin m\cos d=[\sin(m+d)+\sin(m-d)]/2$.

:::tente
Calcule $\cos15^\circ-\cos75^\circ$ por essa fórmula, preservando a ordem.
:::resposta
A média é $45^\circ$ e a meia diferença é $-30^\circ$. O produto é $-2(\sqrt2/2)(-1/2)=\sqrt2/2$. O sinal positivo confere, pois no primeiro quadrante o cosseno diminui à medida que o ângulo aumenta.
:::
