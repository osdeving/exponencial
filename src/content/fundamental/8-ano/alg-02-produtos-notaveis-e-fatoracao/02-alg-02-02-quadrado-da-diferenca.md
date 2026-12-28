---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-02
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Quadrado da diferença
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: O sinal da parcela mista quando se eleva uma diferença ao quadrado.
status: ready
goals:
  - Justificar o sinal positivo do último termo
  - Reconhecer a diferença entre o quadrado de uma diferença e a diferença de quadrados
prerequisites:
tags:
  - alg-02-02
canonicalIds:
  - ALG.02.02
---
De um quadrado de lado $20$ retire uma faixa de largura $2$ de cada um de dois lados adjacentes. Se descontar $40+40$ da área, o canto comum de área $4$ terá sido subtraído duas vezes. A área restante é $400-80+4=324$.

Em geral, $(a-b)^2=(a-b)(a-b)$. A multiplicação dá $a^2-ab-ba+b^2$, pois $(-b)(-b)=b^2$. Logo $(a-b)^2=a^2-2ab+b^2$, independentemente da ordem entre $a$ e $b$.

## O canto retirado duas vezes

Para desenvolver $(5-3x)^2$, escreva o quadrado de $5$, subtraia duas vezes o produto de $5$ por $3x$ e some $(3x)^2$. O resultado é $25-30x+9x^2$.

Trocar a ordem da diferença troca o sinal da base, mas preserva seu quadrado. Já $5^2-7^2$ é negativo e não pode ser o quadrado real de $5-7$.
