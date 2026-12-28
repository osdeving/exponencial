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

## Contar as soluções antes de extrair as raízes

Tomemos $2x^4-7x^2-4=0$. Feita a substituição, a equação $2t^2-7t-4=0$ tem discriminante $49+32=81$. Daí $t=(7\pm9)/4$, o que dá $4$ e $-1/2$. Como buscamos raízes reais, basta resolver $x^2=4$. Na equação inicial, tanto $2$ quanto $-2$ dão $2\cdot16-7\cdot4-4=0$.

O discriminante positivo da equação em $t$ garante dois valores reais distintos de $t$. O número de soluções em $x$ depende ainda dos sinais desses valores. Cada $t$ positivo fornece duas soluções reais distintas. Zero fornece uma só. Uma raiz repetida em $t$ exige apenas uma volta à incógnita original.

Em $x^4-6x^2+9=0$ a fatoração é $(x^2-3)^2=0$. Há um só valor de $t$, mas duas soluções reais $\sqrt3$ e $-\sqrt3$. Já $x^4-9x^2=0$ dá três soluções, pois $x^2(x^2-9)=0$ admite $0$, $3$ e $-3$.

Uma conferência rápida vem da própria forma da expressão. Substituir $x$ por $-x$ preserva todas as potências pares. Por isso uma solução real não nula sempre vem acompanhada de sua oposta.

A contagem também esclarece quando há exatamente uma solução real. Ela precisa ser zero, e qualquer outra raiz real da equação em $t$ precisa ser negativa.

:::tente
Quantas raízes reais distintas tem $x^4+5x^2+4=0$? Procure responder sem calcular o discriminante.
:::resposta
Nenhuma. As duas potências são não negativas e a constante é positiva, logo a expressão é pelo menos $4$. Se fizermos a substituição, encontraremos $(t+1)(t+4)=0$, com ambos os valores de $t$ negativos.
:::
