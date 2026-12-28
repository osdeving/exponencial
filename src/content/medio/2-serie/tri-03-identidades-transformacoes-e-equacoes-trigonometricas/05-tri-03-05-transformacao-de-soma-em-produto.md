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
## Transformação de soma em produto

Dados $u,v$, ponha $m=(u+v)/2$ e $d=(u-v)/2$. Assim $u=m+d$ e $v=m-d$. Ao somar as expansões de $\sin(m+d)$ e $\sin(m-d)$, as parcelas com $\sin d$ se cancelam. Resulta $\sin u+\sin v=2\sin m\cos d$.

Subtraindo as expansões obtemos $\sin u-\sin v=2\cos m\sin d$. Para os cossenos, o mesmo cálculo dá $\cos u+\cos v=2\cos m\cos d$ e $\cos u-\cos v=-2\sin m\sin d$.

### Uma soma que desaparece

Em $\cos110^\circ+\cos70^\circ$, a média vale $90^\circ$ e a meia diferença é $20^\circ$. A soma vira $2\cos90^\circ\cos20^\circ=0$. O valor de $\cos20^\circ$ não precisa ser calculado.

O fator $2$ vem das duas parcelas iguais que sobrevivem. Tome $u=v$ e confira se a fórmula da soma devolve o dobro da função.
