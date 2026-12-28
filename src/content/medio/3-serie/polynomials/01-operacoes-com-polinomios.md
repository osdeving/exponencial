---
id: polynomials-operations
topicId: polynomials
title: Operações com Polinômios
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Igualdade, grau e operações com polinômios em uma variável.
status: ready
goals:
  - Organizar termos
  - Multiplicar polinômios
  - Reduzir expressão final
prerequisites:
tags:
canonicalIds:
  - ALG.07.01
  - ALG.07.02
  - ALG.07.03
  - ALG.07.04
---
Um polinômio real na variável $x$ é uma soma finita de termos $a_kx^k$ com $k$ inteiro não negativo e $a_k$ real. O grau é o maior expoente com coeficiente não nulo. Para o polinômio nulo, todos os coeficientes são zero e deixaremos o grau indefinido.

Dois polinômios formais são iguais se seus coeficientes de mesma potência coincidem. Para somar ou subtrair, reunimos os termos semelhantes por distributividade. Assim $3x^2-2x^2=(3-2)x^2=x^2$. No produto, cada combinação $a_ix^i\cdot b_jx^j$ contribui para o coeficiente de $x^{i+j}$.

## A origem dos coeficientes de um produto

Para $P(x)=2x^2-x+3$ e $Q(x)=x+2$, obtemos $P-Q=2x^2-2x+1$. Já $PQ=xP+2P$. Agrupando os coeficientes de mesma potência, resulta

$$

PQ=2x^3+(-1+4)x^2+(3-2)x+6=2x^3+3x^2+x+6.

$$

O maior termo surge apenas do produto dos líderes. Para polinômios reais não nulos, o grau do produto é a soma dos graus, pois os coeficientes líderes têm produto não nulo.

Coincidir num ponto não implica igualdade. Por exemplo, $x^2$ e $x$ têm o mesmo valor em $0$ e $1$, mas diferem em $2$. Já uma identidade polinomial vale para qualquer substituição.
