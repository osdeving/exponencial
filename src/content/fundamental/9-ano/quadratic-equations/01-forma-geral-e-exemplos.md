---
id: quadratic-intro
topicId: quadratic-equations
title: Forma Geral e Exemplos
difficulty: Médio
estimatedMinutes: 16
order: 1
summary: Reconhecimento do grau depois da redução e número de raízes reais.
status: ready
goals:
  - Identificar equações quadráticas
  - Organizar a forma geral
  - Comparar com 1º grau
prerequisites:
tags:
canonicalIds:
  - ALG.06.01
  - ALG.06.04
  - ALG.06.05
---
Em $x(x+3)=10$, abra os parênteses e subtraia $10$. A forma $x^2+3x-10=0$ permite ler os coeficientes $1,3,-10$. Cada valor que satisfaz a igualdade é uma raiz. Aqui servem $2$ e $-5$.

A equação real $ax^2+bx+c=0$ é quadrática se $a\ne0$. Quando faltam termos, colocamos zero nos lugares correspondentes. Assim, em $5-2x^2=0$, os coeficientes são $a=-2$, $b=0$ e $c=5$. A ordem em que foram escritos os termos não muda os coeficientes.

## Quantas raízes esperar

Na equação inicial, multiplique os dois membros por quatro e transfira a constante para a direita. Resulta $4x^2+12x=40$. O quadrado de $2x+3$ começa justamente por esses dois termos, pois o produto duplo é $2\cdot2x\cdot3=12x$. Falta somar $9$ a cada membro.

$$
(2x+3)^2=49.
$$

Daí $2x+3=7$ ou $2x+3=-7$, o que explica as duas raízes encontradas. Se o segundo membro fosse zero, só haveria uma possibilidade. Se fosse negativo, nenhuma, já que o quadrado de um real é sempre não negativo.

Em geral, multiplicando a equação por $4a$, isolando $4a^2x^2+4abx$ e somando $b^2$ aos dois membros, obtemos $(2ax+b)^2=b^2-4ac$. Chame o lado direito de discriminante $\Delta$.

Se $\Delta>0$, o lado esquerdo pode resultar do quadrado de dois números opostos. Se $\Delta=0$, só de zero. Se $\Delta<0$, de nenhum real. Como $2a\ne0$, cada possibilidade para $2ax+b$ determina um único $x$.

## O grau pode cair

Em $(x+1)^2=x^2+7$, desenvolva e retire $x^2$ de ambos os membros. Resta $2x+1=7$, ou $x=3$. Apesar dos quadrados visíveis, trata-se de uma equação do primeiro grau.

Já em $3x^2=0$, faltam os termos linear e constante. O termo quadrático permanece, e zero é a única raiz.

## Coeficientes que também são letras

Em $(m-1)x^2+2x=8$, trate $m$ como um número escolhido antes de resolver o problema. Com $m=1$ desaparece o quadrado e obtemos $x=4$. Para qualquer outro valor de $m$ a equação é quadrática. Dividir tudo por $m-1$ sem separar os casos descartaria justamente aquele em que a solução é imediata.

:::tente
Para quais valores reais de $k$ a equação $x^2=k$ tem exatamente duas soluções reais?
:::resposta
Para $k>0$. São $\sqrt k$ e $-\sqrt k$. Quando $k=0$, as duas escritas representam o mesmo número. Para $k<0$ nenhum real serve.
:::
