---
id: age-03-circunferencia-age-03-06
topicId: age-03-circunferencia
title: Duas circunferências
difficulty: Médio
estimatedMinutes: 17
order: 6
summary: Distinguir tangência interna, tangência externa e interseção de duas circunferências.
status: ready
goals:
  - Distinguir tangência interna, tangência externa e interseção de duas circunferências
prerequisites:
tags:
  - age-03-06
canonicalIds:
  - AGE.03.06
---
## Duas circunferências

Ligue os centros a um ponto comum. Os comprimentos formados são os raios $R,r$ e a distância $d$ entre os centros. Para $d>0$, um triângulo não achatado é possível exatamente quando $\lvert R-r\rvert<d<R+r$. Há então duas soluções espelhadas na linha dos centros.

No limite $d=R+r$, há tangência externa. No limite $d=\lvert R-r\rvert>0$, há tangência interna. Fora do intervalo fechado, não há ponto comum.

### Duas marcas no mapa

Os centros $(1,2)$ e $(4,6)$ distam $\sqrt{3^2+4^2}=5$. Com raios $6$ e $2$, temos $4<5<8$. As duas bordas se cruzam duas vezes.

Se $d=0$, os círculos são concêntricos. Com raios iguais as circunferências coincidem, caso contrário não se encontram.

### Como localizar os pontos comuns

Dois transmissores estão em $A=(0,0)$ e $B=(8,0)$. Um receptor mede distância $5$ a cada um. A posição $(x,y)$ satisfaz ao mesmo tempo $x^2+y^2=25$ e $(x-8)^2+y^2=25$.

Subtraia a primeira igualdade da segunda. O termo $y^2$ desaparece e, depois da expansão de $(x-8)^2$, desaparece também $x^2$. Resta $-16x+64=0$, de onde $x=4$. Isso concorda com a geometria. Todo ponto equidistante dos transmissores fica na mediatriz do segmento $AB$.

Só agora volte a uma das equações. Com $x=4$, temos $16+y^2=25$, logo $y=3$ ou $y=-3$. Uma informação a mais, como saber que o receptor está ao norte da estrada que une os transmissores, pode eliminar uma das respostas.

O cancelamento dos quadrados funciona mesmo quando os raios diferem, desde que seus coeficientes sejam iguais nas duas equações. A reta obtida por subtração contém as soluções comuns. Ainda precisamos exigir uma das equações originais, pois a subtração sozinha perdeu informação.

### O significado da reta que sobrou

O primeiro membro de $x^2+y^2-25=0$ vale o quadrado da distância a $A$ menos o quadrado do raio. Esse número é a potência do ponto em relação à primeira circunferência. O mesmo vale para a segunda. Portanto a subtração pede que as duas potências sejam iguais. A reta dos pontos que satisfazem essa igualdade chama-se **eixo radical**.

Mesmo que os raios sejam diferentes, podemos colocar os centros em $(0,0)$ e $(d,0)$ com $d>0$. Se os raios são $R$ e $r$ nessa ordem, igualar as potências dá $2dx=d^2+R^2-r^2$. A abscissa fica fixa. O eixo radical é perpendicular à reta dos centros e coincide com a mediatriz apenas quando $R=r$.

:::tente
Se as duas distâncias fossem $3$, a subtração ainda daria $x=4$. Haveria posição possível?
:::resposta
Não. Seria necessário $16+y^2=9$. A distância entre os transmissores supera a soma dos raios.
:::
