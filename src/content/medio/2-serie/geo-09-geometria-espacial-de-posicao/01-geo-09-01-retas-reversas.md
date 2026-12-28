---
id: geo-09-geometria-espacial-de-posicao-geo-09-01
topicId: geo-09-geometria-espacial-de-posicao
title: Retas reversas
difficulty: Médio
estimatedMinutes: 31
order: 1
summary: Distinguir retas reversas de paralelas no espaço.
status: ready
goals:
  - Distinguir retas reversas de paralelas no espaço
prerequisites:
tags:
  - geo-09-01
canonicalIds:
  - GEO.09.01
---
## Retas reversas

No espaço, duas retas são **reversas** quando nenhum plano contém ambas. Se fossem paralelas estariam num mesmo plano. Se tivessem um encontro, também definiriam um plano. Assim basta verificar que têm direções diferentes e não se encontram.

Considere uma aresta horizontal no piso de um cubo e uma aresta do teto orientada da frente para o fundo. Elas passam por alturas distintas e suas direções não são paralelas.

### Teste por coordenadas

Tome $r=(t,0,0)$ e $s=(1,u,2)$, com $t,u$ reais. A primeira linha varia em $x$ e a outra em $y$. Para um encontro seria preciso $t=1$, $u=0$ e $0=2$. A última igualdade é impossível. As retas são reversas.

Vistas de cima, essas linhas parecem se cruzar no ponto $(1,0)$. A projeção descartou justamente a altura que as separa.

### A distância entre os dois trilhos

Para ligar os trilhos do exemplo com uma haste, podemos escolher livremente um ponto em cada um. A vista superior sugere ligar os dois pontos que aparecem sobrepostos. É preciso verificar se essa escolha de fato produz a menor haste.

Tome $P=(t,0,0)$ sobre o primeiro trilho e $Q=(1,u,2)$ sobre o segundo. No piso, a diferença horizontal tem componentes $1-t$ e $u$, logo seu comprimento ao quadrado é $(1-t)^2+u^2$. O desnível entre os trilhos é sempre $2$. Aplicando Pitágoras mais uma vez, obtemos

$PQ^2=(1-t)^2+u^2+4$.

Os dois primeiros termos nunca são negativos e podem se anular juntos. Basta escolher $t=1$ e $u=0$. A menor haste vai, portanto, de $(1,0,0)$ a $(1,0,2)$ e mede $2$. Por ser vertical, ela é perpendicular a ambos os trilhos.

O raciocínio depende do fato de que tratamos os trilhos como retas inteiras. Se um deles for um trecho finito, o par de pontos calculado pode ficar fora do material disponível.

:::tente
Se o primeiro trilho ocupa somente $3\le t\le7$, quanto mede agora a haste mais curta?
:::resposta
Ainda podemos fazer $u=0$. O menor valor de $(1-t)^2$ no trecho é $4$, em $t=3$. O comprimento mínimo é $\sqrt{4+4}=2\sqrt2$.
:::

## A distância entre duas retas quaisquer do espaço

Considere as retas $r$ e $s$ dadas pelos pontos $A+tu$ e $B+kv$, com $t,k$ reais e vetores não nulos $u,v$. Os parâmetros são independentes, pois podemos escolher um ponto em cada reta sem prender a segunda escolha à primeira. Escreva $w=B-A$. De um ponto da primeira a outro da segunda, o deslocamento é

$w+kv-tu$.

Procuramos a parte desse deslocamento que nenhum ajuste de $t$ ou $k$ conseguirá remover. Com direções não paralelas, imagine o plano que passa por $A$ e contém as direções $u$ e $v$. Todo movimento em qualquer das duas retas preserva a separação medida perpendicularmente a esse plano.

### Encontrar uma direção normal

Para $u=(a,b,c)$ e $v=(d,e,f)$, tome $n=(bf-ce,cd-af,ae-bd)$. Esse vetor é o produto vetorial de $u$ e $v$. Podemos usar a fórmula diretamente verificando que a soma dos produtos das coordenadas de $n$ com as de $u$ é zero, pois cada parcela aparece duas vezes com sinais contrários. O mesmo acontece com $v$. Em eixos perpendiculares de mesma unidade, esse teste garante a perpendicularidade por Pitágoras. O vetor $n$ só é nulo se as duas direções forem proporcionais. De fato, se $a\ne0$, as igualdades $cd=af$ e $ae=bd$ dão $v=(d/a)u$. Se a primeira coordenada de $u$ é nula, use a mesma conta com uma coordenada não nula.

A projeção de qualquer deslocamento de uma reta à outra na direção normal tem o mesmo comprimento. A soma dos produtos de suas coordenadas com as de $n$ vale sempre $w\cdot n$, pois $u\cdot n=v\cdot n=0$. Pela relação entre produto escalar e cosseno, a distância procurada é

$d=\frac{\lvert w\cdot n\rvert}{\lVert n\rVert}$.

Ainda devemos justificar que esse comprimento mínimo é atingido. Projete ortogonalmente a segunda reta no plano que construímos. Sua imagem é uma reta de direção $v$. No plano, ela cruza a primeira reta em um ponto único, pois $u$ e $v$ não são paralelos. O ponto da segunda reta que se projeta nesse encontro fornece o outro extremo da ligação perpendicular. Todas as outras ligações têm, além da separação normal, uma componente no plano que aumenta o comprimento. Se $d=0$, as próprias retas se encontram.

### Uma ligação inclinada

Tome $A=(0,0,0)$, $B=(4,-1,1)$, $u=(1,1,0)$ e $v=(0,1,1)$. A normal é $(1,-1,1)$ e o produto com $w$ vale $4+1+1=6$. Assim $d=6/\sqrt3=2\sqrt3$. Para localizar as pontas, faça o deslocamento $(4-t,-1+k-t,1+k)$ ser perpendicular a $u$ e $v$. A primeira condição dá $3+k-2t=0$ e a segunda, $2k-t=0$. Então $t=2k$, $3-3k=0$, logo $k=1$ e $t=2$. As pontas são $(2,2,0)$ e $(4,0,2)$. A diferença $(2,-2,2)$ tem o comprimento calculado e aponta ao longo da normal.

:::tente
Conserve $A,u,v$ e troque $B$ por $(4,3,-1)$. As retas ainda são reversas?
:::resposta
Agora $w\cdot n=4-3-1=0$. As direções não são paralelas, portanto a distância zero indica um encontro. Com $k=1$ a segunda reta passa por $(4,4,0)$. Na primeira basta tomar $t=4$. Assim localizamos o encontro.
:::

## O caso em que as direções são paralelas

Se $v$ é múltiplo de $u$, a normal obtida pelo produto vetorial é nula e não se pode dividir pelo seu módulo. Basta fixar $B$ e procurar o ponto $A+tu$ mais próximo. O deslocamento $w-tu$ deve ser perpendicular a $u$. Logo $(w-tu)\cdot u=0$ e $t=(w\cdot u)/(u\cdot u)$. O denominador é positivo. Os segmentos perpendiculares que partem dos demais pontos da segunda reta têm o mesmo comprimento, pois são translações do primeiro.

:::tente
Duas retas de direção $(1,1,0)$ passam pela origem e por $(3,1,2)$, respectivamente. A que distância estão?
:::resposta
Com $A=(0,0,0)$ e $B=(3,1,2)$, obtemos $t=(3+1)/(1+1)=2$. A perpendicular vai de $(2,2,0)$ até $B$. Seu deslocamento é $(1,-1,2)$ e a distância vale $\sqrt{1+1+4}=\sqrt6$.
:::
