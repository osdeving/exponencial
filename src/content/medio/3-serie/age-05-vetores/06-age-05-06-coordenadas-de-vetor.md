---
id: age-05-vetores-age-05-06
topicId: age-05-vetores
title: Coordenadas de vetor
difficulty: Médio
estimatedMinutes: 48
order: 6
summary: Representar deslocamentos em duas ou três dimensões numa base cartesiana.
status: ready
goals:
  - Representar deslocamentos em duas ou três dimensões numa base cartesiana
prerequisites:
tags:
  - age-05-06
canonicalIds:
  - AGE.05.06
---
## Coordenadas de vetor

Na malha do plano, $e_1=(1,0)$ e $e_2=(0,1)$ são deslocamentos unitários dos eixos. Escrever $v=(a,b)$ equivale a escrever $v=ae_1+be_2$. As componentes são únicas, pois a primeira parcela só altera a abscissa e a segunda só altera a ordenada.

No espaço, acrescente o terceiro eixo. A seta de $A=(x_A,y_A,z_A)$ a $B=(x_B,y_B,z_B)$ tem coordenadas $(x_B-x_A,y_B-y_A,z_B-z_A)$, pois somadas a $A$ devem produzir $B$.

### Um deslocamento no espaço

Entre $A=(-1,2,5)$ e $B=(2,6,-7)$ obtemos $(3,4,-12)$. As duas componentes horizontais dão comprimento $\sqrt{3^2+4^2}=5$. A diferença de altura dá o outro cateto, de medida $12$. O módulo total é $\sqrt{5^2+12^2}=13$.

As coordenadas dependem da base. Se a unidade do primeiro eixo passar a valer o dobro da antiga, a mesma componente física nesse eixo será representada pela metade do número original.

### Dois passos nas diagonais da malha

Troque os passos horizontal e vertical por $p=(1,1)$ e $q=(1,-1)$. Para produzir $(6,2)$, procure números $s,t$ com $sp+tq=(6,2)$. Na horizontal os passos somam $s+t=6$. Na vertical, $s-t=2$. Somando as igualdades, segue $2s=8$, logo $s=4$ e $t=2$. O mesmo vetor que tinha coordenadas $(6,2)$ na base usual tem coordenadas $(4,2)$ na base formada por $p,q$.

O método funciona para qualquer par $(x,y)$. Basta tomar $s=(x+y)/2$ e $t=(x-y)/2$. As duas equações impõem esses valores, o que garante tanto a existência quanto a unicidade da representação.

### O produto escalar nas coordenadas usuais

Nos eixos perpendiculares com a mesma unidade, definimos o produto escalar de $u=(a,b)$ e $v=(c,d)$ por $u\cdot v=ac+bd$. O resultado é um número. Sua interpretação geométrica aparece ao medir a distância entre as pontas das setas desenhadas a partir de uma origem comum.

Pelas coordenadas, $\lVert u-v\rVert^2=(a-c)^2+(b-d)^2$. Expandindo, obtemos $\lVert u\rVert^2+\lVert v\rVert^2-2(ac+bd)$. Pela lei dos cossenos, para vetores não nulos que formam um ângulo $\theta$, a última parcela deve ser $-2\lVert u\rVert\lVert v\rVert\cos\theta$. Assim, $u\cdot v=\lVert u\rVert\lVert v\rVert\cos\theta$. Para vetores paralelos, a mesma igualdade resulta da soma ou diferença dos comprimentos.

No exemplo, $p\cdot q=1-1=0$, portanto as duas diagonais são perpendiculares entre si. Cada uma mede $\sqrt2$. Por isso a conta do comprimento nas novas coordenadas precisa incluir esse fator. A soma $4^2+2^2=20$ precisa ser multiplicada por $2$ para dar o quadrado do módulo, que nas coordenadas usuais vale $6^2+2^2=40$.

:::tente
Que ângulo formam $u=(1,0)$ e $v=(-1,1)$?
:::resposta
O produto é $-1$ e os módulos são $1$ e $\sqrt2$. Logo $\cos\theta=-1/\sqrt2$. O ângulo entre as setas é $135^\circ$, coerente com o produto negativo.
:::

## Coordenadas numa base oblíqua

