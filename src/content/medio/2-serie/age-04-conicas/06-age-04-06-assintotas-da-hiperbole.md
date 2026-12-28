---
id: age-04-conicas-age-04-06
topicId: age-04-conicas
title: Assíntotas da hipérbole
difficulty: Médio
estimatedMinutes: 15
order: 6
summary: Deduzir as assíntotas e justificar a aproximação da curva a uma reta.
status: ready
goals:
  - Deduzir as assíntotas e justificar a aproximação da curva a uma reta
prerequisites:
tags:
  - age-04-06
canonicalIds:
  - AGE.04.06
---
## Assíntotas da hipérbole

Na hipérbole $x^2/a^2-y^2/b^2=1$, com $a,b>0$, tome o ramo no primeiro quadrante. Temos $y=(b/a)\sqrt{x^2-a^2}$. Para comparar com a reta $y=(b/a)x$, calcule a distância vertical entre os gráficos.

Multiplicando a diferença pelo conjugado e dividindo pelo mesmo número, obtemos

$(b/a)(x-\sqrt{x^2-a^2})=ab/(x+\sqrt{x^2-a^2})$.

O denominador cresce sem limite. A diferença tende a zero, o que justifica chamar essa reta de **assíntota**. Pelas simetrias, as duas assíntotas são $y=\pm(b/a)x$.

### Hipérbole deslocada

Em $(x-2)^2/9-(y+1)^2/4=1$, use coordenadas relativas ao centro $(2,-1)$. Temos $a=3$ e $b=2$. As retas passam pelo centro e satisfazem $y+1=\pm(2/3)(x-2)$.

Zerar o segundo membro da forma reduzida dá as retas, mas os pontos dessas retas não satisfazem a equação original da hipérbole.

### Um retângulo para esboçar a hipérbole

Na hipérbole $x^2/9-y^2/4=1$, trace as verticais $x=\pm3$ e as horizontais $y=\pm2$. Elas delimitam um retângulo de largura $6$ e altura $4$. As diagonais prolongadas passam pela origem e têm inclinações $2/3$ e $-2/3$, justamente as das assíntotas.

Os pontos $(3,0)$ e $(-3,0)$ estão no meio dos lados verticais e pertencem à curva. Os cantos do retângulo, ao contrário, dão $1-1=0$ no primeiro membro. Use-os para traçar as retas auxiliares, deixando os ramos entre elas nas regiões da direita e da esquerda. De fato, para $\lvert x\rvert\ge3$ temos $\lvert y\rvert=(2/3)\sqrt{x^2-9}<(2/3)\lvert x\rvert$.

Podemos até prever a precisão do esboço. Para $x\ge3$, a separação vertical entre a parte superior do ramo direito e sua assíntota vale $6/(x+\sqrt{x^2-9})$. O denominador é pelo menos $x$, de modo que o erro não supera $6/x$. A partir de $x=60$ ele é inferior a um décimo de unidade, ainda que as curvas pareçam coincidir no papel.

O método também funciona para um eixo vertical. Em $y^2/9-x^2/4=1$, os lados do retângulo passam por $y=\pm3$ e $x=\pm2$. Suas diagonais têm inclinações $\pm3/2$. Desta vez, os vértices são $(0,3)$ e $(0,-3)$, nos lados horizontais do retângulo.

:::tente
Em $x=5$, quanto falta à ordenada positiva para atingir a reta superior?
:::resposta
A ordenada da curva é $(2/3)\sqrt{25-9}=8/3$ e a da reta é $10/3$. A separação vertical mede $2/3$.
:::
