---
id: exponential-function
topicId: exponential-logarithmic
title: Função Exponencial
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Potências de base positiva, crescimento e comparação de expoentes.
status: ready
goals:
  - Ler potência com variável no expoente
  - Comparar crescimento
  - Interpretar gráficos exponenciais
prerequisites:
tags:
canonicalIds:
  - FUN.05.01
  - FUN.05.02
  - FUN.05.03
  - FUN.05.04
  - FUN.05.05
  - FUN.05.06
---
Para $x=-1,0,1,2$, as saídas de $2^x$ são $1/2,1,2,4$. Cada passo à direita multiplica por dois. Em geral, uma função exponencial $f(x)=a^x$ tem base fixa $a>0$, $a\ne1$. A variável é o expoente.

Nos racionais, $a^{p/q}=\sqrt[q]{a^p}$ para $q$ inteiro positivo. Para expoentes reais usamos a extensão contínua dessas potências por aproximações racionais. As duas últimas seções demonstram por que as aproximações determinam uma única resposta e por que as leis das potências se conservam.

Se $a>1$ e $h>0$, temos $a^h>1$. De fato, para expoentes racionais positivos isso decorre da definição de raiz. Para $h$ real, tome um racional $r$ entre $0$ e $h$ e aproxime $h$ por racionais maiores que $r$. O limite é pelo menos $a^r>1$. Assim $a^{x+h}=a^xa^h>a^x$. Se $0<a<1$, use $a^x=(1/a)^{-x}$ para concluir que a função decresce.

## O que muda quando a base é menor que um

Resolva $(1/2)^{2x-1}>1/8$. Escreva $1/8=(1/2)^3$. Como a base está entre zero e um, a maior saída vem do menor expoente. Assim $2x-1<3$, ou $x<2$. A igualdade ocorre em $x=2$.

Ambos os gráficos passam por $(0,1)$, têm domínio real e imagem $(0,+\infty)$. Para base maior que um, as potências inteiras crescem sem limite, pois $(1+t)^n\ge1+nt$ para $t>0$ e $n$ natural. Seus inversos tendem a zero. Pela continuidade, todo valor positivo é atingido entre duas potências. Para base menor que um, trocam-se os sentidos.

A base $1$ produziria uma constante. A base $-2$ impediria, por exemplo, calcular o valor real na entrada $1/2$.

## Resolver uma equação com duas potências

Em $4^x-5\cdot2^x+4=0$, igualar expoentes diretamente não é possível. Primeiro observe que $4^x=(2^2)^x=(2^x)^2$. A quantidade $2^x$ aparece uma vez ao quadrado e outra vez no primeiro grau.

Chamando $2^x$ de $t$, resolvemos $t^2-5t+4=0$. A fatoração $(t-1)(t-4)=0$ indica $2^x=1$ ou $2^x=4$. Como $1=2^0$ e $4=2^2$, as soluções são $0$ e $2$. O crescimento estrito assegura que cada uma das duas igualdades forneça uma única entrada.

O cuidado na volta muda a resposta em $4^x-2^x-2=0$. Agora a fatoração é $(t-2)(t+1)=0$. A resposta $t=-1$ resolve a quadrática auxiliar, mas nenhuma potência de base positiva assume esse valor. Só resta $2^x=2$, isto é, $x=1$.

## Ler um gráfico deslocado

Em $g(x)=2^x-3$, descontamos três unidades de todas as alturas. O gráfico cruza o eixo vertical em $(0,-2)$ e, à esquerda, aproxima-se da reta $y=-3$ sem alcançá-la. A imagem passa a ser $(-3,+\infty)$.

## Reconstruir o modelo exponencial

Suponha que $F(x)=Ca^x$, com $C>0$ e $a>0$, e que $F(1)=6$ e $F(3)=24$. Dividir o segundo dado pelo primeiro elimina $C$. Assim $24/6=a^{3-1}$. Como a base é positiva, $a=2$ e a primeira igualdade fornece $C=3$. Verificamos que $F(x)=3\cdot2^x$ satisfaz as duas condições. A cada passo de uma unidade, o quociente de duas saídas consecutivas permanece constante. No modelo afim, a grandeza que se mantém constante é a diferença.

:::tente
Determine o zero de $g(x)=2^x-3$ entre dois inteiros consecutivos sem calcular logaritmos.
:::resposta
Como $2^1=2<3<4=2^2$, o zero está entre $1$ e $2$. A continuidade garante a passagem por zero e o crescimento estrito impede uma segunda passagem.
:::

## Dar sentido a um expoente irracional

