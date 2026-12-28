---
id: cal-02-derivadas-cal-02-02
topicId: cal-02-derivadas
title: Derivada como inclinação da tangente
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Escrever a reta tangente e reconhecer quando a derivada falha.
status: ready
goals:
  - Escrever a reta tangente e reconhecer quando a derivada falha
prerequisites:
tags:
  - cal-02-02
canonicalIds:
  - CAL.02.02
---
# Derivada como inclinação da tangente

A inclinação da secante pelos pontos do gráfico de abscissas $a$ e $a+h$ é o quociente de diferenças. Quando essas inclinações têm limite finito, a reta tangente de inclinação $f'(a)$ passa por $(a,f(a))$. A equação é $y=f(a)+f'(a)(x-a)$.

## Exemplo resolvido

Em $f(x)=x^2$ e $a=2$ o ponto é $(2,4)$. O quociente $[(2+h)^2-4]/h=4+h$ tende a 4. Logo $y=4+4(x-2)=4x-4$. Em $x=2{,}1$ a reta dá $4{,}4$ e a curva dá $4{,}41$.

Para $\lvert x\rvert$ na origem, as secantes têm inclinação $-1$ à esquerda e 1 à direita. A continuidade da curva não basta para garantir derivada.