Imagine um equipamento de desenho com dois comandos. Um passo do primeiro move a ponta por $p=(2,0)$. Um passo do segundo move por $q=(1,1)$. O segundo comando avança na horizontal ao mesmo tempo que sobe. Para chegar a $(7,3)$ a partir da origem são necessários três passos de $q$. Eles já fornecem três das sete unidades horizontais. As quatro restantes exigem dois passos de $p$. Portanto $(7,3)=2p+3q$.

O par $(2,3)$ registra os coeficientes na base ordenada $(p,q)$. O comprimento do desenho continua sendo $\sqrt{7^2+3^2}=\sqrt{58}$. Aplicar Pitágoras diretamente aos contadores $2$ e $3$ exigiria que os comandos fossem unitários e perpendiculares.

![Na base usual o destino mede sete unidades à direita e três acima. O mesmo destino é alcançado com dois passos horizontais p e três passos inclinados q.](/content-assets/geometria/base-obliqua.svg)

### Quando os comandos bastam

Uma **base** permite escrever cada vetor de uma única maneira como soma de múltiplos dos vetores escolhidos. Os coeficientes podem ser números reais, inclusive negativos. Para $p=(a,b)$ e $q=(c,d)$, obter $(x,y)=sp+tq$ equivale a resolver

$as+ct=x,\qquad bs+dt=y$.

Multiplique a primeira igualdade por $d$ e a segunda por $c$, depois subtraia. O termo em $t$ desaparece e fica $(ad-bc)s=dx-cy$. Para eliminar $s$, multiplique a segunda por $a$ e retire a primeira multiplicada por $b$. Surge $(ad-bc)t=ay-bx$.

Escrevendo $\Delta=ad-bc$, se $\Delta\ne0$ há uma única escolha possível,

$s=(dx-cy)/\Delta,\qquad t=(ay-bx)/\Delta$.

A substituição dá $as+ct=(adx-bcx)/\Delta=x$ e $bs+dt=(ady-bcy)/\Delta=y$. Isso prova também a existência.

Se $\Delta=0$, os vetores estão na mesma linha quando ambos são não nulos. Por exemplo, se $a\ne0$, a igualdade $ad=bc$ dá $d=bc/a$, logo $q=(c/a)p$. Se $a=0$ e $b\ne0$, temos $c=0$ e as duas direções são verticais. Um vetor nulo tampouco fornece uma segunda direção. Em todos esses casos, alguns destinos são impossíveis e os destinos alcançáveis admitem mais de uma escolha dos comandos.

### Como recuperar o comprimento

Na base usual, o produto escalar se distribui sobre a soma porque os produtos de números reais se distribuem em cada coordenada. Assim,

$\lVert sp+tq\rVert^2=s^2\lVert p\rVert^2+2st(p\cdot q)+t^2\lVert q\rVert^2$.

No equipamento do exemplo, $\lVert p\rVert^2=4$, $\lVert q\rVert^2=2$ e $p\cdot q=2$. Para $s=2$ e $t=3$, obtemos $16+24+18=58$. O termo $24$ mede a contribuição conjunta das duas direções. Ele desaparece para quaisquer contadores quando os comandos são perpendiculares.

:::tente
Com os mesmos comandos, que coeficientes levam a ponta a $(-1,3)$? Confira a distância tanto na base usual como na oblíqua.
:::resposta
O segundo comando ainda precisa de $t=3$. Assim $2s+3=-1$ e $s=-2$. Na base usual o quadrado da distância é $1+9=10$. Na oblíqua é $(-2)^2\cdot4+2(-2)3\cdot2+3^2\cdot2=16-24+18=10$. O sinal do termo misto mudou porque o primeiro passo se inverteu.
:::

## Produto vetorial e área no espaço

Uma chapa tem dois lados adjacentes representados por $u=(1,1,0)$ e $v=(0,1,1)$. Queremos instalar uma haste perpendicular a ambos. Para que $n=(x,y,z)$ seja perpendicular a $u$ precisamos de $x+y=0$. Para que também seja perpendicular a $v$, precisamos de $y+z=0$. Logo $x=z=-y$. Uma escolha é $n=(1,-1,1)$. Todos os seus múltiplos não nulos servem.

Há uma escolha particular de comprimento e sentido que dá uma regra única para cada par ordenado. Dados $u=(a,b,c)$ e $v=(d,e,f)$ em eixos cartesianos unitários orientados pela regra da mão direita, definimos

$u\times v=(bf-ce,\;cd-af,\;ae-bd)$.

