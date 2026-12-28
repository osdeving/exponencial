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

## Quando o discriminante é negativo

Em $x^2-6x+13=0$, temos $\Delta=36-52=-16$. Completando o quadrado, a equação pede $(x-3)^2=-4$. Não existe tal quadrado entre os reais. Para dar sentido a esse pedido podemos trabalhar com números da forma $u+vi$, onde $u,v$ são reais e a nova unidade satisfaz $i^2=-1$.

Com a distributividade, $(2i)^2=4i^2=-4$ e $(-2i)^2=-4$. Portanto encontramos $x=3+2i$ ou $x=3-2i$. Para conferir, a soma das raízes é seis e o produto $(3+2i)(3-2i)=9-(2i)^2=13$. Esses números com partes imaginárias opostas e a mesma parte real formam um par de conjugados. A [construção dos complexos por pares de reais](?leitura=complex-unit) justifica as operações usadas aqui.

Em geral, partindo de $(2ax+b)^2=\Delta$ com coeficientes reais, $a\ne0$ e $\Delta<0$, tome $s=\sqrt{-\Delta}>0$. O número $is$ tem quadrado $-s^2=\Delta$. A diferença de quadrados dá

$$
(2ax+b-is)(2ax+b+is)=0.
$$

Em $\mathbb C$ um produto só pode ser zero quando algum fator é zero. De fato, se o primeiro for diferente de zero, podemos multiplicar por seu [inverso](?leitura=complex-operations). Obtemos assim exatamente as duas raízes

$$
x=\frac{-b\pm i\sqrt{-\Delta}}{2a}.
$$

O gráfico da função quadrática de variável real continua sem tocar o eixo horizontal. As novas soluções pertencem a um conjunto mais amplo que o das abscissas desse desenho.

:::tente
Resolva $2x^2+4x+5=0$ nos reais e nos complexos. Confirme o produto das duas raízes.
:::resposta
O discriminante é $16-40=-24$. Não há solução real. Nos complexos, $x=(-4\pm i\sqrt{24})/4=-1\pm i\sqrt6/2$. O produto dos conjugados é $1+6/4=5/2$, igual a $c/a$.
:::
