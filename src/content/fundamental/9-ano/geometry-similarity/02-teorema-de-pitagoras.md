---
id: pythagoras-theorem
topicId: geometry-similarity
title: Teorema de Pitágoras
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Demonstrar a relação entre os quadrados dos catetos e o da hipotenusa.
status: ready
goals:
  - Demonstrar a relação entre os quadrados dos catetos e o da hipotenusa
prerequisites:
tags:
canonicalIds:
  - GEO.04.14
  - GEO.04.17
---
## Teorema de Pitágoras

Recorte quatro cópias de um triângulo retângulo de catetos $a,b$ e hipotenusa $c$. Disponha uma em cada canto de um quadrado de lado $a+b$, com o cateto $a$ seguido de $b$ ao percorrer cada lado externo.

Sobra no centro uma figura de quatro lados iguais a $c$. Em cada vértice, os dois ângulos agudos dos recortes somam $90^\circ$, logo sobra um ângulo reto. A figura central é um quadrado.

Subtraia as quatro áreas triangulares da área externa. Resulta $c^2=(a+b)^2-4ab/2=a^2+b^2$. O cancelamento do termo $2ab$ é a razão de somarmos os quadrados.

### Qual lado está faltando?

Uma escada de $10$ m vai do chão à parede, com o pé a $6$ m dela. A parede faz ângulo reto com o chão. A escada é a hipotenusa. Portanto $h^2=10^2-6^2=64$ e $h=8$ m.

Se os lados conhecidos são os dois catetos, somamos seus quadrados. Se um deles é a hipotenusa, subtraímos para isolar o cateto ausente.

## Quando só se conhecem os três lados

Um triângulo de lados $5,5,6$ admite uma altura sobre a base de comprimento $6$ que divide essa base ao meio. Por Pitágoras, a altura mede $\sqrt{5^2-3^2}=4$. A área é $6\cdot4/2=12$.

A **fórmula de Heron** permite fazer a conta para um triângulo qualquer de lados $a,b,c$ e semiperímetro $s=(a+b+c)/2$.

$$
A=\sqrt{s(s-a)(s-b)(s-c)}.
$$

Para obter a fórmula, coloque a base de comprimento $a$ no eixo horizontal, entre as posições $0$ e $a$. O terceiro vértice tem coordenadas $(x,h)$ com $h>0$. Suas distâncias aos extremos esquerdo e direito medem $c$ e $b$. Por Pitágoras,

$$
c^2=x^2+h^2,\qquad b^2=(a-x)^2+h^2.
$$

Subtraindo, obtemos $2ax=a^2+c^2-b^2$. Como $A=ah/2$, substitua $h^2=c^2-x^2$ e use a diferença de quadrados duas vezes.

$$
\begin{aligned}
16A^2&=4a^2c^2-(a^2+c^2-b^2)^2\\
&=[(a+c)^2-b^2][b^2-(a-c)^2]\\
&=(a+c+b)(a+c-b)\\
&\quad\cdot(b+a-c)(b-a+c).
\end{aligned}
$$

Cada fator é o dobro de um dentre $s,s-a,s-b,s-c$. Divida por $16$ e extraia a raiz positiva. Para $5,5,6$, temos $s=8$ e a área vale $\sqrt{8\cdot3\cdot3\cdot2}=12$.

Antes de usar a fórmula, confira se o lado maior mede menos que a soma dos outros dois. Na igualdade, os três pontos ficam alinhados e a área é zero.
