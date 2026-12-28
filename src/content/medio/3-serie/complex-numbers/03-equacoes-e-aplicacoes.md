---
id: complex-equations
topicId: complex-numbers
title: Equações e Aplicações com Complexos
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Potências, raízes complexas e redução de uma equação trinomial.
status: ready
goals:
  - Resolver exemplos simples
  - Interpretar raízes complexas
  - Conectar com polinômios
prerequisites:
tags:
canonicalIds:
  - NUM.12.06
  - NUM.12.07
  - NUM.12.08
  - NUM.12.09
  - NUM.12.10
---
Um complexo não nulo $z=a+bi$ determina a distância $r=|z|$ e um ângulo $\theta$ com o eixo real positivo. As coordenadas dão $z=r(\cos\theta+i\sin\theta)$. O argumento $\theta$ admite acréscimos de voltas inteiras. Escrevamos $C(\theta)=\cos\theta+i\sin\theta$.

Distribuindo e usando $i^2=-1$, as fórmulas da adição de arcos dão $C(u)C(v)=C(u+v)$. Repetir o produto prova a fórmula de Moivre, $(rC(\theta))^n=r^nC(n\theta)$ para $n$ inteiro positivo.

Para resolver $w^n=rC(\theta)$ com $r>0$, precisamos que o módulo de $w$ elevado a $n$ seja $r$ e que seu argumento, multiplicado por $n$, coincida com $\theta$ a menos de voltas inteiras. Daí

$$
w_k=\sqrt[n]r\,C\left(\frac{\theta+2k\pi}{n}\right),\qquad 0\le k<n,
$$

com $k$ inteiro. Os ângulos diferem por frações de volta e os demais inteiros apenas repetem essas raízes.

## As raízes cúbicas da unidade

Em $w^3=1$, tome $r=1$ e $\theta=0$. Os ângulos $0,2\pi/3,4\pi/3$ dão $1$, $-1/2+i\sqrt3/2$ e $-1/2-i\sqrt3/2$.

Uma equação trinomial como $w^4+3w^2+2=0$ se reduz por $t=w^2$ a $(t+1)(t+2)=0$. Voltando às duas equações binomiais $w^2=-1$ e $w^2=-2$, obtemos $\pm i$ e $\pm i\sqrt2$.

Para $z=0$, o ângulo não está definido. A equação $w^n=0$ tem apenas a solução zero, pois $|w|^n=0$ obriga $|w|=0$.

## Escolher o quadrante do argumento

Para $z=-1+i$, o módulo é $\sqrt2$. Dividir cada coordenada por esse módulo fornece $\cos\theta=-1/\sqrt2$ e $\sin\theta=1/\sqrt2$. Estamos no segundo quadrante. Podemos escolher $\theta=3\pi/4$. O ângulo $-\pi/4$ tem a mesma tangente, mas colocaria o ponto no quarto quadrante.

Pela fórmula de Moivre, $z^4=(\sqrt2)^4 C(3\pi)=-4$. Na forma algébrica, $(-1+i)^2=-2i$ e $(-2i)^2=-4$, como esperávamos.

## Uma quadrática sem raízes reais

Complete o quadrado em $x^2-4x+13=0$. Como $x^2-4x+4=(x-2)^2$, resta $(x-2)^2=-9$. As soluções são $2+3i$ e $2-3i$. Podemos conferir o produto sem qualquer aproximação, pois $(2+3i)(2-3i)=4+9=13$.

O aparecimento do par de conjugados vale para qualquer polinômio de coeficientes reais. Conjugar uma soma ou produto equivale a conjugar seus termos ou fatores, e os coeficientes reais permanecem inalterados. Logo, se $P(z)=0$, então $P(\bar z)=\overline{P(z)}=0$. Se o polinômio tiver coeficientes não reais, esse argumento já não se aplica.

## Dividir na forma polar

De $C(\varphi)C(-\varphi)=C(0)=1$ segue que o inverso de $sC(\varphi)$, para $s>0$, é $C(-\varphi)/s$. Dividimos os módulos e subtraímos os argumentos. Por exemplo, $6C(5\pi/6)$ dividido por $2C(\pi/3)$ resulta em $3C(\pi/2)=3i$. Multiplicando esse resultado pelo divisor recuperamos o módulo $6$ e o argumento $\pi/2+\pi/3=5\pi/6$.

