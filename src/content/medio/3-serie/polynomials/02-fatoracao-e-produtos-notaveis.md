---
id: polynomials-factorization
topicId: polynomials
title: Fatoração e Produtos Notáveis
difficulty: Difícil
estimatedMinutes: 20
order: 2
summary: Produtos notáveis, multiplicidade de raízes e fatoração conforme o conjunto de coeficientes.
status: ready
goals:
  - Reconhecer produtos notáveis
  - Fatorar expressões
  - Escolher estratégia algébrica
prerequisites:
tags:
canonicalIds:
  - ALG.07.09
  - ALG.07.10
  - ALG.07.12
---
Fatorar é escrever um polinômio como produto de polinômios. Em $x^3-4x$, retire $x$ de ambas as parcelas. Resta $x(x^2-4)$ e a diferença de quadrados fornece $x(x-2)(x+2)$. A propriedade do produto nulo dá as raízes $0,2,-2$.

Uma raiz $r$ tem multiplicidade $m$ se $P(x)=(x-r)^mQ(x)$ e $Q(r)\ne0$. Esta última condição garante que não resta outro fator $x-r$, pois ele anularia $Q(r)$.

## Uma raiz que se repete

Em $P(x)=x^4-2x^2+1$, faça $u=x^2$ e reconheça $u^2-2u+1=(u-1)^2$. Então $P(x)=(x^2-1)^2=(x-1)^2(x+1)^2$. Para $r=1$, o fator restante $(x+1)^2$ vale $4$. Para $r=-1$, o fator restante $(x-1)^2$ também vale $4$. Logo ambas as raízes são duplas.

Perto de uma raiz, o fator restante é contínuo e conserva seu sinal por ser não nulo nesse ponto. O sinal muda ao atravessar a raiz exatamente quando a potência de $x-r$ é ímpar.

A fatoração depende dos coeficientes permitidos. Em $\mathbb R$, $x^2+1$ não se decompõe em fatores lineares. Em $\mathbb C$, temos $x^2+1=(x-i)(x+i)$.

## Até onde a fatoração pode prosseguir

O **teorema fundamental da álgebra** afirma que todo polinômio de grau positivo com coeficientes complexos admite pelo menos uma raiz complexa. A existência dessa primeira raiz será demonstrada ao final da aula. Comecemos pela consequência algébrica, que permite contar todas as raízes a partir da existência de uma.

Vejamos o que se deduz dessa existência. Se $r$ é raiz de $P$, então $P(x)-P(r)=P(x)$ tem o fator $x-r$. De fato, em cada potência de expoente positivo contida no polinômio aparece a diferença

$$
x^k-r^k=(x-r)(x^{k-1}+x^{k-2}r+\cdots+r^{k-1}).
$$

A identidade se verifica distribuindo, pois os termos intermediários se cancelam. Para $k=1$ o segundo fator é $1$.

Após retirar $x-r$, o grau cai uma unidade. Enquanto houver grau positivo, repetimos o argumento. Assim um polinômio de grau $n$ se escreve em $\mathbb C$ como um produto de $n$ fatores lineares e seu coeficiente líder. Há exatamente $n$ raízes **contadas com multiplicidade**. Isso explica também por que um polinômio não nulo de grau $n$ não pode se anular em $n+1$ pontos distintos.

## Quando basta comparar alguns valores

Suponha que $P$ e $Q$ sejam polinômios de grau no máximo três e coincidam em quatro entradas distintas. A diferença $P-Q$ se anula nas quatro. Se fosse um polinômio não nulo, teria grau no máximo três e, portanto, não poderia ter quatro raízes distintas. Assim $P-Q$ é o polinômio nulo.

Essa é uma situação em que uma bateria finita de testes pode provar uma identidade. A garantia depende de conhecermos um limite para o grau. Sem ele, qualquer lista finita de entradas $r_1,\ldots,r_m$ pode ser o conjunto de raízes de um polinômio não nulo, como $(x-r_1)\cdots(x-r_m)$.

:::tente
O gráfico de $(x-1)^3(x+2)^2$ atravessa o eixo horizontal em quais raízes?
:::resposta
Em $1$, porque a multiplicidade é ímpar e o fator $(x+2)^2$ é positivo perto dali. Em $-2$ o gráfico toca o eixo sem atravessar. O quadrado se anula nesse ponto e o fator cúbico permanece negativo nas proximidades.
:::

## Por que procurar a primeira raiz pelo módulo

Em $P(z)=z^2+1$, para $z$ real o valor de $|P(z)|$ nunca fica abaixo de um. No plano complexo, escolha $z=it$, com $0<t<1$. Temos $P(it)=1-t^2$. Basta sair da origem nessa direção para diminuir o módulo. Continuando até $t=1$, obtemos zero.

A prova do teorema fundamental da álgebra usa uma ideia semelhante. Primeiro mostraremos que $|P|$ alcança um menor valor. Depois provaremos que, se esse valor fosse positivo, seria possível diminuí-lo. Para acompanhar a prova, use os resultados sobre [módulos e desigualdade triangular](?leitura=complex-operations), [raízes de complexos na forma polar](?leitura=complex-equations) e [intervalos encaixados](?leitura=alg-08-equacoes-algebricas-e-polinomiais-alg-08-07). A fórmula de Euler é dispensável aqui.

Seja $P(z)=a_nz^n+\cdots+a_1z+a_0$, com $n\ge1$ e $a_n\ne0$. Defina $B=|a_0|+\cdots+|a_{n-1}|$. Para $r=|z|\ge1$, nenhuma das potências menores que $n$ tem módulo maior que $r^{n-1}$. Pela desigualdade triangular, os termos menores, reunidos, têm módulo no máximo $Br^{n-1}$. Subtraindo esse valor do módulo do termo principal, encontramos

