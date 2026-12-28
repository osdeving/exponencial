---
id: analytic-parallelism
topicId: analytic-geometry
title: Paralelismo e Perpendicularidade
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Comparar direções de retas e calcular a distância perpendicular.
status: ready
goals:
  - Comparar direções de retas e calcular a distância perpendicular
prerequisites:
tags:
canonicalIds:
  - AGE.02.04
  - AGE.02.05
  - AGE.02.06
  - AGE.02.07
  - AGE.02.08
---
## Paralelismo e Perpendicularidade

A reta $Ax+By+C=0$, com $(A,B)\ne(0,0)$, tem direção $(B,-A)$. Somar esse deslocamento a qualquer ponto da reta altera o primeiro membro em $AB-BA=0$. Um quarto de volta fornece a direção normal $(A,B)$.

Retas de direções proporcionais são paralelas ou coincidentes. Para direções $(1,m)$ e $(1,n)$, a perpendicularidade exige $1+mn=0$. De fato, girar $(1,m)$ dá $(-m,1)$, de inclinação $-1/m$ se $m\ne0$. No caso horizontal, a perpendicular é vertical.

A projeção de um deslocamento $(u,v)$ sobre uma direção não nula $(a,b)$ mede $\lvert au+bv\rvert/\sqrt{a^2+b^2}$. Isso se obtém pela lei dos cossenos, expandindo $(u-a)^2+(v-b)^2$ para escrever o cosseno do ângulo entre as direções. Para o menor ângulo entre duas retas, use o módulo desse cosseno.

A distância de $P=(x,y)$ à reta é a projeção de $P-Q$ na normal, com $Q$ qualquer da reta. Como $Ax_Q+By_Q=-C$, resulta $d=\lvert Ax+By+C\rvert/\sqrt{A^2+B^2}$.

### Separação de duas paralelas

Compare $3x+4y=10$ e $3x+4y=25$. A normal comum é $(3,4)$, de comprimento $5$. Em qualquer ponto da primeira, o primeiro membro da segunda, escrito com zero à direita, vale $10-25=-15$. A distância é $15/5=3$.

Iguale os coeficientes de $x$ e $y$ antes de comparar as constantes. As equações $x+y=1$ e $2x+2y=2$ descrevem a mesma reta.

## Duas bissetrizes para duas retas concorrentes

Fixe duas retas concorrentes. Um ponto de qualquer bissetriz fica à mesma distância das duas retas. Para demonstrar isso, trace do ponto as perpendiculares às retas. Os dois triângulos retângulos têm a mesma hipotenusa e ângulos iguais junto à interseção. Reciprocamente, distâncias iguais tornam congruentes esses triângulos e determinam ângulos iguais. O próprio ponto de interseção pertence às duas bissetrizes.

Se as retas têm equações $a_ix+b_iy+c_i=0$ para $i=1,2$, a igualdade das distâncias é

$$
\frac{|a_1x+b_1y+c_1|}{\sqrt{a_1^2+b_1^2}}
=
\frac{|a_2x+b_2y+c_2|}{\sqrt{a_2^2+b_2^2}}.
$$

Ao retirar os módulos, as expressões normalizadas podem ser iguais ou opostas. Cada sinal produz uma das duas retas bissetrizes. Elas são perpendiculares, pois as metades de dois ângulos suplementares somam $90^\circ$.

Por exemplo, para $2x-4=0$ e $3y+3=0$, as distâncias são $|x-2|$ e $|y+1|$. Igualando, obtemos $x-2=y+1$ ou $x-2=-y-1$. As bissetrizes são $y=x-3$ e $y=1-x$. Ambas passam por $(2,-1)$.

Igualar diretamente $|2x-4|$ e $|3y+3|$ produziria outra figura. Multiplicar a equação de uma reta por uma constante não nula não deve alterar a distância. O denominador é o que garante essa invariância.

### Onde cai a perpendicular?

Uma estação em $P=(5,5)$ deve ser ligada à estrada $3x+4y=10$ pelo cabo mais curto possível. Calcular a distância fornece o comprimento necessário. Para orientar a obra precisamos também das coordenadas do ponto de conexão.

A direção $(3,4)$ é perpendicular à estrada. Partindo da estação e caminhando ao longo dessa direção, em um sentido ou no outro, passamos pelos pontos $(5+3t,5+4t)$, com $t$ real. O encontro com a estrada exige

$3(5+3t)+4(5+4t)=10$.

Os termos constantes somam $35$ e os termos em $t$ dão $25t$. Portanto $25t=-25$ e $t=-1$. O pé da perpendicular é $H=(2,1)$. O sinal de $t$ mostra que tivemos de caminhar no sentido contrário ao escolhido como positivo. O comprimento do caminho é $\sqrt{3^2+4^2}=5$.

Se o cabo terminasse em qualquer outro ponto $Q$ da estrada, o triângulo $PHQ$ teria ângulo reto em $H$. Daí $PQ^2=25+HQ^2>25$. Essa desigualdade garante que encontramos o ponto mais próximo e que ele é único.

:::tente
Se a estrada passasse a ser $3x+4y=60$, o que mudaria no cálculo?
:::resposta
Teríamos $35+25t=60$, logo $t=1$. O ponto de conexão seria $(8,9)$. A distância seria a mesma, mas o caminho sairia da estação em sentido oposto.
:::
