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

## O grau de uma soma

Compare $P=2x^2-x+3$ com $R=-2x^2+x+4$. Embora ambos tenham grau dois, sua soma é a constante $7$. Os coeficientes de $x^2$ e de $x$ se anulam. Se os graus fossem diferentes, o termo de maior grau de um deles não encontraria termo correspondente no outro e sobreviveria à soma.

## Avaliar um polinômio sem repetir potências

Um programa que calcule $P(t)=2t^2-t+3$ pode começar por multiplicar $2$ por $t$, subtrair $1$, multiplicar o resultado por $t$ e somar $3$. A justificativa é a distributividade, pois $P(t)=(2t-1)t+3$.

Em $F(t)=3t^3-2t+5$, o mesmo processo dá $((3t+0)t-2)t+5$. O zero conserva o lugar do termo de segundo grau ausente. Para $t=-2$, os resultados sucessivos são $3$, $-6$, $10$ e $-15$. Pela escrita original, $3(-8)-2(-2)+5=-15$.

Essa organização das multiplicações é conhecida como método de Horner. Depois de ler o primeiro coeficiente, repetimos a mesma operação para cada coeficiente seguinte, do maior grau até o termo constante.

## Duas variáveis

O mesmo princípio de reunir apenas termos semelhantes se aplica a $(2x-y)(x+3y)$. Distribuindo, obtemos $2x^2+6xy-yx-3y^2$. Como $yx=xy$, a forma reduzida é $2x^2+5xy-3y^2$. As três parcelas têm grau total dois, a soma dos expoentes de cada monômio. O termo central não pode ser adicionado ao primeiro nem ao último, pois os expoentes individuais de $x$ e $y$ são diferentes.

:::tente
Em $(2x^2-x+3)(x^2+4x-2)$, determine só o coeficiente de $x^2$.
:::resposta
As combinações de expoentes que somam dois são $2+0$, $1+1$ e $0+2$. Suas contribuições são $2(-2)$, $(-1)4$ e $3\cdot1$. O total é $-5$.
:::
