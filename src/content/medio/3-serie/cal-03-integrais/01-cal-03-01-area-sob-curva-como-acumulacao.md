---
id: cal-03-integrais-cal-03-01
topicId: cal-03-integrais
title: Área sob curva como acumulação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Aproximar uma acumulação por faixas e controlar o erro.
status: ready
goals:
  - Aproximar uma acumulação por faixas e controlar o erro
prerequisites:
tags:
  - cal-03-01
canonicalIds:
  - CAL.03.01
---
## Quanto entrou no reservatório?

Uma bomba começa desligada e aumenta a vazão de modo que, após $t$ minutos, fornece $t$ litros por minuto. Não podemos multiplicar os dois minutos iniciais pela vazão final de 2 L/min. Isso daria 4 L, quantidade que exigiria a vazão máxima desde o início.

Do minuto zero ao primeiro, a vazão ficou entre 0 e 1 L/min. Nesse período entrou entre 0 e 1 litro. No segundo minuto, entrou entre 1 e 2 litros. Portanto, o volume total está entre 1 e 3 litros. Podemos estreitar a margem medindo a vazão a cada meio minuto.

| Duração de cada faixa (min) | Estimativa por baixo (L) | Estimativa por cima (L) |
| --- | --- | --- |
| 1 | 1 | 3 |
| $1/2$ | $1{,}5$ | $2{,}5$ |
| $1/4$ | $1{,}75$ | $2{,}25$ |

## A soma das áreas

Se uma taxa é constante, multiplicá-la pelo tempo dá o total. Quando varia, dividimos o tempo em intervalos pequenos e somamos produtos de taxa por duração. Para uma função contínua, essas somas se aproximam de uma integral definida quando o maior comprimento dos intervalos tende a zero.

Para uma função não negativa, a interpretação geométrica é a área entre o gráfico e o eixo horizontal.

## Exemplo resolvido

Para $f(x)=x$ em $[0,2]$, duas faixas de largura 1 dão soma inferior $0+1=1$ e superior $1+2=3$. Com $n$ faixas iguais, cada diferença de altura é $2/n$. A diferença entre as somas é $n(2/n)^2=4/n$ e tende a zero. A região é um triângulo de base 2 e altura 2, de área 2.

Somar só as alturas ignora a largura. Ao dobrar o número de faixas, a largura de cada uma cai pela metade.

## Uma região de borda curva

Agora a vazão é $f(t)=t^2$ no mesmo intervalo. Em $n$ faixas iguais, a largura é $2/n$ e o instante final da faixa de número $k$ é $2k/n$. Como a vazão cresce, escolhê-la no extremo direito fornece uma estimativa por cima,

$$
S_n=\sum_{k=1}^n\frac2n\left(\frac{2k}{n}\right)^2
=\frac{8}{n^3}\sum_{k=1}^n k^2.
$$

Para calcular a soma use $P(k)=k(k+1)(2k+1)/6$. Expandindo, obtemos $P(k)-P(k-1)=k^2$. Ao somar essas diferenças sobram apenas $P(n)-P(0)=P(n)$. Assim,

$$
S_n=\frac43\left(1+\frac1n\right)\left(2+\frac1n\right).
$$

Na estimativa por baixo aparecem as mesmas alturas interiores. Trocamos apenas a altura final, 4, pela inicial, zero. A diferença entre as estimativas é $4\cdot2/n=8/n$. Ambas convergem para $8/3$. Como o volume fica entre elas, entraram exatamente $8/3$ litros. Escrevemos esse resultado como $\int_0^2 t^2\,dt=8/3$. Os números 0 e 2 delimitam o período de acumulação.

:::tente
Para a vazão $t^2$ de 0 a 2 minutos, quantas faixas iguais garantem que as estimativas superior e inferior difiram por menos de $0{,}1$ litro?
:::resposta
A diferença é $8/n$. Queremos $8/n<0{,}1$, ou $n>80$. O mínimo é 81 faixas, pois com 80 a diferença seria exatamente um décimo de litro.
:::