:::tente
Quais são as raízes quadradas de $i$? Escreva-as na forma algébrica.
:::resposta
Temos $i=C(\pi/2)$. As duas metades dos argumentos $\pi/2$ e $5\pi/2$ são $\pi/4$ e $5\pi/4$. As raízes são $(1+i)/\sqrt2$ e seu oposto. O quadrado da primeira é $(1+2i-1)/2=i$.
:::

## Somar ângulos a partir de uma rotação

No círculo de raio um, o ponto de ângulo $u$ tem coordenadas $(\cos u,\sin u)$. Um quarto de volta leva esse vetor a $(-\sin u,\cos u)$. Essas são as novas direções dos dois eixos depois de uma rotação de ângulo $u$.

Considere o ponto $(\cos v,\sin v)$. Suas coordenadas dizem quanto avançar em cada eixo. Girar o desenho inteiro preserva esses comprimentos com sinal e leva o ponto a um ângulo $u+v$. Reunindo as contribuições dos eixos girados, encontramos

$$
\begin{aligned}
\cos(u+v)&=\cos v\cos u-\sin v\sin u,\\
\sin(u+v)&=\cos v\sin u+\sin v\cos u.
\end{aligned}
$$

As mesmas duas expressões aparecem como parte real e coeficiente imaginário de $C(u)C(v)$. Essa é a razão geométrica da fórmula usada no início da aula. Em particular, $C(u)C(-u)=C(0)=1$ e $C(u)^n=C(nu)$ para inteiros positivos.

:::tente
Calcule $\cos(75^\circ)$ e $\sin(75^\circ)$ usando $75^\circ=45^\circ+30^\circ$. Qual sinal distingue as duas respostas?
:::resposta
Os valores para $45^\circ$ são ambos $\sqrt2/2$. Para $30^\circ$, o cosseno é $\sqrt3/2$ e o seno é $1/2$. Na coordenada horizontal a segunda contribuição entra com sinal negativo. Obtemos $(\sqrt6-\sqrt2)/4$ para o cosseno e $(\sqrt6+\sqrt2)/4$ para o seno.
:::

## Construir a exponencial complexa por produtos

Um giro de meia volta é representado por $-1$. A fórmula de Euler diz que esse mesmo número pode ser escrito como $e^{i\pi}$. Para entender o significado dessa potência, precisamos definir o que fazemos com um expoente imaginário. Usaremos um limite de produtos finitos. As ferramentas necessárias são a [desigualdade triangular dos complexos](?leitura=complex-operations), o [binômio de Newton](?leitura=progressions-patterns) e o [princípio do supremo](?leitura=alg-08-equacoes-algebricas-e-polinomiais-alg-08-07).

Para um complexo $z$, consideremos

$$
E_n(z)=\left(1+\frac zn\right)^n.
$$

Pelo binômio de Newton, o termo que contém $z^k$, para $0\le k\le n$, é

$$
\frac{z^k}{k!}
\prod_{j=0}^{k-1}\left(1-\frac jn\right).
$$

O símbolo $\prod$ manda multiplicar os fatores indicados. Quando $k=0$ não há fatores e o produto vale um. A expressão vem da divisão de $n(n-1)\cdots(n-k+1)$ por $n^k$. Para cada $k$ fixo, todos os fatores tendem a um, e nenhum tem módulo maior que um.

Ainda falta justificar o que ocorre com os termos de grau alto. Escreva $R=|z|$. Os módulos dos termos são no máximo $R^k/k!$. Da posição em que $k+1\ge2R$ em diante, cada novo limite superior é no máximo a metade do anterior, pois a passagem ao próximo termo multiplica por $R/(k+1)$. Logo a cauda a partir de $K$, com $K>2R$, é limitada por $2R^K/K!$, que tende a zero. Usamos aqui a [soma geométrica](?leitura=geometric-progression) de razão $1/2$.

Essa estimativa dá a existência da soma infinita. Em cada coordenada, some em separado as partes positivas e os módulos das negativas. São somas crescentes limitadas pelos mesmos limites de módulos. Cada uma tende ao próprio supremo, porque, para qualquer distância positiva do supremo, há uma soma parcial mais próxima do que essa distância, e as seguintes nunca diminuem. Subtraindo os dois limites em cada coordenada, obtemos um complexo.

A estimativa vale tanto para a cauda de $E_n$ como para a da soma infinita. Escolha $K$ que torne ambas tão pequenas quanto desejar. Nos primeiros $K$ termos, há apenas uma quantidade finita de coeficientes a aproximar. Basta então escolher $n$ suficientemente grande. Concluímos que

$$
E(z)=\lim_{n\to\infty}E_n(z)=\sum_{k=0}^{\infty}\frac{z^k}{k!}.
$$

