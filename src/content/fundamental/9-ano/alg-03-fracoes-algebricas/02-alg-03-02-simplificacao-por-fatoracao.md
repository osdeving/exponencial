---
id: alg-03-fracoes-algebricas-alg-03-02
topicId: alg-03-fracoes-algebricas
title: Simplificação por fatoração
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Cancelamento de fatores com conservação do domínio da expressão original.
status: ready
goals:
  - Cancelar fatores sem cancelar parcelas
  - Conservar as restrições originais ao reduzir a fração
prerequisites:
tags:
  - alg-03-02
canonicalIds:
  - ALG.03.02
---
Simplificar $12/18$ dividindo ambos os termos por $6$ funciona porque $6/6=1$. Pelo mesmo motivo, $\frac{AC}{BC}=\frac AB$ para $B\ne0$ e $C\ne0$. O fator cancelado deve multiplicar o numerador e o denominador por inteiro.

## Uma diferença no denominador

Em $\frac{x^2-4}{2-x}$, a restrição é $x\ne2$. Escreva $(x-2)(x+2)$ no numerador e $-(x-2)$ no denominador. O fator comum vale algo diferente de zero em todo o domínio, de modo que resta $-(x+2)$.

Para $x=1$, a fração inicial vale $-3$. O sinal negativo é indispensável.

Em $\frac{x+5}{x}$ o $x$ do numerador é uma parcela. Dividindo cada parcela por $x$, chega-se a $1+5/x$, que em $x=5$ vale $2$.