## Quando os retângulos não têm a mesma largura

Uma bomba foi observada nos instantes 0, 1 e 3 minutos. Se entrega $f(t)=t$ litros por minuto, a primeira faixa dura um minuto e a segunda dura dois. As estimativas pelas extremidades esquerdas e direitas são, respectivamente,

$$
0\cdot1+1\cdot2=2,\qquad 1\cdot1+3\cdot2=7.
$$

A divisão em faixas chama-se **partição**. Em geral, uma partição $P$ de $[a,b]$, com $a<b$, escolhe pontos $a=x_0<x_1<\cdots<x_n=b$. A largura da faixa $j$ é $\Delta x_j=x_j-x_{j-1}$. A **malha** é a maior dessas larguras. Pode haver mil faixas e ainda assim uma delas ocupar quase todo o intervalo. Por isso é a malha que deve tender a zero.

Para uma função limitada, chame de $m_j$ o ínfimo e de $M_j$ o supremo dos valores de $f$ na faixa fechada $[x_{j-1},x_j]$. O ínfimo é a maior cota inferior. Se $f$ for contínua, o teorema dos valores extremos garante que esses dois valores são atingidos. Definimos as somas inferior e superior de Darboux por

$$
L(P)=\sum_{j=1}^n m_j\Delta x_j,\qquad
U(P)=\sum_{j=1}^n M_j\Delta x_j.
$$

Escolher qualquer $t_j$ dentro de cada faixa produz a soma de Riemann $\sum_j f(t_j)\Delta x_j$. Ela fica entre $L(P)$ e $U(P)$ mesmo se algumas alturas forem negativas. A ordenação depende apenas das larguras positivas.

:::tente
Para $f(x)=(x-1)^2$ no intervalo $[0,3]$, use uma faixa de 0 a 2 e outra de 2 a 3. Calcule as somas inferior e superior. Por que olhar apenas as extremidades falha?
:::resposta
Na primeira faixa, os valores nas extremidades são 1, mas em $x=1$ a função vale zero. Mínimo e máximo são 0 e 1. Na segunda faixa a função cresce de 1 a 4. Assim $L=0\cdot2+1\cdot1=1$ e $U=1\cdot2+4\cdot1=6$. Tomar a extremidade esquerda como mínimo nos dois trechos esqueceria o vértice interior.
:::

## Por que toda função contínua em um intervalo fechado é integrável

Ao acrescentar um ponto a uma partição, uma faixa se divide em duas. O mínimo em cada parte não pode ser menor que o mínimo antigo e os comprimentos novos somam o antigo. A soma inferior, portanto, só pode crescer ou ficar igual. Pelo mesmo raciocínio, a soma superior só pode diminuir ou ficar igual. Para funções apenas limitadas, o mesmo argumento vale com ínfimos e supremos.

Duas partições $P,Q$ admitem uma terceira $R$ formada pela reunião dos pontos de ambas. Então

$$
L(P)\le L(R)\le U(R)\le U(Q).
$$

Assim, qualquer soma inferior é menor ou igual a qualquer soma superior. Pela completude, existem o supremo $I_-$ das somas inferiores e o ínfimo $I_+$ das superiores. Vale $I_-\le I_+$. Se pudermos tornar $U(P)-L(P)$ menor que qualquer número positivo, esses dois números têm de coincidir. Chamamos seu valor comum de **integral de Riemann** de $f$ em $[a,b]$.

### Uma margem que serve no intervalo inteiro

Continuidade num ponto fornece uma margem de entrada que pode depender desse ponto. Para controlar todas as faixas de uma vez, precisamos da **continuidade uniforme**. Dado $\eta>0$, queremos um único $\delta>0$ que assegure $|f(u)-f(v)|<\eta$ sempre que $u,v\in[a,b]$ e $|u-v|<\delta$.

