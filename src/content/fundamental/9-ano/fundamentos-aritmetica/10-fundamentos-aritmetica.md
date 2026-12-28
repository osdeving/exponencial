---
id: fundamentos-aritmetica-10
topicId: fundamentos-aritmetica
title: Expoentes negativos e fracionários
difficulty: Difícil
estimatedMinutes: 35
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

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 181–202, e cap. V, pp. 215–238.
