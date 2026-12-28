---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-03
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Reflexão
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Construir a imagem de um ponto num espelho plano.
status: ready
goals:
  - Construir a imagem de um ponto num espelho plano
prerequisites:
tags:
  - geo-07-03
canonicalIds:
  - GEO.07.03
---
## Reflexão

Dobre a folha sobre uma reta $r$ e perfure as duas camadas. Ao abrir a folha, os furos $P$ e $P'$ ficam à mesma distância da dobra, em lados opostos. O segmento que os une corta $r$ perpendicularmente em seu ponto médio.

Essas condições determinam a **reflexão**. Trace a perpendicular por $P$, encontre o pé $H$ e transporte a distância $PH$ para o outro lado. Se $P$ já está em $r$, sua imagem é o próprio $P$.

### Espelho na vertical

Para refletir $(5,1)$ na reta $x=2$, ande três unidades até o espelho. Outras três à esquerda levam a $(-1,1)$. A ordenada ficou fixa e a média das abscissas é $2$.

Trocar apenas o sinal de $x$ só resolve essa construção quando a reta vertical passa pela origem.

### A regra de um espelho qualquer

Se o espelho é a reta $x=h$, o ponto médio do segmento que liga $(x,y)$ à sua imagem $(x',y)$ tem abscissa $h$. Portanto $(x+x')/2=h$. Multiplicando por 2 e retirando $x$, obtemos $x'=2h-x$. Para $h=2$ e $x=5$, a conta dá $4-5=-1$, como na construção.

Faça a reflexão uma segunda vez. A nova abscissa será $2h-(2h-x)=x$. Como a ordenada nunca mudou, voltamos ao ponto inicial. Duas reflexões no mesmo espelho desfazem uma à outra.

### Um espelho inclinado

Sobre papel quadriculado, trace a diagonal $y=x$. Para passar de $(4,1)$ a $(1,4)$ percorremos três casas à esquerda e três para cima. A direção desse caminho é perpendicular à diagonal. O ponto médio é $(2{,}5,2{,}5)$ e pertence a ela. Verificamos assim as duas condições exigidas para a reflexão.

A mesma troca de coordenadas funciona para $(a,b)$. O ponto médio tem as duas coordenadas iguais a $(a+b)/2$, e os deslocamentos $b-a$ e $a-b$ são opostos. Quando $a=b$, o ponto já pertence ao espelho.

:::tente
Dois furos correspondentes estão em $(2,-1)$ e $(2,7)$. Por onde passou a dobra?
:::resposta
O segmento que os une é vertical e seu ponto médio é $(2,3)$. A perpendicular por esse ponto é a horizontal $y=3$.
:::