Suponha que isso falhe. Existirá $\eta>0$ tal que, para cada inteiro positivo $n$, possamos escolher pontos $u_n,v_n$ com $|u_n-v_n|<1/n$ e $|f(u_n)-f(v_n)|\ge\eta$.

Divida $[a,b]$ ao meio e conserve uma metade que contenha $u_n$ para infinitos índices. Pelo menos uma serve, pois a união de duas listas finitas seria finita. Repita dentro dela. Os intervalos encaixados têm um ponto comum $c$, como na prova dos valores extremos. Da etapa $k$ escolha um termo $u_{n_k}$ pertencente à metade conservada, com índice maior que o anterior. Há sempre índices disponíveis.

As distâncias $|u_{n_k}-c|$ não ultrapassam as larguras dos intervalos, que tendem a zero. As distâncias $|v_{n_k}-c|$ são no máximo $1/n_k+|u_{n_k}-c|$ e também tendem a zero. Pela continuidade em $c$, as duas saídas acabam a menos de $\eta/2$ de $f(c)$. A distância entre elas fica menor que $\eta$, uma contradição.

### A estimativa da área que faltava

Dado $\varepsilon>0$, tome $\eta=\varepsilon/(b-a)$ e escolha a margem uniforme correspondente. Se a malha de $P$ for menor que essa margem, os pontos de máximo e de mínimo de cada faixa estarão suficientemente próximos. Logo $M_j-m_j<\eta$ em todas as faixas. Segue que

$$
U(P)-L(P)<\eta\sum_{j=1}^n\Delta x_j
=\eta(b-a)=\varepsilon.
$$

Isso demonstra a existência da integral. Tanto a integral quanto qualquer soma de Riemann dessa partição estão entre as duas somas. A distância entre elas é menor que $\varepsilon$, independentemente de quais alturas foram escolhidas.

:::tente
Para $f(x)=x^2$ em $[0,2]$, encontre diretamente uma malha que garanta erro menor que $0{,}01$ em qualquer soma de Riemann. Use a fatoração da diferença de quadrados.
:::resposta
Como $u,v\in[0,2]$, temos $|u^2-v^2|\le4|u-v|$. Precisamos de oscilação menor que $0{,}01/2=0{,}005$ em cada faixa. Basta malha estritamente menor que $0{,}005/4=0{,}00125$. A diferença das somas ficará abaixo de $0{,}005\cdot2=0{,}01$.
:::

### O alcance da hipótese

Uma função com um salto ainda pode ser integrável. Em $[0,1]$, tome valor 0 para $x<1/2$ e 1 para $x\ge1/2$. Ponha pontos de divisão em $1/2-h$ e $1/2$, com $0<h<1/2$. Só a pequena faixa que termina no salto tem oscilação 1. A diferença das somas vale $h$.

Já a função que vale 1 nos racionais e 0 nos irracionais não é integrável no sentido de Riemann em $[0,1]$. Todo intervalo de largura positiva contém ambos. De fato, podemos escolher um inteiro $n$ com $1/n$ menor que a largura e tomar um múltiplo inteiro de $1/n$ estritamente entre as pontas. A esse racional podemos somar $\sqrt2/m$ com $m$ suficientemente grande para permanecer no intervalo e obter um irracional. Assim, toda soma inferior vale zero e toda soma superior vale 1.

:::tente
Na função com salto em $1/2$, qual é a integral? Mudar apenas o valor em $1/2$ para zero altera a resposta?
:::resposta
Na partição indicada, a soma inferior é $1/2$ e a superior é $1/2+h$. Como $h$ pode ser arbitrariamente pequeno, a integral é $1/2$. Mudando o valor no ponto, coloque a faixa curta à direita do salto. A soma superior vale $1/2$ e a inferior $1/2-h$. A integral continua igual.
:::
