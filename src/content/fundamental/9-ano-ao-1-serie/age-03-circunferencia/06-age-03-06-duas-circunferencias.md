---
id: age-03-circunferencia-age-03-06
topicId: age-03-circunferencia
title: Duas circunferências
difficulty: Médio
estimatedMinutes: 33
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

## Três circunferências e o centro radical

Três sensores ocupam os pontos $A=(0,0)$, $B=(6,0)$ e $C=(0,8)$. Um objeto está a $5$ unidades dos três. Das equações $x^2+y^2=25$ e $(x-6)^2+y^2=25$ obtemos $-12x+36=0$, logo $x=3$. Restam as posições $(3,4)$ e $(3,-4)$. Para aproveitar a terceira leitura, subtraia a primeira equação de $x^2+(y-8)^2=25$. Vem $-16y+64=0$, daí $y=4$. Só a posição $(3,4)$ satisfaz as três.

Repita agora com raio $4$ nos três sensores. As diferenças de equações permanecem iguais porque as três constantes mudaram juntas. Continuamos encontrando $(3,4)$, mas a distância medida até cada sensor vale $5$. Portanto **não existe** posição compatível com as três novas leituras.

### O que as diferenças garantem

Para uma circunferência de centro $(a_i,b_i)$ e raio $r_i$, defina

$P_i(x,y)=(x-a_i)^2+(y-b_i)^2-r_i^2$.

Ter potência zero significa pertencer à circunferência. Igualar $P_1=P_2$ e $P_1=P_3$ exige apenas que as três potências tenham o mesmo valor. No exemplo modificado o valor comum é $25-16=9$.

Quando os três centros não estão alinhados, as retas dos pares de centros $AB$ e $AC$ não são paralelas. Como cada eixo radical é perpendicular à respectiva reta dos centros, os dois eixos também não são paralelos. Seu encontro único é o **centro radical**. A terceira igualdade $P_2=P_3$ é consequência das duas primeiras, portanto o terceiro eixo passa pelo mesmo ponto. Esse argumento independe de haver interseções reais entre as circunferências.

Quando a potência comum é positiva, as tangentes traçadas desse ponto a qualquer uma das três circunferências têm o mesmo comprimento. De fato, se $T$ é um contato, o raio até $T$ é perpendicular à tangente e Pitágoras dá $PT^2=PC_i^2-r_i^2$. No exemplo de raio $4$, cada tangente mede $\sqrt9=3$.

:::tente
Mantenha os três centros e troque os três raios por $6$. Há um centro radical? Há um ponto comum às três circunferências? Podemos traçar tangentes a partir do centro radical?
:::resposta
As diferenças continuam dando $(3,4)$. A potência comum passa a $25-36=-11$. O centro radical existe, mas está dentro de todos os discos. Como a potência não é zero, ele não pertence a nenhuma borda. Não há outro candidato comum e não partem tangentes de um ponto interior.
:::

## Centros alinhados e leituras adicionais

Coloque três centros distintos sobre o eixo horizontal, em $0,4,8$. Todos os eixos radicais são verticais. Com raios iguais, os dois primeiros centros impõem $x=2$ e os dois últimos impõem $x=6$. As retas são paralelas distintas e nenhuma potência pode ser comum às três.

Use agora raios $5,3,5$. Para comparar a primeira e a segunda escrevemos $x^2-25=(x-4)^2-9$, depois de eliminar $y^2$. Logo $8x=32$ e $x=4$. Comparando a primeira com a última, também encontramos $x=4$. Todos os pontos dessa reta têm potências iguais nas três. Exigir potência zero reduz a condição a $16+y^2=25$. Há dois encontros comuns, $(4,3)$ e $(4,-3)$. Não há centro radical único.

Se dois centros coincidirem, raios iguais tornam as duas leituras redundantes e raios diferentes as tornam incompatíveis. Para quatro ou mais leituras, uma estratégia é começar com três centros não alinhados, se existirem. Obtenha o único candidato pelas diferenças e confira cada equação original. Se todos os centros distintos estiverem alinhados, use duas leituras para obter até dois candidatos e teste os demais dados.

:::tente
Na configuração com raios $5,3,5$, acrescente um sensor em $(4,5)$ com leitura $2$. Qual posição sobrevive? E se a leitura fosse $4$?
:::resposta
De $(4,5)$ aos candidatos $(4,3)$ e $(4,-3)$ as distâncias são $2$ e $8$. A leitura $2$ conserva apenas o primeiro. A leitura $4$ rejeita ambos, logo o conjunto de posições compatíveis fica vazio.
:::
