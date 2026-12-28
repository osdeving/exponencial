---
id: age-03-circunferencia-age-03-01
topicId: age-03-circunferencia
title: Equação reduzida
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Escrever a equação de uma circunferência a partir do centro e do raio.
status: ready
goals:
  - Escrever a equação de uma circunferência a partir do centro e do raio
prerequisites:
tags:
  - age-03-01
canonicalIds:
  - AGE.03.01
---
## Equação reduzida

O ponto $P=(x,y)$ pertence à circunferência de centro $C=(a,b)$ e raio $r>0$ quando $CP=r$. Os deslocamentos horizontal e vertical medem $\lvert x-a\rvert$ e $\lvert y-b\rvert$. Pelo teorema de Pitágoras,

$(x-a)^2+(y-b)^2=r^2$.

Reciprocamente, como a distância é não negativa, todo par que satisfaz a igualdade dista $r$ de $C$. A equação descreve exatamente a borda.

### O sinal dentro do quadrado

Para $C=(-2,3)$ e $r=5$, obtemos $(x+2)^2+(y-3)^2=25$. Teste $(1,7)$. O primeiro quadrado dá $9$, o segundo $16$. Como a soma é $25$, o ponto pertence à borda.

O centro anula os dois quadrados. Por isso ele não satisfaz a equação da própria circunferência.

### O que a equação prevê antes de desenharmos

Corte a circunferência do exemplo pela vertical $x=1$. Já sabemos que $(1,7)$ está nela. Para descobrir se há outro encontro, mantenha o $x$ fixo e deixe o $y$ variar. A primeira parcela consome $3^2=9$ das $25$ unidades da soma. Restam $16$ para $(y-3)^2$.

Um número cujo quadrado é $16$ tanto pode ser $4$ como $-4$. Logo, $y-3=4$ ou $y-3=-4$. A segunda solução dá $y=-1$. Os dois pontos ficam à mesma distância da horizontal $y=3$, que passa pelo centro. Perder o sinal negativo na extração da raiz faria desaparecer toda uma metade do desenho.

Repita o corte em $x=3$. O primeiro quadrado já vale $25$, de modo que só resta $y=3$. Em $x=4$, ele vale $36$. Nenhum quadrado real pode completar a soma, pois seria preciso acrescentar $-11$.

Em geral, só haverá ponto quando $(x-a)^2\le r^2$, ou seja, quando $a-r\le x\le a+r$. Os extremos são as abscissas dos dois pontos do diâmetro horizontal.

O mesmo raciocínio com as coordenadas trocadas limita as ordenadas ao intervalo de $b-r$ a $b+r$. As quatro retas dos extremos delimitam um quadrado de lado $2r$ que contém a figura inteira e toca a circunferência em quatro pontos.

:::tente
Uma circunferência tem diâmetro de extremos $(-7,3)$ e $(3,3)$. Qual é sua equação?
:::resposta
O ponto médio é $(-2,3)$. O diâmetro mede $10$, logo o raio mede $5$. Recuperamos $(x+2)^2+(y-3)^2=25$.
:::
