---
id: fundamentos-aritmetica-10
topicId: fundamentos-aritmetica
title: Expoentes negativos e fracionários
difficulty: Difícil
estimatedMinutes: 41
order: 10
summary: Até onde podemos estender os expoentes?
status: ready
goals:
  - Potências de expoente inteiro negativo
  - A raiz de índice n e o expoente fracionário
  - Potências de expoente racional
prerequisites:
  - fundamentos-aritmetica-09
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.10.03
  - NUM.10.05
  - NUM.10.06
  - NUM.11.02
  - NUM.11.03
---
## Potências de expoente inteiro negativo

Um controle de escala dobra o tamanho de uma figura a cada avanço. Após três avanços e cinco recuos, o fator total é $2^3/2^5=1/4$. Fazer um avanço e três recuos produz o mesmo fator. Interessa o deslocamento total, aqui $3-5=1-3=-2$.

Fixe uma base real $a\ne0$. Para qualquer inteiro $k=p-q$, com $p,q$ naturais, proponha $a^k=a^p/a^q$. O denominador é não nulo. Se $k\ge0$, temos $p=k+q$ e a regra anterior devolve o valor conhecido. Se $k=-n$, com $n>0$, a escolha $p=0,\ q=n$ dá $a^{-n}=1/a^n$.

Precisamos verificar que diferentes pares representam o mesmo fator. De $p-q=r-s$ obtemos $p+s=r+q$. Logo $a^pa^s=a^ra^q$, precisamente a igualdade dos produtos cruzados que garante $a^p/a^q=a^r/a^s$.

Multiplicar os fatores de dois deslocamentos soma os avanços e soma os recuos. O produto $(a^p/a^q)(a^r/a^s)$ vale $a^{p+r}/a^{q+s}$. O novo expoente é $(p-q)+(r-s)$. A lei $a^ua^v=a^{u+v}$ foi preservada para quaisquer inteiros $u,v$.

## A raiz de índice n e o expoente fracionário

Para ampliar uma figura por um fator 8 em três passos iguais, precisamos de um fator positivo $w$ com $w^3=8$. O valor 2 serve. Para uma base real $a>0$, queremos que $n$ passos de tamanho $m/n$ produzam $a^m$, com $m$ inteiro e $n$ inteiro positivo.

Se a lei da soma dos expoentes for mantida, cada passo deve ter um valor $w$ tal que $w^n=a^m$. Além disso, toda potência de expoente racional terá de ser positiva. Para um expoente $t$, o valor seria o quadrado do valor em $t/2$, logo não negativo. E não pode ser zero, pois o produto dos valores em $t$ e $-t$ precisa valer 1.

Para justificar a existência da raiz de qualquer $A=a^m>0$, escolha um inteiro $B>A$ e $B>1$. Comece com $u=0,\ v=B$. Como no caso da raiz de 2, divida o intervalo ao meio e mantenha $u^n\le A\le v^n$. Se a potência do ponto médio for exatamente $A$, terminamos. Caso contrário, após $k$ divisões a largura é $B/2^k$.

Se o processo continuar, o conjunto dos extremos inferiores tem supremo real $z$. Cada extremo superior limita todos os inferiores, pois os intervalos ficam encaixados. Assim $u\le z\le v$ a cada passo. A distância entre $z^n$ e $A$ não supera $v^n-u^n$.

### Existência e unicidade da raiz

Para $n=3$, por exemplo, podemos fatorar a diferença de cubos. Temos $v^3-u^3=(v-u)(v^2+vu+u^2)$. Como $0\le u\le v\le B$, cada termo no segundo fator é no máximo $B^2$. Em geral, para $n\ge2$,

$$
v^n-u^n=(v-u)(v^{n-1}+v^{n-2}u+\cdots+u^{n-1}).
$$

A identidade se verifica multiplicando o parêntese por $v$ e depois por $-u$. Os termos intermediários surgem duas vezes com sinais opostos. O parêntese contém $n$ parcelas, cada uma com $n-1$ fatores menores ou iguais a $B$. Assim,