Cada componente é uma diferença de produtos de duas coordenadas. Na primeira usamos as coordenadas de ordem 2 e 3. Depois usamos 3 e 1, por fim 1 e 2. Isso explica o sinal do componente do meio. No exemplo, obtemos exatamente $(1,-1,1)$.

O produto escalar de $u$ com esse resultado é $abf-ace+bcd-abf+ace-bcd=0$. Fazendo a conta com $v$, também se cancelam as parcelas aos pares. O vetor obtido é perpendicular a ambos sempre que não for nulo. Trocar os fatores muda o sinal das três componentes. Para lembrar o sentido, curve os dedos da mão direita desde o primeiro vetor até o segundo pelo menor ângulo. O polegar estendido indica a direção orientada do produto. Na base usual, o primeiro eixo cruzado com o segundo dá o terceiro.

### Por que o módulo é a área

Ao elevar as três componentes ao quadrado e somar, os termos mistos são $-2bcef-2acdf-2abde$. Os outros seis termos são os produtos de um quadrado de $u$ por um quadrado de $v$ de posição diferente. São exatamente os termos que sobram ao expandir

$\lVert u\rVert^2\lVert v\rVert^2-(u\cdot v)^2$.

Logo essa diferença é $\lVert u\times v\rVert^2$. Para dois vetores não nulos de ângulo $\theta$, substitua $u\cdot v=\lVert u\rVert\lVert v\rVert\cos\theta$. De $1-\cos^2\theta=\sin^2\theta$ obtemos

$\lVert u\times v\rVert=\lVert u\rVert\lVert v\rVert\sin\theta$,

pois o seno é não negativo entre zero e meia-volta. A segunda medida vezes o seno é a altura do paralelogramo de base $\lVert u\rVert$. Na chapa, a área é $\sqrt{1+1+1}=\sqrt3$. Se as direções forem paralelas, o paralelogramo fica achatado e o produto é nulo. Com um vetor nulo a fórmula em coordenadas também dá zero.

:::tente
Uma peça triangular tem vértices $A=(1,0,1)$, $B=(3,0,1)$ e $C=(1,3,5)$. Calcule a área e encontre um vetor unitário perpendicular à peça.
:::resposta
Os lados que partem de $A$ são $(2,0,0)$ e $(0,3,4)$. O produto vetorial é $(0,-8,6)$, de módulo $10$. O triângulo ocupa metade do paralelogramo, portanto sua área é $5$. Dividindo o vetor por $10$, obtemos $(0,-4/5,3/5)$. Seu oposto aponta para o outro lado e também serve.
:::

## Três passos para descrever o espaço

Junte à chapa um terceiro comando $w$. Se ele permanecer no plano dos dois primeiros, os três juntos ainda não alcançam pontos fora da chapa prolongada. Para verificar se há avanço perpendicular, tome $n=u\times v$ e calcule $n\cdot w$. Quando $n\ne0$, a projeção de $w$ sobre a normal tem comprimento $\lvert n\cdot w\rvert/\lVert n\rVert$. Isso decorre da expressão do produto escalar pelo cosseno.

A área da base é $\lVert n\rVert$. Multiplicando pela altura, obtemos o volume do paralelepípedo,

$V=\lvert (u\times v)\cdot w\rvert$.

A expressão dentro do módulo é o **produto misto**. O trio é uma base do espaço exatamente quando esse produto é diferente de zero. Para provar, tente escrever um deslocamento qualquer $z$ na forma $z=su+tv+kw$. O produto escalar por $n$ elimina os dois primeiros termos e exige $k=(n\cdot z)/(n\cdot w)$. Escolhido esse valor, $z-kw$ tem componente normal zero e fica no plano de $u,v$. Nesse plano a conta de duas coordenadas já provada determina um único par $s,t$. Se o produto misto for zero, os três vetores ficam contidos em algum plano e não podem gerar todo o espaço.

:::tente
Para $u=(1,1,0)$, $v=(0,1,1)$ e $w=(0,0,2)$, escreva $z=(3,4,5)$ na nova base e calcule o volume da caixa de lados $u,v,w$.
:::resposta
Temos $n=(1,-1,1)$, $n\cdot w=2$ e $n\cdot z=4$. Logo $k=2$. Resta $z-2w=(3,4,1)$. A primeira coordenada impõe $s=3$ e a última dá $t=1$. A segunda confirma $3+1=4$. O volume é $\lvert2\rvert=2$ e as coordenadas são $(3,1,2)$.
:::
