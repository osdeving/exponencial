---
id: alg-03-fracoes-algebricas-alg-03-05
topicId: alg-03-fracoes-algebricas
title: Expressões complexas com frações algébricas
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Como reduzir frações de frações sem perder as condições de existência.
status: ready
goals:
  - Localizar a divisão principal
  - Eliminar frações internas preservando o domínio
prerequisites:
tags:
  - alg-03-05
canonicalIds:
  - ALG.03.05
---
A barra principal divide uma expressão pela outra. Em $\frac{1+1/x}{1-1/x}$, é preciso $x\ne0$ para formar as duas expressões. A de baixo, $1-1/x$, também precisa ser diferente de zero. Isso exclui $x=1$.

## Limpando as frações internas

Multiplique os dois termos da fração principal por $x$. No domínio indicado, isso equivale a multiplicar por $x/x=1$. O numerador vira $x+1$ e o denominador vira $x-1$. Portanto

$$
\frac{1+1/x}{1-1/x}=\frac{x+1}{x-1},\quad x\notin\{0,1\}.
$$

Para $x=3$, a conta inicial é $(4/3)/(2/3)=2$, igual a $4/2$.

Ao digitar, preserve os parênteses. As expressões $(8/4)/2=1$ e $8/(4/2)=4$ usam os mesmos números e divisões, mas representam contas diferentes.

## Duas maneiras de eliminar as barras menores

Considere

$$
F=\frac{\frac1x+\frac1y}{\frac1x-\frac1y}.
$$

As duas frações internas exigem $x\ne0$ e $y\ne0$. Além disso, a diferença inferior deve ser não nula. Como $1/x=1/y$ equivale a $y=x$ nessas condições, excluímos também os pares em que as entradas são iguais.

Podemos somar e subtrair em separado. Obtemos $(y+x)/(xy)$ no alto e $(y-x)/(xy)$ embaixo. Dividir a primeira fração pela segunda equivale a multiplicar pelo inverso da segunda. Os fatores $xy$ se cancelam e resulta $(y+x)/(y-x)$.

Outra maneira é multiplicar o numerador e o denominador da fração principal por $xy$ desde o início. A distributividade dá $xy(1/x+1/y)=y+x$ e $xy(1/x-1/y)=y-x$. Evitamos escrever as duas frações intermediárias.

Em $x=2$ e $y=3$, a conta inicial é $(5/6)/(1/6)=5$. A expressão reduzida dá $(3+2)/(3-2)=5$. Trocar a ordem da diferença inferior produziria o oposto da resposta.

## Isolar uma letra numa soma de inversos

Para números positivos $a,b,x$, suponha $1/x=1/a+1/b$. A soma à direita é $(a+b)/(ab)$. Os dois membros são positivos e podemos tomar seus recíprocos, obtendo $x=ab/(a+b)$. Se $a=b$, resulta $x=a/2$. A resposta é coerente, pois dobrar o recíproco de uma quantidade positiva corresponde a tomar a metade da quantidade.

:::tente
Se $x=3$ e $y=-3$, é possível calcular $F=(1/x+1/y)/(1/x-1/y)$? O que muda quando a barra principal é invertida?
:::resposta
O numerador é zero e o denominador é $2/3$. Assim $F=0$. A fração recíproca ficaria com denominador zero e não estaria definida.
:::
