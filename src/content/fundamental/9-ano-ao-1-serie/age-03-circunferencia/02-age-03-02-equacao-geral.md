---
id: age-03-circunferencia-age-03-02
topicId: age-03-circunferencia
title: Equação geral
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Passar da forma reduzida à forma geral sem perder o termo constante.
status: ready
goals:
  - Passar da forma reduzida à forma geral sem perder o termo constante
prerequisites:
tags:
  - age-03-02
canonicalIds:
  - AGE.03.02
---
## Equação geral

Expanda $(x-a)^2+(y-b)^2=r^2$. O primeiro quadrado produz $x^2-2ax+a^2$ e o segundo, $y^2-2by+b^2$. Reunindo tudo no primeiro membro, fica

$x^2+y^2-2ax-2by+(a^2+b^2-r^2)=0$.

Na forma geral $x^2+y^2+Dx+Ey+F=0$, o centro tem coordenadas $-D/2$ e $-E/2$. O termo $F$ mistura o raio com a posição do centro.

### Uma borda pela origem

Para $(x-3)^2+(y+4)^2=25$, os termos constantes somam $9+16-25=0$. A equação é $x^2+y^2-6x+8y=0$. O desaparecimento da constante indica que $(0,0)$ está na curva.

Se o coeficiente comum dos quadrados é $2$, divida a equação inteira por $2$ antes de ler $D$ e $E$.

### Como obter a equação a partir de três pontos

Uma placa circular passa pelas marcas $A=(0,0)$, $B=(6,0)$ e $C=(0,4)$. O centro ficou escondido. Na equação geral faltam três números, $D$, $E$ e $F$. Cada marca fornece uma condição sobre eles.

Substituindo as coordenadas de $A$, todos os termos que contêm $x$ ou $y$ se anulam. Sobra $F=0$. Para $B$, a condição fica $36+6D=0$, donde $D=-6$. Para $C$, obtemos $16+4E=0$, logo $E=-4$.

A borda satisfaz $x^2+y^2-6x-4y=0$. O centro é $(3,2)$. Como a origem pertence à borda, podemos calcular o raio medindo a distância do centro à origem. Encontramos $\sqrt{3^2+2^2}=\sqrt{13}$. De fato, os três pontos diferem do centro em $3$ unidades na horizontal e $2$ na vertical, em valor absoluto.

A escolha das marcas facilitou as contas. Para três pontos quaisquer, escreveríamos três equações do primeiro grau nas incógnitas $D,E,F$. Há uma condição geométrica para a construção. Os pontos devem ser distintos e não colineares. Na mesma reta, três marcas distintas exigiriam que a circunferência cruzasse a reta em três pontos.

Podemos ver a contradição algebricamente. Ao longo de uma reta não vertical $y=mx+n$, a substituição produz uma equação em $x$ de segundo grau, pois o coeficiente de $x^2$ é $1+m^2>0$. Em uma reta vertical, fixar $x$ deixa uma equação de segundo grau em $y$. Em ambos os casos existem no máximo duas soluções.

:::tente
Onde a tentativa falha para $(0,0)$, $(6,0)$ e $(4,0)$?
:::resposta
As primeiras condições dão $F=0$ e $D=-6$. A última exige $16+4D=0$, isto é, $D=-4$. As exigências são incompatíveis.
:::
