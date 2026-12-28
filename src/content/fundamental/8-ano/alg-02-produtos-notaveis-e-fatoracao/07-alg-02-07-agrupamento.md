---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-07
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Agrupamento
difficulty: Médio
estimatedMinutes: 12
order: 7
summary: Duas aplicações sucessivas da distributividade para formar um fator comum.
status: ready
goals:
  - Reordenar parcelas para formar binômios iguais
  - Escolher o sinal do fator externo e conferir o termo constante
prerequisites:
tags:
  - alg-02-07
canonicalIds:
  - ALG.02.07
---
Não há um fator literal em todas as parcelas de $ax+ay+bx+by$. Entretanto, os dois primeiros termos têm $a$ em comum e os outros dois têm $b$. Obtemos $a(x+y)+b(x+y)$. Agora o próprio binômio $x+y$ é um fator comum. O produto final é $(a+b)(x+y)$.

## O sinal que permite agrupar

Em $x^3-2x^2-3x+6$, o primeiro par dá $x^2(x-2)$. Para reproduzir $(x-2)$ no segundo par, retire $-3$. Resulta $x^2(x-2)-3(x-2)=(x^2-3)(x-2)$.

Se a última parcela fosse $5$, sobraria $-1$ fora desse produto. Conferir o termo constante detecta o erro antes de abrir todos os parênteses.