O cálculo de $2^{\sqrt2}$ não pode depender de escolher uma lista particular de aproximações para $\sqrt2$. Comece pelas desigualdades $1{,}4<\sqrt2<1{,}5$ e $1{,}41<\sqrt2<1{,}42$, que se conferem elevando as pontas ao quadrado. Os intervalos das potências ficam encaixados, porque em expoentes racionais a base $2$ preserva a ordem. Resta mostrar que suas larguras podem ficar tão pequenas quanto quisermos.

A ordem entre as potências de expoente racional pode ser conferida escrevendo dois expoentes com denominador comum. A comparação se reduz à de duas potências inteiras e à extração de uma mesma raiz positiva, que mantém a ordem. Essa construção é justificada em [Expoentes negativos e fracionários](?leitura=fundamentos-aritmetica-10).

Para uma base $a>1$, coloque $a^{1/m}=1+u$, com $m$ inteiro positivo. Temos $u>0$. Ao multiplicar $m$ fatores iguais a $1+u$, aparecem a constante um, $m$ parcelas iguais a $u$ e outras parcelas não negativas. Logo

$$
a=(1+u)^m\ge1+mu,
\qquad 0<a^{1/m}-1\le\frac{a-1}{m}.
$$

Agora escolha os decimais consecutivos $r_n$ e $s_n$ de $n$ casas que cercam $x$, tomando $r_n\le x<s_n$. A distância entre eles é $1/10^n$. Os intervalos $[a^{r_n},a^{s_n}]$ ficam encaixados e suas larguras satisfazem

$$
a^{s_n}-a^{r_n}
=a^{r_n}(a^{1/10^n}-1)
\le a^{s_0}\frac{a-1}{10^n}.
$$

O lado direito tende a zero. Pelo princípio dos [intervalos encaixados](?leitura=alg-08-equacoes-algebricas-e-polinomiais-alg-08-07), há um único ponto comum. Esse ponto define $a^x$. Se $x$ já era racional, seu valor antigo está em todos os intervalos e, portanto, foi conservado. A definição preserva a ordem, pois, para $x<y$, podemos intercalar dois racionais $x<p<q<y$ e obter $a^x\le a^p<a^q\le a^y$.

:::tente
Sem calcular nenhuma raiz de índice alto, dê um limite superior para a largura do intervalo que cerca $2^{\sqrt2}$ quando usamos três casas decimais no expoente.
:::resposta
As pontas são $2^{1{,}414}$ e $2^{1{,}415}$. Como $s_0=2$, a estimativa dá no máximo $2^2(2-1)/1000=0{,}004$. A estimativa controla a distância entre as potências, não apenas entre os expoentes.
:::

## Continuidade e leis das potências

Se $r$ é racional, deslocar $x$ por $r$ multiplica a potência por $a^r$. De fato, some $r$ aos extremos racionais que cercam $x$. As potências dos novos extremos são as antigas multiplicadas por $a^r$. A única quantidade entre todas essas novas pontas é $a^xa^r$. Pela ordem já demonstrada, essa quantidade é $a^{x+r}$.

Para $|h|\le1/m$, a ordem garante

$$
a^xa^{-1/m}\le a^{x+h}\le a^xa^{1/m}.
$$

Já sabemos que $a^{1/m}$ se aproxima de um. Seu inverso também se aproxima de um. As duas pontas tendem, portanto, a $a^x$. Isso demonstra a continuidade, inclusive para deslocamentos irracionais, e prova a independência da escolha das aproximações.

Escolha agora racionais $r_n$ que se aproximem de $y$. Na igualdade $a^{x+r_n}=a^xa^{r_n}$, a continuidade permite passar ao limite, dando $a^{x+y}=a^xa^y$. Daí a lei $(a^x)^m=a^{xm}$ para inteiros por multiplicações e inversões. Para $m=p/q$ racional, as duas expressões têm a mesma potência de ordem $q$ e são positivas, portanto coincidem. Aproximar o expoente por racionais estende o resultado aos reais. Para bases entre zero e um, fazemos a mesma construção com a base recíproca, definindo $a^x=(1/a)^{-x}$. A base um fornece a função constante.

:::tente
Por que uma função contínua que coincide com $2^r$ em todo racional $r$ não pode escolher outro valor em $\sqrt2$?
:::resposta
Tome os decimais truncados de $\sqrt2$. As duas funções coincidem em cada um deles. Pela continuidade, os valores dessas funções no limite dos decimais são o limite da mesma sequência de saídas. Como uma sequência não pode ter dois limites distintos, ambas valem $2^{\sqrt2}$ nesse ponto.
:::
