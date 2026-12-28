---
id: quadratic-function-vertex
topicId: function-quadratic
title: Vértice, Máximos e Mínimos
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Otimização por quadrados e limites impostos pelo domínio.
status: ready
goals:
  - Calcular vértice
  - Interpretar máximos e mínimos
  - Resolver problemas de otimização simples
prerequisites:
tags:
canonicalIds:
  - FUN.03.04
  - FUN.03.05
  - FUN.03.06
  - FUN.03.09
---
Para $a\ne0$, completar o quadrado em $ax^2+bx+c$ dá $a(x-h)^2+k$, com $h=-b/(2a)$ e $k=c-b^2/(4a)$. O vértice é $(h,k)$.

Como $(x-h)^2\ge0$, o valor $k$ é o mínimo se $a>0$ e o máximo se $a<0$, desde que $h$ seja admitido. A simetria em torno de $x=h$ explica por que entradas igualmente distantes do vértice dão a mesma saída.

## Maior área com perímetro fixo

Um retângulo de perímetro $20$ tem lados $x$ e $10-x$, onde $0<x<10$. A área é $10x-x^2$. Completando o quadrado, obtemos $25-(x-5)^2$. O maior valor possível é $25$, atingido pelo quadrado de lado $5$.

Se a largura $x$ puder medir no máximo $3$, o vértice fica fora do domínio. Para tornar $(x-5)^2$ o menor possível, escolha a largura permitida mais próxima de $5$. A nova área máxima é $3\cdot7=21$.

## O que acontece se só pudermos escolher inteiros?

Divida $17$ objetos em dois grupos não vazios. Cada objeto do primeiro deve formar um par com cada objeto do segundo. Qual divisão produz mais pares?

Com $x$ objetos de um lado, restam $17-x$ do outro. Cada uma das $x$ escolhas iniciais admite $17-x$ parceiros. O total é

$$
P(x)=17x-x^2=\frac{289}{4}-\left(x-\frac{17}{2}\right)^2.
$$

Para obter essa forma, usamos $(x-17/2)^2=x^2-17x+289/4$. O vértice fica em $x=8{,}5$, uma entrada impossível. Os inteiros mais próximos são $8$ e $9$, ambos a meia unidade dele. A perda em relação ao máximo teórico é $(1/2)^2=1/4$. Restam $288/4=72$ pares, como confirma o produto $8\cdot9$.

No extremo oposto, o menor número de pares ocorre nas entradas mais distantes de $8{,}5$. Como os grupos precisam ser não vazios, são $1$ e $16$, e o mínimo é $16$. A mesma fórmula decide as duas perguntas quando levamos em conta quais valores de $x$ estão disponíveis.

:::tente
No retângulo de perímetro $20$, existe área mínima positiva se permitirmos quaisquer comprimentos reais positivos?
:::resposta
Não. Dado um retângulo, tome seu lado menor $u\le5$ e troque-o por $u/2$, ajustando o outro lado para manter o perímetro. A nova largura fica mais longe de $5$, logo a área diminui e continua positiva. O valor zero exigiria um lado nulo.
:::

## Uma parábola ajustada a medições

Em cinco instantes igualmente espaçados, uma experiência registrou as alturas abaixo. A origem do tempo foi escolhida no instante central, por isso dois instantes têm sinal negativo.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $y$ | $3$ | $11$ | $12$ | $11$ | $13$ |

Os três pontos centrais sugerem $y=12-x^2$, que prevê oito nos dois extremos. Os dois desvios ali são $-5$ e $5$. O modelo ajusta perfeitamente três alturas ao preço de uma soma de quadrados dos erros igual a $50$. Vamos procurar um compromisso que use os cinco pontos, como na [reta de mínimos quadrados](?leitura=affine-problems).

Para qualquer candidato $p(x)=ax^2+bx+c$, escreva $r_i=y_i-p(x_i)$. Queremos minimizar $\sum r_i^2$. Uma mudança dos coeficientes altera as previsões por uma expressão $h(x)=ux^2+vx+w$. A nova soma dos quadrados vale