$$
|z^n-A|\le v^n-u^n
\le(v-u)nB^{n-1}=\frac{nB^n}{2^k}.
$$

O numerador é fixo, e $2^k\ge k+1$. Se o erro fosse positivo, bastaria tomar $k$ maior que $nB^n$ dividido por esse erro para contradizer a desigualdade. Logo $z^n=A$. Como $A>0$ e $z\ge0$, temos $z>0$. Para $0\le u<v$, o produto da fatoração é estritamente positivo porque $v-u>0$ e a primeira parcela do parêntese é positiva. Assim, números não negativos distintos têm potências distintas e a raiz positiva é única. Para $n=1$, a solução é simplesmente $A$.

## Potências de expoente racional

**Definição.** Ponhamos $a^{m/n}=\sqrt[n]{a^m}$ para $a>0$, escolhendo a raiz positiva. Para $n=1$ isso significa o próprio $a^m$. Precisamos obter o mesmo resultado para $2/3$ e $4/6$, por exemplo.

Se $m/n=p/q$, com $n,q>0$, chame os resultados de $x,y$. Então

$$
x^{nq}=(x^n)^q=(a^m)^q=a^{mq}.
$$

A última igualdade usa $q$ fatores $a^m$ e a lei já provada para expoentes inteiros. Analogamente, $y^{nq}=a^{pn}$. Como $mq=pn$ e $x,y$ são positivos, a unicidade da raiz dá $x=y$.

Por fim, escreva dois expoentes com denominador comum $d>0$. O produto $a^{j/d}a^{k/d}$ é positivo. Elevado a $d$, ele vale $a^ja^k=a^{j+k}$. Pela unicidade da raiz, o produto é $a^{(j+k)/d}$. Isso demonstra a regra para todos os expoentes racionais.

### Uma potência de outra potência

Para $a>0$ e expoentes racionais $r,s$, escreva $s=p/q$ com $q>0$. A lei da soma já demonstrada dá $(a^r)^p=a^{rp}$ para $p$ positivo por repetição de fatores. Para $p=0$, ambos os membros valem 1. Para $p$ negativo, tome os inversos da igualdade com expoente $-p$. Assim, elevando $(a^r)^s$ e $a^{rs}$ à potência $q$, obtemos nos dois casos $a^{rp}$. A unicidade da raiz positiva mostra que $(a^r)^s=a^{rs}$.

A hipótese sobre a base impede uma ambiguidade. Com base $-8$, aplicar a regra de raiz à fração $1/3$ daria $\sqrt[3]{-8}=-2$. Aplicá-la a $2/6$ daria $\sqrt[6]{64}=2$. Embora a raiz cúbica negativa exista, a regra geral acima exige base positiva para não depender da representação do expoente.

:::tente
Calcule $(16/81)^{-3/4}$. Justifique por que extrair a raiz quarta antes de aplicar o expoente $-3$ dá o mesmo resultado que usar diretamente a definição.
:::resposta
A raiz quarta positiva de $16/81$ é $2/3$. Como a base é positiva, a regra da potência de potência dá $[(16/81)^{1/4}]^{-3}=(16/81)^{-3/4}$. Inverter e elevar ao cubo produz $(3/2)^3=27/8$. De fato, a quarta potência desse resultado é $(3/2)^{12}=(81/16)^3$, a quantidade cuja raiz se procurava.
:::

## O que significa elevar dois a um expoente irracional

Se pudéssemos fazer um deslocamento de tamanho $\sqrt2$ no controle de escala, que fator deveria aparecer no visor? A desigualdade $1{,}41^2<2<1{,}42^2$ situa esse fator entre $2^{141/100}$ e $2^{142/100}$, desde que a escala continue crescente. Melhorar a aproximação do expoente estreita o intervalo das entradas. Precisamos provar que o intervalo das **saídas** também encolhe o suficiente para determinar um único número.

Fixe $a>1$. Para um racional positivo $h=p/q$, temos $a^p>1$ e, portanto, a raiz positiva $a^h$ supera 1. Se $r<s$ são racionais, $a^s=a^r a^{s-r}>a^r$. Isso justifica o crescimento usado acima para os expoentes que já conhecemos.

