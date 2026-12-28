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

## Tempo de trabalho e taxa de produção

Uma impressora executa certo lote em $x$ horas e outra, mais lenta, executa o mesmo lote em $x+3$ horas. Juntas terminam em duas horas. As páginas podem ser repartidas e o ritmo de cada máquina é constante. Para uma mesma quantidade de páginas, a máquina que leva mais tempo tem menor taxa. Por isso somamos os recíprocos dos tempos.

$$
\frac1x+\frac1{x+3}=\frac12,\qquad x>0.
$$

Multiplique todos os termos por $2x(x+3)$. Esse fator é positivo no domínio, de modo que a volta é possível. A primeira fração produz $2(x+3)$ e a segunda produz $2x$. O outro membro se reduz a $x(x+3)$.

$$
\begin{aligned}
2(x+3)+2x&=x(x+3),\\
4x+6&=x^2+3x,\\
0&=x^2-x-6=(x-3)(x+2).
\end{aligned}
$$

O produto é zero quando um fator é zero. O valor $-2$ resolve a igualdade algébrica original, mas tempo negativo é incompatível com o problema. Obtemos $x=3$ horas para a máquina rápida e seis para a lenta. Em duas horas elas fazem $2/3$ e $2/6$ do lote, que somam um.

Para verificar a conta em unidades concretas, suponha que o lote tenha $600$ páginas. As taxas são $200$ e $100$ páginas por hora. Juntas produzem $300$ páginas por hora. A quantidade de páginas desapareceu da equação porque em cada termo usávamos o mesmo lote como unidade.

:::tente
Se uma máquina trabalha duas vezes mais depressa que a outra e juntas terminam um lote em quatro horas, quais são os tempos individuais?
:::resposta
Se a taxa da lenta é $v$ lote por hora, a da rápida é $2v$. Temos $3v=1/4$ e $v=1/12$. A lenta leva doze horas e a rápida, seis. A verificação é $4/12+4/6=1$.
:::

## Quando uma máquina só entra depois

Suponha que a impressora rápida do primeiro exemplo trabalhe uma hora sozinha. Ela completa $1/3$ do lote, sobrando $2/3$. A partir daí, as duas juntas completam meio lote por hora. O tempo adicional é

$$
\frac{2/3}{1/3+1/6}=\frac{2/3}{1/2}=\frac43\ \text{hora}.
$$

Somando a primeira hora, o serviço dura $7/3$ horas, isto é, duas horas e vinte minutos. A barra principal agora divide a quantidade restante pela taxa conjunta. No denominador só entram as máquinas que trabalham no mesmo intervalo.

:::tente
Se a impressora lenta começar sozinha por duas horas e só então entrar a rápida, quanto tempo dura o trabalho desde o início?
:::resposta
A lenta produz $2/6=1/3$. Sobra o mesmo $2/3$ do exemplo. O trecho conjunto leva $4/3$ horas, mas o trecho inicial durou duas. O tempo total é $2+4/3=10/3$ horas, ou três horas e vinte minutos.
:::
