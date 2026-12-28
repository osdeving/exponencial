---
id: linear-intro
topicId: linear-equations
title: O que é uma Equação?
difficulty: Fácil
estimatedMinutes: 14
order: 1
summary: Interpreta a igualdade como equilíbrio e introduz procedimentos de isolamento.
status: ready
goals:
  - Interpretar igualdade como equilíbrio
  - Isolar o valor de x
prerequisites:
tags:
canonicalIds:
  - ALG.04.01
  - ALG.04.02
  - ALG.04.03
---
Uma balança está em equilíbrio. De um lado há uma caixa fechada e um peso de $5$ kg. Do outro, pesos que totalizam $12$ kg. Se $x$ representa a massa da caixa em quilogramas, a igualdade é $x+5=12$.

Retire $5$ kg de cada lado. A caixa sozinha equilibra $12-5=7$ kg. Também podemos percorrer o caminho de volta. Ao recolocar os pesos retirados, qualquer solução da segunda igualdade fornece uma solução da primeira.

## Equações equivalentes

Uma equação propõe uma igualdade com uma ou mais incógnitas. Resolver a equação num conjunto dado é determinar **todos** os valores desse conjunto que tornam a igualdade verdadeira. Duas equações são equivalentes quando têm as mesmas soluções.

Da igualdade $A=B$ passamos a $A+c=B+c$ e voltamos somando $-c$. É o princípio aditivo. Analogamente, $kA=kB$ é equivalente a $A=B$ para $k\ne0$, porque podemos dividir os dois membros por $k$. É o princípio multiplicativo.

Assim, ao resolver $3x-4=11$, somamos $4$ a cada membro para obter $3x=15$. Agora dividimos por $3$ e obtemos $x=5$. A conferência é $3\cdot5-4=11$.

## Quantas respostas cabem

Em $ax+b=0$ com $a\ne0$, os dois passos anteriores forçam $x=-b/a$. Substituindo esse número, temos $a(-b/a)+b=-b+b=0$. A solução existe e é única nos reais. É uma equação de primeiro grau.

Se o termo em $x$ desaparecer, examine o que restou. Em $2x+1=2x+3$ restará $1=3$, impossível. Em $2(x+1)=2x+2$, ambos os membros se reduzem à mesma expressão para qualquer valor de $x$.

Fazer a mesma operação em ambos os membros só garante a volta quando a operação mantém as informações necessárias. Multiplicar $x=7$ por zero produz $0=0$. A nova igualdade aceitaria até $x=9$.

## Quando a incógnita aparece nos dois pratos

Em $5x+8=3x+20$, subtraia $3x$ nos dois membros. A parcela retirada depende da incógnita, mas para cada valor que experimentarmos será exatamente a mesma à esquerda e à direita. Assim obtemos $2x+8=20$, depois $2x=12$ e finalmente $x=6$. A conferência dá 38 nos dois membros.

Também seria possível começar subtraindo $5x$. Teríamos $8=-2x+20$, depois $-12=-2x$ e a mesma resposta. A primeira escolha poupa uma divisão entre números negativos. A preferência por ela é uma questão de economia de cálculo.

:::tente
Para que valor de $k$ a equação $kx+2=4x+2$ tem mais de uma solução? O que ocorre nos demais casos?
:::resposta
Subtraia $4x+2$ dos dois membros. Fica $(k-4)x=0$. Para $k=4$, qualquer real resolve a equação. Se $k\ne4$, só $x=0$ serve.
:::
