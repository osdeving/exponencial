---
id: cal-02-derivadas-cal-02-01
topicId: cal-02-derivadas
title: Derivada como taxa de variação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Obter uma derivada pelo limite das taxas médias.
status: ready
goals:
  - Obter uma derivada pelo limite das taxas médias
prerequisites:
tags:
  - cal-02-01
canonicalIds:
  - CAL.02.01
---
# Derivada como taxa de variação

A derivada $f'(a)$ é o limite finito de $[f(a+h)-f(a)]/h$ quando $h$ tende a zero. Ela mede a variação local da saída por unidade de entrada. Para uma função constante, toda diferença é nula. Para $f(x)=mx+b$, a diferença é $mh$ e a derivada é $m$.

## Exemplo resolvido

Se $f(x)=3x^2+2x-1$, a diferença $f(a+h)-f(a)$ vale $6ah+3h^2+2h$ depois de cancelar os termos constantes em $h$. Dividir por $h\ne0$ produz $6a+3h+2$. Portanto $f'(a)=6a+2$.

Uma taxa local pode ser negativa mesmo que a quantidade medida seja positiva. Em $a=-2$, temos $f(a)=7$ e $f'(a)=-10$.