No caso $z=1$ temos a definição do número $e=1+1+1/2!+1/3!+\cdots$. Os primeiros seis termos dão $163/60$, cerca de $2{,}7167$. O restante é positivo e menor que $2/720$.

:::tente
No produto $(1+2/n)^n$, qual é a parcela de grau dois na expansão em potências de $2$? Para qual número ela tende?
:::resposta
A parcela é $\binom n2\,4/n^2=2(n-1)/n$. Ao aumentar $n$, ela se aproxima de $2=2^2/2!$. O limite de uma parcela isolada é simples. O controle das caudas é o que permite reunir todos esses limites.
:::

## A lei de adição e a fórmula de Euler

Multiplicando as séries de $E(z)$ e $E(w)$, as parcelas de grau total $m$ somam

$$
\sum_{k=0}^{m}\frac{z^kw^{m-k}}{k!(m-k)!}
=\frac{(z+w)^m}{m!}.
$$

A igualdade é o binômio de Newton dividido por $m!$. Podemos agrupar por diagonais de grau total porque a soma dos módulos a partir do grau $M$ é limitada pela cauda de $\sum_m (|z|+|w|)^m/m!$. Essa cauda tende a zero pelo argumento anterior. Logo $E(z)E(w)=E(z+w)$.

Para um real $x$, temos $E(x)E(-x)=1$ e $E(x)=E(x/2)^2>0$. Como $E(1)=e$, a lei de adição dá $E(x)=e^x$ em inteiros e em racionais, tomando raízes positivas. Para todo real $h$ com $|h|\le1/2$, a diferença $|E(h)-1|$ é no máximo $|h|+|h|^2+\cdots\le2|h|$. Daí $E(x+h)=E(x)E(h)$ se aproxima de $E(x)$ quando $h$ tende a zero. Pela [continuidade das potências](?leitura=exponential-function), a igualdade $E(x)=e^x$ vale nos reais. Por isso usamos a escrita $e^z$ também para a extensão complexa.

Resta identificar $E(it)$ com um giro de $t$ **radianos**. Para um ângulo pequeno $h>0$, trace dois raios que formam esse ângulo e a tangente na ponta do primeiro raio. O triângulo de dois raios tem base um e altura $\sin h$. O triângulo maior, delimitado pelo primeiro raio, a tangente e o prolongamento do segundo raio, tem a mesma base e altura $\tan h$. O setor de área $h/2$ contém o pequeno e está contido no maior. Comparando as áreas para $0<h<\pi/2$, temos $\sin h\le h\le\tan h$. Assim

$$
0\le1-\cos h=2\sin^2(h/2)\le h^2/2,
$$

$$
0\le h-\sin h\le h(1-\cos h).
$$

A identidade do cosseno vem da fórmula do ângulo duplo. Como o seno é ímpar e o cosseno é par, obtemos $|1+ih-C(h)|\le h^2$ para $|h|\le1$, somando os erros nas duas coordenadas.

Agora ponha $h=t/n$, $u=1+ih$ e $v=C(h)$. Pela diferença de potências, $u^n-v^n$ é $u-v$ vezes uma soma de $n$ produtos de $n-1$ fatores. Como $|v|=1$ e $|u|\le1+|t|/n$, resulta

$$
|u^n-v^n|\le \frac{t^2}{n}\left(1+\frac{|t|}{n}\right)^{n-1}.
$$

O primeiro fator tende a zero e o segundo tende a $e^{|t|}$. Portanto a diferença desaparece no limite. Como $v^n=C(t)$ em todos os passos e $u^n$ tende a $E(it)$, provamos

$$
e^{it}=\cos t+i\sin t.
$$

Para $t=\pi$, obtemos $e^{i\pi}=-1$. Para qualquer $z=x+it$, a lei de adição fornece $e^z=e^x(\cos t+i\sin t)$. Seu módulo é $e^x$ e seu argumento é $t$ a menos de voltas completas.

:::tente
Um número foi escrito como $2e^{i\pi/3}$. Converta-o para a forma algébrica e determine o menor inteiro positivo $n$ para o qual sua potência de ordem $n$ é real e negativa.
:::resposta
A forma algébrica é $2(1/2+i\sqrt3/2)=1+i\sqrt3$. A potência de ordem $n$ tem módulo $2^n$ e argumento $n\pi/3$. Para ficar no semieixo real negativo, esse argumento precisa ser um múltiplo ímpar de $\pi$. A primeira ocorrência é $n=3$ e o valor é $-8$.
:::
