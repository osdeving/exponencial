---
id: complex-equations
topicId: complex-numbers
title: Equações e Aplicações com Complexos
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Potências, raízes complexas e redução de uma equação trinomial.
status: ready
goals:
  - Resolver exemplos simples
  - Interpretar raízes complexas
  - Conectar com polinômios
prerequisites:
tags:
canonicalIds:
  - NUM.12.06
  - NUM.12.07
  - NUM.12.08
  - NUM.12.09
  - NUM.12.10
---
Um complexo não nulo $z=a+bi$ determina a distância $r=|z|$ e um ângulo $\theta$ com o eixo real positivo. As coordenadas dão $z=r(\cos\theta+i\sin\theta)$. O argumento $\theta$ admite acréscimos de voltas inteiras. Escrevamos $C(\theta)=\cos\theta+i\sin\theta$.

Distribuindo e usando $i^2=-1$, as fórmulas da adição de arcos dão $C(u)C(v)=C(u+v)$. Repetir o produto prova a fórmula de Moivre, $(rC(\theta))^n=r^nC(n\theta)$ para $n$ inteiro positivo.

Para resolver $w^n=rC(\theta)$ com $r>0$, precisamos que o módulo de $w$ elevado a $n$ seja $r$ e que seu argumento, multiplicado por $n$, coincida com $\theta$ a menos de voltas inteiras. Daí

$$
w_k=\sqrt[n]r\,C\left(\frac{\theta+2k\pi}{n}\right),\qquad 0\le k<n,
$$

com $k$ inteiro. Os ângulos diferem por frações de volta e os demais inteiros apenas repetem essas raízes.

## As raízes cúbicas da unidade

Em $w^3=1$, tome $r=1$ e $\theta=0$. Os ângulos $0,2\pi/3,4\pi/3$ dão $1$, $-1/2+i\sqrt3/2$ e $-1/2-i\sqrt3/2$.

Uma equação trinomial como $w^4+3w^2+2=0$ se reduz por $t=w^2$ a $(t+1)(t+2)=0$. Voltando às duas equações binomiais $w^2=-1$ e $w^2=-2$, obtemos $\pm i$ e $\pm i\sqrt2$.

Para $z=0$, o ângulo não está definido. A equação $w^n=0$ tem apenas a solução zero, pois $|w|^n=0$ obriga $|w|=0$.

## Escolher o quadrante do argumento

Para $z=-1+i$, o módulo é $\sqrt2$. Dividir cada coordenada por esse módulo fornece $\cos\theta=-1/\sqrt2$ e $\sin\theta=1/\sqrt2$. Estamos no segundo quadrante. Podemos escolher $\theta=3\pi/4$. O ângulo $-\pi/4$ tem a mesma tangente, mas colocaria o ponto no quarto quadrante.

Pela fórmula de Moivre, $z^4=(\sqrt2)^4 C(3\pi)=-4$. Na forma algébrica, $(-1+i)^2=-2i$ e $(-2i)^2=-4$, como esperávamos.

## Uma quadrática sem raízes reais

Complete o quadrado em $x^2-4x+13=0$. Como $x^2-4x+4=(x-2)^2$, resta $(x-2)^2=-9$. As soluções são $2+3i$ e $2-3i$. Podemos conferir o produto sem qualquer aproximação, pois $(2+3i)(2-3i)=4+9=13$.

O aparecimento do par de conjugados vale para qualquer polinômio de coeficientes reais. Conjugar uma soma ou produto equivale a conjugar seus termos ou fatores, e os coeficientes reais permanecem inalterados. Logo, se $P(z)=0$, então $P(\bar z)=\overline{P(z)}=0$. Se o polinômio tiver coeficientes não reais, esse argumento já não se aplica.

## Dividir na forma polar

De $C(\varphi)C(-\varphi)=C(0)=1$ segue que o inverso de $sC(\varphi)$, para $s>0$, é $C(-\varphi)/s$. Dividimos os módulos e subtraímos os argumentos. Por exemplo, $6C(5\pi/6)$ dividido por $2C(\pi/3)$ resulta em $3C(\pi/2)=3i$. Multiplicando esse resultado pelo divisor recuperamos o módulo $6$ e o argumento $\pi/2+\pi/3=5\pi/6$.

:::tente
Quais são as raízes quadradas de $i$? Escreva-as na forma algébrica.
:::resposta
Temos $i=C(\pi/2)$. As duas metades dos argumentos $\pi/2$ e $5\pi/2$ são $\pi/4$ e $5\pi/4$. As raízes são $(1+i)/\sqrt2$ e seu oposto. O quadrado da primeira é $(1+2i-1)/2=i$.
:::
