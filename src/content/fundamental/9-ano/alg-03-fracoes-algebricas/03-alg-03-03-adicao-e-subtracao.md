---
id: alg-03-fracoes-algebricas-alg-03-03
topicId: alg-03-fracoes-algebricas
title: Adição e subtração
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Escolha de um denominador comum e distribuição do sinal de subtração.
status: ready
goals:
  - Construir um denominador comum por fatoração
  - Distribuir o sinal de subtração sobre todo o numerador
prerequisites:
tags:
  - alg-03-03
canonicalIds:
  - ALG.03.03
---
Para $B,D\ne0$, multiplicar por $D/D$ ou $B/B$ preserva o valor. Disso resulta $\frac AB-\frac CD=\frac{AD-BC}{BD}$. A soma segue da mesma conta com sinal positivo. Qualquer múltiplo comum não nulo dos denominadores serve.

## Aproveitando um fator repetido

Subtraia $\frac{x}{x^2-1}$ de $\frac1{x-1}$. Excluímos $1$ e $-1$. Como $x^2-1=(x-1)(x+1)$, só a primeira fração da diferença precisa mudar.

$$
\frac1{x-1}-\frac{x}{x^2-1}=\frac{(x+1)-x}{x^2-1}=\frac1{x^2-1}.
$$

O sinal antes da segunda fração atinge todo o seu numerador. Em $(x+3)-(x-1)$, por exemplo, o termo constante é $3+1$, não $3-1$.

## Do denominador numérico ao literal

Em $1/6+1/4$ podemos usar 24 como denominador. O valor 12 também serve e pede multiplicadores menores. De fato, $6=2\cdot3$ e $4=2^2$. Um múltiplo dos dois precisa de pelo menos duas cópias do fator 2 e uma do fator 3. Basta tomar $2^2\cdot3$.

A mesma economia funciona em

$$
\frac{2}{x(x+1)}+\frac{3}{x^2}.
$$

Admitimos $x\ne0$ e $x\ne-1$. Tomando $x^2(x+1)$, dispomos de todas as cópias exigidas por cada denominador. O primeiro precisa ser multiplicado por $x$ e o segundo por $x+1$. Repetindo esses fatores em cima, chegamos a

$$
\frac{2x+3(x+1)}{x^2(x+1)}
=\frac{5x+3}{x^2(x+1)}.
$$

Em $x=2$, a soma original é $2/6+3/4=13/12$. A fração obtida dá $(10+3)/(4\cdot3)=13/12$. O denominador escolhido permaneceu intacto depois da soma, pois já havíamos expresso as duas parcelas na mesma unidade.

## Cancelar depois da soma

Em $1/(x-1)+1/(1-x)$, os denominadores são opostos. Escreva $1-x=-(x-1)$. O segundo termo equivale a $-1/(x-1)$ e a soma vale zero sempre que $x\ne1$. A expressão constante $0$, sozinha, não registra que na entrada $1$ ambas as parcelas ficam sem valor. Por isso a restrição continua a acompanhar o resultado mesmo quando já não há frações.

A mesma conta funciona para quaisquer duas parcelas $P/Q$ e $P/(-Q)$, desde que $Q\ne0$.

:::tente
Ao calcular $\frac{2}{x(x+1)}-\frac{3}{x^2}$ com denominador $x^2(x+1)$, que numerador restaria?
:::resposta
Teríamos $2x-3(x+1)=2x-3x-3=-x-3$. O sinal afeta os dois termos do produto. Em $x=2$, a resposta seria $-5/12$.
:::

## Duas torneiras e um ralo

Uma torneira enche um reservatório vazio em seis horas. Outra leva quatro horas para o mesmo serviço. Se as duas mantêm vazões constantes e independentes, que quantidade cada uma acrescenta em uma hora? Adote como unidade o próprio volume do reservatório.

A primeira acrescenta $1/6$ de reservatório por hora. A segunda acrescenta $1/4$. Juntas, em uma hora, acrescentam

$$
\frac16+\frac14=\frac{2+3}{12}=\frac5{12}.
$$

Depois de $t$ horas, terão enchido $5t/12$. Igualar essa fração a um dá $t=12/5$ horas. A parte fracionária, $2/5$ de hora, corresponde a $24$ minutos. O tempo total é de duas horas e vinte e quatro minutos. Como as duas trabalham juntas, é razoável que o resultado seja menor do que quatro horas, o melhor tempo individual.

Agora abra um ralo que retiraria o volume do tanque em doze horas, também com vazão constante. A taxa líquida torna-se $5/12-1/12=1/3$ por hora. Se o tanque começa com um quarto da capacidade, faltam $3/4$. O tempo restante será $(3/4)/(1/3)=9/4$ horas, ou duas horas e quinze minutos.

A hipótese de vazão constante é parte do problema. Em um tanque real, um ralo pode escoar menos quando o nível cai. Se a taxa líquida fosse nula ou negativa, não haveria como encher o reservatório a partir de um nível inferior à capacidade sob esse modelo.

:::tente
Uma bomba enche em três horas, outra em seis e um ralo esvazia em duas. Se o reservatório começa pela metade, em quanto tempo estará cheio com os três funcionando juntos?
:::resposta
A taxa em reservatórios por hora é $1/3+1/6-1/2=2/6+1/6-3/6=0$. Assim o nível fica constante na metade. A equação $1/2+0\cdot t=1$ não tem solução. Inverter a taxa líquida aqui produziria uma divisão por zero.
:::

## Descobrir uma vazão desconhecida

Com as duas torneiras abertas e o ralo fechado, um tanque se enche em três horas. Uma delas, sozinha, levaria cinco. Chame de $x>0$ o tempo da outra. A diferença das **taxas** fornece sua contribuição.

$$
\frac1x=\frac13-\frac15=\frac2{15}.
$$

Logo $x=15/2$ horas, ou sete horas e meia. Podemos conferir pela quantidade de água. Em três horas, a primeira fornece $3/5$ de tanque. A segunda fornece $3\cdot2/15=2/5$, completando a unidade.

:::tente
Duas bombas enchem juntas em dez minutos. Alguém afirma que uma delas, sozinha, enche em oito. Esses dados podem descrever duas entradas independentes de água com vazão positiva?
:::resposta
A taxa que sobraria para a outra seria $1/10-1/8=-1/40$ de tanque por minuto. Isso corresponde a uma retirada de água. Com duas entradas positivas funcionando juntas, levaríamos menos que os oito minutos da primeira bomba.
:::
