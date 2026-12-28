---
id: quadratic-bhaskara
topicId: quadratic-equations
title: Fórmula de Bhaskara
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Dedução da fórmula resolutiva e conferência pela soma e pelo produto das raízes.
status: ready
goals:
  - Calcular delta
  - Aplicar Bhaskara
  - Interpretar número de raízes
prerequisites:
tags:
canonicalIds:
  - ALG.06.03
  - ALG.06.06
  - ALG.06.07
---
Tente resolver $x^2-6x=2$ sem uma fórmula. O quadrado de uma diferença $(x-k)^2$ é $x^2-2kx+k^2$. Para que o termo do meio seja $-6x$, precisamos de $k=3$. É daí que vem a ideia de acrescentar o quadrado da metade do coeficiente de $x$.

$$
x^2-6x+9=2+9\quad\Longleftrightarrow\quad(x-3)^2=11.
$$

Como $11$ não é quadrado perfeito, a resposta não sai inteira. Ainda assim, sabemos exatamente quanto vale $x-3$. Pode ser $\sqrt{11}$ ou $-\sqrt{11}$, dando $3+\sqrt{11}$ e $3-\sqrt{11}$. Somar e subtrair a mesma quantidade a partir de $3$ explica por que $3$ é a média das duas raízes.

## De onde vem o denominador

Se o termo inicial for $ax^2$, poderíamos dividir tudo por $a$ antes de repetir o raciocínio. Para evitar frações na conta, procuramos logo um quadrado cujo primeiro termo seja $(2ax)^2$. Precisamos transformar $ax^2$ em $4a^2x^2$. É essa a razão de escolher o multiplicador $4a$.

Se $a\ne0$, multiplique $ax^2+bx+c=0$ por $4a$. Passe $4ac$ ao outro membro e acrescente $b^2$ aos dois lados. Obtemos $4a^2x^2+4abx+b^2=b^2-4ac$, ou seja, $(2ax+b)^2=\Delta$.

Para $\Delta\ge0$, os números cujo quadrado vale $\Delta$ são $\pm\sqrt{\Delta}$. Subtraia $b$ e divida por $2a$ para obter

$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.
$$

Somando as duas expressões, os radicais se cancelam e sobra $-b/a$. Multiplicando-as, temos $(b^2-\Delta)/(4a^2)=c/a$. Contamos duas vezes uma raiz dupla.

## A largura de um retângulo

Um retângulo tem área $24$ e comprimento duas unidades maior que a largura $x$. De $x(x+2)=24$ vem $x^2+2x-24=0$. Com $\Delta=4+96=100$, obtemos $(-2\pm10)/2$, isto é, $4$ e $-6$. Sua soma é $-2$ e seu produto, $-24$.

A solução negativa resolve a equação. A condição geométrica $x>0$ deixa somente a largura $4$.

## Conferir um sinal sem repetir a conta

Em $2x^2-5x-3=0$, temos $b=-5$ e $c=-3$. O discriminante é $(-5)^2-4\cdot2\cdot(-3)=49$. As respostas são $(5+7)/4=3$ e $(5-7)/4=-1/2$. Se as duas saíssem positivas, o produto já denunciaria um erro, pois deve valer $c/a=-3/2$.

:::tente
Para essa equação, alguém obteve $-3$ e $1/2$. O produto confere. E a soma?
:::resposta
A soma encontrada é $-5/2$. Deveria ser $-b/a=5/2$. Os dois sinais trocados sugerem que se usou $b$ no numerador em vez de $-b$.
:::
