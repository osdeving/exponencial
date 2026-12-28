---
id: quadratic-bhaskara
topicId: quadratic-equations
title: Fórmula de Bhaskara
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Dedução da fórmula resolutiva e conferência pela soma e pelo produto das raízes.
status: ready
goals:
  - Calcular delta
  - Aplicar Bhaskara
  - Interpretar número de raízes
prerequisites:
tags:
canonicalIds:
  - ALG.06.03
  - ALG.06.06
  - ALG.06.07
---
Se $a\ne0$, multiplique $ax^2+bx+c=0$ por $4a$. Passe $4ac$ ao outro membro e acrescente $b^2$ aos dois lados. Obtemos $4a^2x^2+4abx+b^2=b^2-4ac$, ou seja, $(2ax+b)^2=\Delta$.

Para $\Delta\ge0$, os números cujo quadrado vale $\Delta$ são $\pm\sqrt{\Delta}$. Subtraia $b$ e divida por $2a$ para obter

$$

x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.

$$

Somando as duas expressões, os radicais se cancelam e sobra $-b/a$. Multiplicando-as, temos $(b^2-\Delta)/(4a^2)=c/a$. Contamos duas vezes uma raiz dupla.

## A largura de um retângulo

Um retângulo tem área $24$ e comprimento duas unidades maior que a largura $x$. De $x(x+2)=24$ vem $x^2+2x-24=0$. Com $\Delta=4+96=100$, obtemos $(-2\pm10)/2$, isto é, $4$ e $-6$. Sua soma é $-2$ e seu produto, $-24$.

A solução negativa resolve a equação. A condição geométrica $x>0$ deixa somente a largura $4$.
