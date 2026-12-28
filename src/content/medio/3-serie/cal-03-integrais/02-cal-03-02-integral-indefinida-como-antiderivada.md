---
id: cal-03-integrais-cal-03-02
topicId: cal-03-integrais
title: Integral indefinida como antiderivada
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Conferir uma primitiva por derivação.
status: ready
goals:
  - Conferir uma primitiva por derivação
prerequisites:
tags:
  - cal-03-02
canonicalIds:
  - CAL.03.02
---
## O que a velocidade permite recuperar?

Dois corredores mantêm a mesma velocidade em cada instante de uma prova. Um partiu 15 m à frente. Um segundo depois, ambos terão acrescentado a mesma distância ao percurso e o primeiro continuará 15 m adiante. Mesmo que saibamos a velocidade de ambos a cada instante, falta a posição inicial para localizar cada um na pista.

Por exemplo, as funções de posição $s(t)=t^2$ e $r(t)=t^2+15$ têm a mesma derivada $2t$. Ao tentar reconstruir a posição a partir da velocidade, encontramos todas as funções $t^2+C$. Poderia haver outras soluções?

Uma primitiva de $f$ em um intervalo é uma função $F$ com $F'=f$. A integral indefinida $\int f(x)\,dx$ representa a família de primitivas. Se $F$ serve, $F+C$ também serve, pois a derivada da constante é zero.

Se duas primitivas têm a mesma derivada, a diferença tem derivada zero. Pelo teorema do valor médio, sua taxa média entre quaisquer dois pontos do intervalo é zero. Logo a diferença é constante.

## Exemplo resolvido

Para $f(x)=2x+3$, tente $F(x)=x^2+3x$. Derivando, obtemos $2x+3$. Se também exigirmos $F(1)=9$, precisamos de $1+3+C=9$, ou seja, $C=5$.

Em um domínio separado em intervalos, pode haver uma constante em cada parte. A comparação pelo valor médio precisa do intervalo inteiro entre os dois pontos.

## A regra para integrar potências

Sabemos que a derivada de $x^4$ é $4x^3$. Se procuramos uma função cuja derivada seja $x^3$, basta dividir $x^4$ por 4. Para qualquer inteiro $n\ge0$, a mesma conta dá

$$
\int x^n\,dx=\frac{x^{n+1}}{n+1}+C.
$$

A derivação reduz o expoente em uma unidade e traz o fator $n+1$, que se cancela com o denominador. Tentar usar a expressão para $n=-1$ produziria uma divisão por zero. Esse caso exige outra primitiva.

Como a derivada de uma soma é a soma das derivadas, podemos procurar uma primitiva para cada parcela de um polinômio. Por exemplo,

$$
\int (6x^2-4x+7)\,dx=2x^3-2x^2+7x+C.
$$

Mesmo se acrescentássemos três constantes, a soma delas ainda seria uma única constante arbitrária. Para conferir o cálculo, derive cada termo do lado direito e compare com o integrando.

:::tente
Ache duas primitivas da função zero em $\mathbb R\setminus\{0\}$ cuja diferença não seja constante no domínio todo.
:::resposta
Escolha $F(x)=0$ em todo o domínio e faça $G(x)=0$ para $x<0$ e $G(x)=1$ para $x>0$. Em torno de qualquer ponto permitido, as duas funções são constantes e têm derivada zero. Já $G-F$ vale 0 em uma parte do domínio e 1 na outra.
:::

## Potências fracionárias e o expoente que falta

A derivada de $\sqrt x$ para $x>0$ pode ser obtida multiplicando o quociente de diferenças pelo conjugado. Para $h\ne0$ suficientemente pequeno,

$$
\frac{\sqrt{x+h}-\sqrt x}h
=\frac{1}{\sqrt{x+h}+\sqrt x}.
$$

O limite é $1/(2\sqrt x)$. Assim $2\sqrt x$ é uma primitiva de $1/\sqrt x$ no intervalo positivo. A restrição exclui o ponto em que o integrando tem denominador zero.

Para uma raiz de índice inteiro $n\ge2$, escreva $u=\sqrt[n]{x+h}$ e $v=\sqrt[n]x$. Como $u^n-v^n=h$, a fatoração da diferença de potências fornece

