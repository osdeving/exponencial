---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-09
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Diferença de quadrados
difficulty: Médio
estimatedMinutes: 12
order: 9
summary: Fatoração de uma diferença de quadrados e aplicações à divisibilidade.
status: ready
goals:
  - Reconhecer dois quadrados e decompor sua diferença
  - Justificar a paridade da diferença de quadrados consecutivos
prerequisites:
tags:
  - alg-02-09
canonicalIds:
  - ALG.02.09
---
Se $A$ e $B$ são números reais, $A^2-B^2=(A-B)(A+B)$. A expansão do segundo membro produz os termos opostos $AB$ e $-BA$. A identidade continua válida quando $A$ e $B$ são expressões inteiras, por exemplo $A=x+1$ e $B=x$.

## Dois quadrados consecutivos

Para os quadrados consecutivos $(n+1)^2$ e $n^2$, o primeiro fator é $(n+1)-n=1$ e o outro é $(n+1)+n=2n+1$. A diferença é sempre ímpar para $n$ inteiro. Assim, $51^2-50^2=101$ sem calcular os quadrados.

A soma $A^2+B^2$ não admite essa mesma fatoração. Basta tomar $A=B=1$. A soma vale $2$, mas o produto proposto vale zero.
