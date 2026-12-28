---
id: linear-equations-forms
topicId: linear-equations
title: Equações com Parênteses e Frações
difficulty: Difícil
estimatedMinutes: 19
order: 3
summary: Operações reversíveis numa equação com denominadores constantes.
status: ready
goals:
  - Resolver distributiva em equações
  - Lidar com frações em equações
  - Revisar etapas algébricas
prerequisites:
  - linear-problems
tags:
canonicalIds:
  - ALG.04.02
  - ALG.04.03
  - ALG.04.05
  - ALG.04.06
  - ALG.04.07
---
De $A=B$ segue $A+c=B+c$. A volta é possível subtraindo $c$. Multiplicar por uma constante $k$ também preserva a igualdade, mas para recuperar a equação original por divisão é preciso $k\ne0$. Dizemos que duas equações são equivalentes quando têm as mesmas soluções.

## Eliminando dois denominadores

Considere $\frac{x-1}{3}+\frac{x+2}{2}=6$. Multiplique os dois membros por $6$. Cada fração perde o denominador e resta $2(x-1)+3(x+2)=36$.

Distribua os coeficientes. A soma $2x-2+3x+6$ dá $5x+4$. Subtraia $4$ de ambos os membros e divida por $5$. Assim $x=32/5$. A conferência dá $9/5+21/5=6$.

Multiplicar $2x=8$ por zero produz $0=0$, aceita por todo real. A implicação vale apenas numa direção e a informação sobre $x$ desaparece.

## Inequações e intervalos

A desigualdade $2<5$ continua verdadeira quando somamos três aos dois lados. Mas multiplicar por $-1$ leva a $-2>-5$. Para justificar a troca, note que $u<v$ significa $v-u>0$. Para $k<0$, temos $k(v-u)<0$, ou seja, $kv-ku<0$. Portanto $ku>kv$. Dividir por um número negativo dá a mesma inversão, pois é multiplicar pelo inverso negativo.

Resolva $5-2x\le11$. Subtraindo cinco obtemos $-2x\le6$. Dividir por $-2$ inverte a ordem, deixando $x\ge-3$. Na reta representamos $-3$ por um ponto fechado e marcamos tudo à direita. Em notação de intervalo, a resposta é $[-3,+\infty)$. O colchete inclui o extremo. O infinito não é um número da reta e fica sempre do lado aberto.

Um sistema de inequações exige simultaneamente as condições dadas. Acrescente $3x+1<7$ ao problema anterior. A nova condição é $x<2$, com ponto aberto em dois. A interseção das duas regiões é $[-3,2)$. O sinal fechado à esquerda e o aberto à direita registram exatamente quais extremos servem.

## Quando o denominador contém uma letra

Considere $(x+2)/(x-1)=3$. Antes da multiplicação, anote que $x=1$ está excluído. Em qualquer outro ponto, multiplicar ambos os membros por $x-1$ é reversível. Obtemos $x+2=3(x-1)$. A expansão dá $x+2=3x-3$, portanto $5=2x$ e $x=5/2$.

Para verificar, use a fração inicial. O numerador fica $9/2$ e o denominador $3/2$. O quociente é 3. Se estivéssemos resolvendo uma desigualdade, saber que o fator é diferente de zero não bastaria. Também precisaríamos determinar o sinal de $x-1$ antes de multiplicar.

:::tente
Resolva $(x-2)/(x-2)=0$. Que conclusão viria de multiplicar mecanicamente pelo denominador?
:::resposta
A multiplicação dá $x-2=0$, cujo único candidato é justamente o valor excluído. Para qualquer outra entrada o quociente é 1. A equação não admite solução.
:::

## Uma equação do primeiro grau pode representar uma reta

A igualdade $2x+y=7$ tem duas incógnitas. Para cada escolha real de $x$, podemos encontrar a altura $y=7-2x$. O ponto $(0,7)$ pertence à reta e cada avanço horizontal de uma unidade produz uma descida de duas unidades. A razão entre a variação vertical e a horizontal vale $-2$.

Para desenhar uma paralela distinta por $(1,2)$, conserve essa razão e meça o deslocamento a partir do ponto indicado. Assim $y-2=-2(x-1)$, ou $y=-2x+4$. As alturas das duas retas diferem sempre por três, por isso não se encontram.

Para obter a perpendicular, imagine girar o passo de uma unidade para a direita e duas para baixo em um quarto de volta no sentido anti-horário. A parte para a direita vira uma unidade para cima. A parte para baixo vira duas para a direita. O novo passo é $(2,1)$, de razão vertical por horizontal $1/2$. Pelo mesmo ponto, a reta é $y-2=(x-1)/2$.

Em geral, o passo $(1,m)$ vira $(-m,1)$. Se $m\ne0$, a taxa perpendicular é $-1/m$. Com $m=0$ a reta original é horizontal e a perpendicular é vertical, descrita por uma equação $x=c$. O [gráfico da função afim](?leitura=affine-graph) desenvolve também o encontro dessas retas.

:::tente
Escreva as equações das retas que passam por $(3,-1)$ e são, respectivamente, paralela e perpendicular a $x=6$. Qual delas pode dar uma única altura para cada entrada real?
:::resposta
A paralela é vertical e tem abscissa constante $x=3$. A perpendicular é horizontal e tem equação $y=-1$. Só a segunda determina uma única altura para cada entrada. A primeira reúne várias alturas na entrada três e nenhuma nas demais.
:::