$$
\frac{u-v}{h}=\frac1{u^{n-1}+u^{n-2}v+\cdots+v^{n-1}}.
$$

Os termos são positivos para $x+h>0$. O último, $v^{n-1}$, é fixo, de modo que $|u-v|\le |h|/v^{n-1}$. Isso prova $u\to v$ sem pressupor a derivada. O denominador tende a $nv^{n-1}$. Assim $(x^{1/n})'=(1/n)x^{1/n-1}$.

Para $r=m/n$ racional, a regra da cadeia aplicada a $(x^{1/n})^m$ dá $rx^{r-1}$, inclusive para $m$ inteiro negativo. Logo, em $x>0$ e para $r\ne-1$,

$$
\int x^r\,dx=\frac{x^{r+1}}{r+1}+C.
$$

Em particular, $\int\sqrt x\,dx=(2/3)x^{3/2}+C$. Derivando, o fator $3/2$ cancela $2/3$. O expoente $-1$ será resolvido pela área sob a curva $1/x$ na aula de integral definida.

:::tente
Em $x>0$, encontre uma primitiva de $3\sqrt x-2/x^2$ que se anule em 1. Confira a derivada e a condição inicial.
:::resposta
Os expoentes são $1/2$ e $-2$. A regra produz $2x^{3/2}+2/x+C$, pois dividir o coeficiente $-2$ pelo novo expoente $-1$ dá 2. Em 1 obtemos $4+C=0$. Logo $F(x)=2x^{3/2}+2/x-4$, cuja derivada é $3\sqrt x-2/x^2$.
:::

## Primitivas de seno, cosseno e tangente ao quadrado

A primeira etapa é medir a variação do seno perto de zero. Tome $0<h<\pi/2$ em radianos num círculo de raio 1. Compare o triângulo formado pelo centro e pelas duas pontas do arco, o setor circular e o triângulo maior formado pelo raio inicial, sua tangente na ponta e o prolongamento do raio final. Essas três áreas estão em ordem crescente,

$$
\frac{\sin h}{2}\le\frac h2\le\frac{\tan h}{2}.
$$

A primeira base mede 1 e a altura, $\sin h$. A última altura mede $\tan h$. A área do setor vale $h/2$ justamente porque usamos radianos. Dividindo as desigualdades por quantidades positivas, concluímos que $\cos h\le\sin h/h\le1$.

Como $0\le\sin h\le h$ e $1-\cos h=\sin^2h/(1+\cos h)\le h^2$, temos $\cos h\to1$, $\sin h/h\to1$ e $(\cos h-1)/h\to0$. Para passos negativos, use a paridade do cosseno e o sinal do seno. Os mesmos limites valem dos dois lados.

Pela adição de arcos,

$$
\frac{\sin(x+h)-\sin x}{h}
=\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}.
$$

O limite é $\cos x$. Como $\cos x=\sin(x+\pi/2)$, a regra da cadeia fornece $(\cos x)'=\cos(x+\pi/2)=-\sin x$. A regra do quociente dá $(\tan x)'=(\cos^2x+\sin^2x)/\cos^2x=1/\cos^2x$ onde o cosseno não zera.

Consequentemente, $\sin x$ é primitiva de $\cos x$, $-\cos x$ é primitiva de $\sin x$ e $\tan x$ é primitiva de $1/\cos^2x$ em cada ramo. Como $\tan^2x=1/\cos^2x-1$, temos também $\int\tan^2x\,dx=\tan x-x+C$ em cada um desses intervalos.

:::tente
Calcule $\int\sin^2x\,dx$ usando o ângulo duplo. Por que o termo com seno precisa de um fator extra ao integrar?
:::resposta
De $\cos(2x)=1-2\sin^2x$ obtemos $\sin^2x=(1-\cos(2x))/2$. Uma primitiva é $x/2-\sin(2x)/4$. Ao derivar $\sin(2x)$, a regra da cadeia traz o fator 2. Assim a derivada é $1/2-\cos(2x)/2$, como pedimos. Acrescente uma constante arbitrária.
:::
