---
id: quadratic-function-zeros
topicId: function-quadratic
title: Zeros da Função e Interseções
difficulty: Médio
estimatedMinutes: 19
order: 2
summary: Zeros, interseções e sinal de uma função quadrática.
status: ready
goals:
  - Encontrar zeros
  - Relacionar equação e gráfico
  - Analisar discriminante
prerequisites:
tags:
canonicalIds:
  - FUN.03.07
  - FUN.03.08
---
Os pontos do gráfico sobre o eixo horizontal têm ordenada zero. Para $f(x)=ax^2+bx+c$, com $a\ne0$, o discriminante $\Delta=b^2-4ac$ dá duas interseções se for positivo, uma se for nulo e nenhuma se for negativo. Isso decorre de $(2ax+b)^2=\Delta$ ao resolver $f(x)=0$.

Na interseção com o eixo vertical basta impor $x=0$. O ponto é $(0,c)$.

## Sinal sem tabela de valores

Considere $f(x)=(x+1)(x-4)$. As raízes são $-1$ e $4$. Antes de $-1$, ambos os fatores são negativos. Entre as raízes, apenas o segundo é negativo. Depois de $4$, ambos são positivos. Logo $f(x)\le0$ exatamente em $[-1,4]$.

Para encontrar as interseções com a reta $y=2x-4$, iguale as ordenadas. De $x^2-3x-4=2x-4$ vem $x(x-5)=0$. Os pontos são $(0,-4)$ e $(5,6)$.

Uma raiz dupla não força mudança de sinal. Em $(x-2)^2$, os dois fatores iguais trocam de sinal juntas. O gráfico toca o eixo em $2$.

## Construir a parábola a partir das interseções

Sabemos que uma função quadrática se anula em $1$ e em $3$. O produto $(x-1)(x-3)$ tem precisamente esses zeros. Multiplicá-lo por qualquer constante $a\ne0$ conserva as raízes. Todas as quadráticas com esses zeros são dessa forma. De fato, subtraindo de $f(x)$ o produto com o mesmo coeficiente de $x^2$, sobra uma expressão de grau no máximo um que se anula em dois pontos. Ela só pode ser identicamente nula.

Para distinguir as parábolas, use outro ponto. Se soubermos que o gráfico passa por $(0,-6)$, teremos

$$
-6=a(0-1)(0-3)=3a.
$$

Assim $a=-2$ e $f(x)=-2(x-1)(x-3)$. Entre as raízes, o produto dos parênteses é negativo. O fator $-2$ muda esse sinal e a parábola fica acima do eixo horizontal.

O ponto médio das raízes está em $x=2$. Nesse ponto $f(2)=2$. Podemos localizar o vértice sem desenvolver o produto, pois as raízes são duas entradas distintas de mesma altura e, por simetria, ficam a distâncias iguais do eixo.

:::tente
Uma parábola toca o eixo horizontal só em $x=3$ e passa por $(0,18)$. Qual é sua expressão?
:::resposta
A raiz é dupla, logo $f(x)=a(x-3)^2$. O dado $f(0)=18$ fornece $9a=18$. Portanto $f(x)=2(x-3)^2$ e todas as outras alturas são positivas.
:::