### Uma estimativa para passos pequenos

Escreva $a^{1/n}=1+t$, com $t>0$. A desigualdade $(1+t)^n\ge1+nt$ segue por indução. Para $n=1$ há igualdade. Ao multiplicar a estimativa por $1+t$, obtemos $1+(n+1)t+nt^2$, pelo menos $1+(n+1)t$. Logo

$$
0<a^{1/n}-1\le\frac{a-1}{n}.
$$

Assim, para um passo positivo racional de no máximo $1/n$, o aumento relativo é no máximo $(a-1)/n$. Isso dá um controle sobre o erro que depende do tamanho do passo, sem pedir uma fórmula decimal para a raiz.

### A definição por supremo

Para qualquer real $x$, ponha

$$
a^x=\sup\{a^r:r\in\mathbb Q,\ r\le x\}.
$$

Há inteiros $L<x<U$. O conjunto contém $a^L$ e é limitado por $a^U$. O supremo existe pela [construção dos reais](?leitura=fundamentos-aritmetica-09). Se $x$ for racional, $a^x$ no sentido antigo já pertence ao conjunto e o limita. A nova definição devolve o valor anterior.

Sejam $r_n\le x<s_n$ os múltiplos consecutivos de $1/n$ que cercam $x$. Podemos tomá-los entre $L$ e $U$. O próprio significado de supremo garante

$$
a^{r_n}\le a^x\le a^{s_n}.
$$

A diferença entre as pontas é $a^{r_n}(a^{1/n}-1)$, no máximo $a^U(a-1)/n$. Para qualquer tolerância positiva $\varepsilon$, um índice $n>a^U(a-1)/\varepsilon$ torna a diferença menor que ela. A escolha de um real no lugar do expoente não deixa margem para dois resultados distintos que preservem a ordem.

Por exemplo, em $2^{\sqrt2}$ podemos tomar $U=2$. Os extremos com expoentes $141/100$ e $142/100$ distam no máximo $4/100$. Com três casas de aproximação no expoente a mesma garantia passa a $4/1000$.

### As leis continuam valendo?

Para $x<y$, escolha dois racionais $u,v$ com $x<u<v<y$. Pela definição e pelo crescimento nas frações, $a^x\le a^u<a^v\le a^y$. Para provar a lei do produto, cerque também $y$ por racionais $p_n\le y<q_n$ de distância $1/n$. Tanto $a^{x+y}$ quanto $a^x a^y$ ficam entre $a^{r_n+p_n}$ e $a^{s_n+q_n}$. Para o produto, multiplicamos as duas desigualdades de termos positivos e usamos a lei já demonstrada nos racionais.

A largura desse último intervalo é no máximo $a^M((1+(a-1)/n)^2-1)$, onde $M$ é um inteiro acima de $x+y$. De fato, a razão entre as pontas é $a^{2/n}$. Expandindo o quadrado, restam parcelas proporcionais a $1/n$ e $1/n^2$. A largura tende a zero. Os dois números contidos em todos os intervalos precisam coincidir.

Para $a=1$, o valor constante 1 satisfaz a lei. Para $0<a<1$, definimos $a^x=(1/a)^{-x}$. O sinal trocado faz a escala decrescer. A [aula de função exponencial](?leitura=exponential-function) usa essa estimativa para discutir continuidade e potências de potências.

:::tente
Se $x$ e $y$ são dois expoentes reais com $0\le y-x\le1/100$, por qual percentual no máximo a quantidade $3^x$ aumenta ao passar para $3^y$? A garantia depende de $x$ ser pequeno?
:::resposta
O aumento relativo é $(3^y-3^x)/3^x=3^{y-x}-1$. Pelo crescimento, é no máximo $3^{1/100}-1$, que a estimativa limita por $(3-1)/100=0{,}02$. A garantia é 2% para qualquer $x$. O aumento em unidades, por outro lado, multiplica esse percentual pelo valor de partida.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 181–202, e cap. V, pp. 215–238.