$$
\sum (r_i-h(x_i))^2
=\sum r_i^2-2\sum r_ih(x_i)+\sum h(x_i)^2.
$$

A parcela mista é nula para qualquer escolha de $u,v,w$ exatamente quando

$$
\sum r_i=0,\qquad \sum x_i r_i=0,\qquad \sum x_i^2r_i=0.
$$

Satisfeitas essas três condições, qualquer outro ajuste só pode acrescentar uma soma de quadrados. Há também uma razão para exigir cada condição. Se $L=\sum r_i g(x_i)\ne0$ para alguma das funções $g=1,x,x^2$, altere a previsão por $h=tg$. O erro total varia de $-2tL+t^2\sum g(x_i)^2$. Tomar $t=L/\sum g(x_i)^2$ torna essa variação negativa. Logo uma condição que falhe permite melhorar o ajuste.

:::tente
O modelo $12-x^2$ do início da discussão tem resíduos $-5,0,0,0,5$. Qual condição de mínimos quadrados falha? Quanto o erro total diminui ao corrigir o coeficiente linear?
:::resposta
A soma dos resíduos é zero e a soma ponderada por $x^2$ também. Mas $\sum x_i r_i=(-2)(-5)+2\cdot5=20$. Como $\sum x_i^2=10$, a correção $h(x)=2x$ dá uma variação de $-2\cdot2\cdot20+2^2\cdot10=-40$. O erro total cai de cinquenta para dez.
:::

## Resolver as três equações do ajuste

Os pares simétricos de entradas fazem $\sum x_i=\sum x_i^3=0$. As outras somas são $\sum x_i^2=10$ e $\sum x_i^4=34$. Pelos valores da tabela, $\sum y_i=50$, $\sum x_i y_i=20$ e $\sum x_i^2y_i=86$. A última conta, por exemplo, é $4\cdot3+11+0+11+4\cdot13=86$.

Substitua $r_i=y_i-ax_i^2-bx_i-c$ nas três condições, expanda as somas e leve os termos que contêm as incógnitas ao segundo membro. As equações resultantes são

$$
\begin{aligned}
10a+5c&=50,\\
10b&=20,\\
34a+10c&=86.
\end{aligned}
$$

A segunda dá $b=2$. Subtrair duas vezes a primeira da terceira dá $14a=-14$, logo $a=-1$. A primeira determina $c=12$. Completando o quadrado, o modelo fica $p(x)=-x^2+2x+12=13-(x-1)^2$.

Os resíduos são $-1,2,0,-2,1$, cuja soma de quadrados é dez. O máximo previsto é treze em $x=1$, embora o maior valor **medido** tenha ocorrido em $x=2$. O vértice é uma propriedade da curva ajustada.

Com pelo menos três entradas distintas, o ajuste de grau no máximo dois é único. Para empatar com ele, outra escolha exigiria $\sum h(x_i)^2=0$, ou seja, $h$ teria no mínimo três raízes distintas. Um polinômio não nulo de grau no máximo dois não pode tê-las. Pelo mesmo argumento, o sistema das três condições sempre tem solução única nesse caso. Na versão homogênea, multiplicar cada equação pelo coeficiente correspondente e somar dá $\sum h(x_i)^2=0$. Assim o único vetor homogêneo é zero e o [escalonamento](?leitura=matrices-systems-solving) tem três pivôs. Se a solução der $a=0$, a melhor previsão dentre esses polinômios é afim.

:::tente
Na tabela, some uma unidade a todas as alturas. Sem repetir o ajuste, determine a nova parábola e explique o que muda nos resíduos e no vértice.
:::resposta
Somar uma unidade às previsões e às observações conserva cada resíduo. Qualquer curva melhor para os novos dados, deslocada uma unidade para baixo, melhoraria o ajuste anterior, o que é impossível. Assim a resposta é $14-(x-1)^2$. Os resíduos permanecem os mesmos e o vértice passa de $(1,13)$ a $(1,14)$.
:::
