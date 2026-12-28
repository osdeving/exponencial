---
id: cal-03-integrais-cal-03-03
topicId: cal-03-integrais
title: Integral definida em contextos geométricos e físicos
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Distinguir variação líquida e quantidade total percorrida.
status: ready
goals:
  - Distinguir variação líquida e quantidade total percorrida
prerequisites:
tags:
  - cal-03-03
canonicalIds:
  - CAL.03.03
---
# Integral definida em contextos geométricos e físicos

Para uma função contínua $f$, a acumulação $G(x)=\int_a^x f(t)\,dt$ satisfaz $G'(x)=f(x)$ no interior. De fato, o quociente de diferenças de $G$ é a média de $f$ em um intervalo que encolhe. Essa média fica entre os valores mínimo e máximo ali, e ambos tendem a $f(x)$ pela continuidade.

Como duas primitivas diferem por constante e $G(a)=0$, segue $\int_a^b f(t)\,dt=F(b)-F(a)$ para qualquer primitiva $F$.

## Exemplo resolvido

Se $v(t)=2t-2$ entre 0 e 2 segundos, uma primitiva é $t^2-2t$. Seus valores em 0, 1 e 2 são 0, $-1$ e 0. O deslocamento total é zero. Como a velocidade troca de sinal em 1, o móvel percorre uma unidade para trás e uma para frente. A distância total é 2.

Uma integral pode ser negativa. Para distância total, integre o módulo da velocidade, separando os intervalos em que o sinal muda.
