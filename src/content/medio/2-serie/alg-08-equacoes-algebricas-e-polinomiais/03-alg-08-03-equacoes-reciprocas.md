---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-03
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Equações recíprocas
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: A simetria dos coeficientes e os pares de raízes inversas.
status: ready
goals:
  - Identificar a simetria dos coeficientes
  - Reduzir o grau usando a soma de uma raiz com seu inverso
prerequisites:
tags:
  - alg-08-03
canonicalIds:
  - ALG.08.03
---
Num polinômio recíproco de primeira espécie, os coeficientes lidos de trás para a frente são os mesmos. Assim, $P(x)=x^nP(1/x)$ para $x\ne0$, onde $n$ é o grau. O termo constante coincide com o coeficiente líder e é não nulo. Se $r$ é raiz, então $P(1/r)=0$.

Quando a leitura inversa troca todos os sinais, temos $P(x)=-x^nP(1/x)$. A mesma conclusão vale e $1$ é raiz, pois $P(1)=-P(1)$.

## Redução de uma equação de quarto grau

Considere $x^4-5x^3+8x^2-5x+1=0$. Divida por $x^2$ e reúna $x^2+1/x^2-5(x+1/x)+8=0$. Faça $t=x+1/x$. Como $x^2+1/x^2=t^2-2$, sobra $(t-2)(t-3)=0$.

Volte a $x^2-tx+1=0$. Para $t=2$, temos $x=1$. Para $t=3$, obtemos $(3\pm\sqrt5)/2$.

Nos reais é preciso $t^2\ge4$, pelo discriminante da equação de volta. O valor $t=0$, por exemplo, pediria $x^2+1=0$.

## Por que se divide pelo termo central

Num polinômio de grau quatro com coeficientes simétricos, o primeiro termo e o último são $ax^4$ e $a$. O par vizinho é $bx^3$ e $bx$. Ao dividir por $x^2$, obtemos, em cada par, potências com expoentes opostos. Como o termo constante é não nulo, essa divisão não elimina solução alguma.

$$
a\left(x^2+\frac1{x^2}\right)+b\left(x+\frac1x\right)+c=0.
$$

Se $t=x+1/x$, o termo duplo do quadrado é $2x\cdot(1/x)=2$. Portanto o primeiro par vale $a(t^2-2)$ e a equação se reduz a $at^2+bt+c-2a=0$. Na volta, quando existem duas soluções distintas correspondentes ao mesmo $t$, o produto delas é $1$, como exige a simetria inicial.

## O que muda no grau ímpar

Se $P(x)=x^nP(1/x)$ e $n$ é ímpar, substituir $x=-1$ dá $P(-1)=-P(-1)$. Assim $-1$ é raiz. Em $x^3+4x^2+4x+1$, por exemplo, podemos destacar $x+1$ e obter $(x+1)(x^2+3x+1)$. Restou uma quadrática, também com coeficientes simétricos.

Na segunda espécie, quando $P(x)=-x^nP(1/x)$ e o grau é par, o mesmo argumento em $x=-1$ fornece $P(-1)=-P(-1)$. Além da raiz $1$, temos então $-1$.

:::tente
Se, na substituição, encontrarmos $t=-2$, quantas soluções reais distintas virão desse valor?
:::resposta
A equação de volta é $x^2+2x+1=0$, isto é, $(x+1)^2=0$. Obtemos somente $-1$, número que coincide com seu próprio recíproco.
:::
