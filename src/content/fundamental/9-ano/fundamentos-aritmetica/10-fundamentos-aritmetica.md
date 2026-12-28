---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 91d0063c722dfdc7bffa2593a9b07d2a3727c60e400f0b1d57e1267aee80041b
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

## Potências de expoente racional

**Definição.** Ponhamos $a^{m/n}=\sqrt[n]{a^m}$ para $a>0$, escolhendo a raiz positiva. Para $n=1$ isso significa o próprio $a^m$. Precisamos obter o mesmo resultado para $2/3$ e $4/6$, por exemplo.

Se $m/n=p/q$, com $n,q>0$, chame os resultados de $x,y$. Então

$$
x^{nq}=(x^n)^q=(a^m)^q=a^{mq}.
$$

A última igualdade usa $q$ fatores $a^m$ e a lei já provada para expoentes inteiros. Analogamente, $y^{nq}=a^{pn}$. Como $mq=pn$ e $x,y$ são positivos, a unicidade da raiz dá $x=y$.

Por fim, escreva dois expoentes com denominador comum $d>0$. O produto $a^{j/d}a^{k/d}$ é positivo. Elevado a $d$, ele vale $a^ja^k=a^{j+k}$. Pela unicidade da raiz, o produto é $a^{(j+k)/d}$. Isso demonstra a regra para todos os expoentes racionais.

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 181–202, e cap. V, pp. 215–238.

[Abrir o caderno de investigação da aula 10](https://osdeving.github.io/matematica-zero/#caderno/10)
