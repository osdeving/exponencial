---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-01
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Equações biquadradas
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Como resolver uma equação quadrática em uma potência de x.
status: ready
goals:
  - Reduzir o quarto grau por substituição
  - Contar raízes reais sem admitir quadrados negativos
prerequisites:
tags:
  - alg-08-01
canonicalIds:
  - ALG.08.01
---
Em $x^4-5x^2+4=0$ há apenas potências pares. Como $x^4=(x^2)^2$, a substituição $t=x^2$ produz $t^2-5t+4=0$. A equação original é chamada biquadrada. Sua forma geral é $ax^4+bx^2+c=0$, com $a\ne0$.

## A segunda metade da solução

Fatore $(t-1)(t-4)=0$ para obter $t=1$ ou $t=4$. A primeira igualdade pede $x^2=1$, de onde $x=\pm1$. A outra pede $x^2=4$, de onde $x=\pm2$. Encontramos quatro soluções reais.

A volta de $t$ para $x$ não fornece sempre duas respostas. Em $x^4+x^2=0$ temos $t(t+1)=0$. O valor $t=0$ fornece apenas $x=0$ e $t=-1$ não é quadrado real.
