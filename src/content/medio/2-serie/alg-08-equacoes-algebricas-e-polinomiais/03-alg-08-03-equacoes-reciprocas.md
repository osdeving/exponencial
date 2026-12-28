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
