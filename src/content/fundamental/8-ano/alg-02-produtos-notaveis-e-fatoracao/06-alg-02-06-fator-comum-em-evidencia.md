---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-06
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Fator comum em evidência
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: A distributividade lida da soma para o produto.
status: ready
goals:
  - Extrair o MDC dos coeficientes e as menores potências comuns
  - Fatorar sem eliminar soluções nulas
prerequisites:
tags:
  - alg-02-06
canonicalIds:
  - ALG.02.06
---
Em $7\cdot19+7\cdot81$, contar os grupos de sete de uma vez dá $7(19+81)=700$. A identidade $uv+uw=u(v+w)$ vale inclusive para $u=0$. Fatorar apenas reescreve a expressão. Nenhuma parcela foi dividida por uma incógnita.

## O maior fator comum dos monômios

Considere $12x^3y-18x^2y^2$. Os coeficientes têm máximo divisor comum $6$. Os expoentes de $x$ têm mínimo $2$, e os de $y$, mínimo $1$. Assim, o fator comum é $6x^2y$. Os fatores que faltam em cada parcela são $2x$ e $-3y$, o que dá $6x^2y(2x-3y)$.

Em $x^2+x$ é preciso conservar o $1$ dentro dos parênteses. Desenvolvendo $x(x+1)$ reaparece $x$ na segunda parcela. Escrever $x(x)$ eliminaria essa parcela.