$$
|P(z)|\ge r^{n-1}(|a_n|r-B).
$$

Escolha $R>1$ tão grande que $|a_n|R-B>|P(0)|$. Para $r\ge R$, o lado direito supera $|P(0)|$. Portanto nenhum ponto fora do quadrado $[-R,R]\times[-R,R]$ melhora o valor obtido na origem.

:::tente
Para $P(z)=2z^3-z+4$, mostre que basta procurar um mínimo no quadrado de coordenadas entre $-5$ e $5$.
:::resposta
Temos $B=0+1+4=5$ e $|P(0)|=4$. Para $r\ge5$, vale $2r-B\ge5>4$. Portanto $|P(z)|\ge r^2(2r-5)>4$. Fora do quadrado ao menos uma coordenada tem módulo maior que cinco, logo o próprio módulo de $z$ supera cinco.
:::

## Um mínimo dentro de quadrados encaixados

No quadrado escolhido, os valores de $|P|$ são limitados inferiormente por zero. Seja $m$ sua maior cota inferior, chamada **ínfimo**. Ela existe pelo princípio do supremo aplicado aos números $-|P(z)|$, trocando o sinal no final. Ainda não sabemos se algum ponto dá exatamente $m$.

Divida o quadrado em quatro quadrados fechados iguais. Pelo menos um tem o mesmo ínfimo $m$. Se os quatro ínfimos fossem maiores, o menor dos quatro ainda seria maior que $m$ e limitaria todos os valores por baixo. Isso contradiria a definição de $m$. Escolha uma parte com ínfimo $m$ e repita o corte nela.

As projeções horizontais formam intervalos fechados encaixados cujos comprimentos tendem a zero. As verticais também. Aplicando o resultado dos intervalos em cada coordenada, obtemos um ponto $z_0$ que pertence a todos os quadrados.

O polinômio varia continuamente. Para ver isso sem recorrer a derivadas, observe que, para $|z|,|w|\le M$, a diferença de potências dá

$$
|z^k-w^k|\le kM^{k-1}|z-w|.
$$

Os $k$ produtos que acompanham $z-w$ têm $k-1$ fatores cada um. Em nosso quadrado podemos tomar $M=2R$. Multiplicando a estimativa pelos módulos dos coeficientes e somando, vemos que $|P(z)-P(w)|$ é limitado por uma constante fixa vezes $|z-w|$. A diferença entre os módulos é ainda menor ou igual.

Suponha $|P(z_0)|>m$ e tome como tolerância $\varepsilon=(|P(z_0)|-m)/2$. Num quadrado de diagonal suficientemente pequena, toda altura $|P(z)|$ difere de $|P(z_0)|$ por menos de $\varepsilon$. Então $m+\varepsilon$ ainda seria uma cota inferior naquele quadrado. Isso é impossível, pois esse quadrado tem ínfimo $m$. Assim $|P(z_0)|=m$, e a escolha de $R$ garante que esse mínimo vale no plano inteiro.

:::tente
Por que o argumento usou quadrados fechados? Compare com os intervalos abertos $(0,1/n)$ para $n=1,2,\ldots$.
:::resposta
Os intervalos abertos estão encaixados e seu comprimento tende a zero. Zero não pertence a nenhum. Para qualquer $x>0$, escolhemos $n>1/x$ e temos $1/n<x$, excluindo $x$. Não há ponto comum. Nas projeções fechadas, o supremo dos extremos esquerdos continua pertencendo a todos os intervalos, mesmo quando coincide com um extremo.
:::

## Um mínimo positivo levaria a uma contradição

Suponha $P(z_0)\ne0$. Após substituir $z=z_0+h$ e dividir por $P(z_0)$, o termo constante passa a valer um. Como o polinômio não é constante, existe um primeiro expoente positivo $k$ de coeficiente $c_k\ne0$.

$$
\frac{P(z_0+h)}{P(z_0)}=1+c_kh^k+\cdots+c_nh^n.
$$

Escreva $c_k=\rho C(\theta)$, onde $\rho>0$ e $C(\theta)=\cos\theta+i\sin\theta$. Queremos mover o valor da expressão para a esquerda a partir de $1$. Tome $h=t\,C((\pi-\theta)/k)$, com $t>0$ pequeno. A multiplicação dos números polares soma seus ângulos, logo $c_kh^k=-\rho t^k$.

As parcelas seguintes não atrapalham se escolhermos bem $t$. Para $0<t<1$, o módulo da soma delas é no máximo $Dt^{k+1}$, com $D=|c_{k+1}|+\cdots+|c_n|$. Se não houver parcelas seguintes, tome $D=0$. Escolha $t$ suficientemente pequeno para que $\rho t^k<1$ e $Dt<\rho/2$. Então

$$
\begin{aligned}
\left|\frac{P(z_0+h)}{P(z_0)}\right|
&\le 1-\rho t^k+Dt^{k+1}\\
&<1-\frac{\rho}{2}t^k<1.
\end{aligned}
$$

Isso diz que $|P(z_0+h)|<|P(z_0)|$, contrariando a minimalidade de $z_0$. A hipótese de mínimo positivo é falsa. Portanto $P(z_0)=0$. Está demonstrada a existência de uma primeira raiz complexa para todo polinômio não constante.

:::tente
Considere $P(z)=1+2z^2+3z^3$. Sem procurar raízes, mostre que a origem não é ponto de mínimo de $|P|$. Use $h=i/4$.
:::resposta
Temos $2h^2=-1/8$ e $3h^3=-3i/64$. Assim $|P(h)|=|7/8-3i/64|\le7/8+3/64=59/64<1=|P(0)|$. O termo quadrático reduziu a parte real, e o cúbico teve módulo pequeno demais para desfazer essa redução.
:::
