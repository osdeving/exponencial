---
id: cal-03-integrais-cal-03-03
topicId: cal-03-integrais
title: Integral definida em contextos geométricos e físicos
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Distinguir variação líquida e quantidade total percorrida.
status: ready
goals:
  - Distinguir variação líquida e quantidade total percorrida
prerequisites:
tags:
  - cal-03-03
canonicalIds:
  - CAL.03.03
---
## Calcular uma acumulação pelas extremidades

Ao somar retângulos para a vazão $t^2$ nos dois primeiros minutos, encontramos $8/3$ litros. Há uma maneira bem mais curta de chegar ao mesmo resultado. A função $F(t)=t^3/3$ tem derivada $t^2$ e a diferença $F(2)-F(0)$ também vale $8/3$. A ligação entre as duas contas é o teorema fundamental do cálculo.

Denote por $G(x)$ a quantidade acumulada desde o instante $a$ até $x$. Quando o relógio avança de $x$ para $x+h$, o acréscimo corresponde apenas à faixa nova. A parte anterior aparece nas duas quantidades e se cancela. Para $h>0$,

$$
\frac{G(x+h)-G(x)}h=\frac1h\int_x^{x+h}f(t)\,dt.
$$

Se nessa faixa a taxa fica entre $m$ e $M$, a quantidade acumulada fica entre $mh$ e $Mh$. Dividir pela duração coloca a taxa média entre $m$ e $M$. Para $h<0$, invertemos os extremos da integral e o sinal do denominador, obtendo a média do lado esquerdo.

Para uma função contínua $f$, a acumulação $G(x)=\int_a^x f(t)\,dt$ satisfaz $G'(x)=f(x)$ no interior. De fato, o quociente de diferenças de $G$ é a média de $f$ em um intervalo que encolhe. Essa média fica entre os valores mínimo e máximo ali, e ambos tendem a $f(x)$ pela continuidade.

Como duas primitivas diferem por constante e $G(a)=0$, segue $\int_a^b f(t)\,dt=F(b)-F(a)$ para qualquer primitiva $F$.

## Exemplo resolvido

Se $v(t)=2t-2$ entre 0 e 2 segundos, uma primitiva é $t^2-2t$. Seus valores em 0, 1 e 2 são 0, $-1$ e 0. O deslocamento total é zero. Como a velocidade troca de sinal em 1, o móvel percorre uma unidade para trás e uma para frente. A distância total é 2.

Uma integral pode ser negativa. Para distância total, integre o módulo da velocidade, separando os intervalos em que o sinal muda.

## Área e sinal

O gráfico da velocidade do exemplo é uma reta que vai de $(0,-2)$ a $(2,2)$. Há dois triângulos com base 1 e altura 2. O primeiro entra com sinal negativo na integral porque as alturas dos retângulos naquele trecho são negativas. A área geométrica conjunta vale $1+1=2$.

A ordem dos limites também afeta o sinal. Trocá-los substitui $F(b)-F(a)$ por $F(a)-F(b)$. Por exemplo, $\int_2^0 t^2\,dt=-8/3$. A troca muda a orientação da conta, mesmo com o integrando sempre não negativo.

## A taxa que produziria o mesmo total

Qual vazão constante colocaria $8/3$ litros no tanque em dois minutos? Dividindo a quantidade pela duração obtemos $4/3$ L/min. Para uma função contínua em $[a,b]$, com $a<b$, o valor médio é

$$
\frac1{b-a}\int_a^b f(t)\,dt.
$$

Aplique o teorema do valor médio à acumulação $G$. Sua taxa média no intervalo é o número acima e existe um ponto interior $c$ onde $G'(c)=f(c)$ coincide com essa taxa. Para $f(t)=t^2$, ocorre em $c=\sqrt{4/3}$. Já a média das vazões inicial e final daria $(0+4)/2=2$, sem considerar como a vazão variou entre elas.

:::tente
Para $v(t)=2t-2$, calcule o deslocamento e a distância de $t=0$ até $t=3$ segundos.
:::resposta
A primitiva $F(t)=t^2-2t$ vale 0, $-1$ e 3 nos instantes 0, 1 e 3. O deslocamento é $3-0=3$. Até a troca de sentido percorre-se 1 unidade, depois $3-(-1)=4$. A distância é 5.
:::
