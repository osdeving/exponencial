---
id: fundamentos-aritmetica-07
topicId: fundamentos-aritmetica
title: Operações com frações e inversos
difficulty: Médio
estimatedMinutes: 33
order: 7
summary: Por que a segunda fração vira de cabeça para baixo?
status: ready
goals:
  - Adição e subtração em ℚ
  - A multiplicação em ℚ
  - O inverso multiplicativo e a divisão
prerequisites:
  - fundamentos-aritmetica-06
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.05.07
  - NUM.06.12
  - NUM.06.13
  - NUM.06.14
  - NUM.06.15
  - NUM.06.16
---
## Adição e subtração em ℚ

Um depósito recebe $\frac12$ de uma caixa pela manhã e $\frac13$ à tarde. Poderíamos pensar em somar os numeradores e os denominadores separadamente, obtendo $\frac25$. Esse resultado é menor que a primeira parcela. Há ainda outra dificuldade. Trocar apenas $\frac12$ por $\frac24$ daria $\frac37$. Ora, $2\cdot7\ne3\cdot5$. Assim, essa maneira de somar levaria a resultados diferentes para os mesmos números.

Uma operação é **bem definida** quando trocar os registros por outros equivalentes preserva o valor da saída. Para construir a soma, divida a caixa em seis partes iguais. Recebemos três dessas partes e depois mais duas. A resposta é $\frac56$.

Em geral, use $b,d\ne0$. Com a mesma escala $bd$, os registros passam a $(ad,bd)$ e $(bc,bd)$. Somamos as contagens nessa escala.

**Definição 1.** Dados os racionais $a/b$ e $c/d$, chamamos *soma* desses números ao racional dado por

$$
\frac ab+\frac cd:=\frac{ad+bc}{bd}.
$$

O sinal $:=$ indica que a igualdade serve de definição. Mostremos que a soma independe das representações escolhidas. Troque $(a,b)$ por $(u,v)$ com $av=bu$. O teste de igualdade dos resultados exige

$$
(ad+bc)vd=(ud+vc)bd.
$$

Distribua. As parcelas com $c$ são iguais, pois $bcvd=vcbd$. Restam $avdd$ e $ubdd$, iguais por hipótese. O segundo argumento pode ser trocado da mesma forma, pois inverter os dois argumentos preserva a fórmula pela comutatividade em $\mathbb Z$.

Em particular, para $m\ne0$,

$$
\frac um+\frac vm=\frac{um+mv}{mm}=\frac{u+v}{m}.
$$

A última igualdade decorre da equivalência entre os pares, uma vez que se retirou o fator comum $m$. Segue-se que o oposto de $u/m$ é $(-u)/m$. De fato, a soma de ambos é $0/m=0$. Subtrair um racional de outro consiste em adicionar ao primeiro o oposto do segundo.

A mesma redução à escala comum justifica a associatividade. Escreva os três números como $u/m$, $v/m$ e $w/m$, tomando, por exemplo, o produto dos denominadores como $m$. Os dois agrupamentos da soma dão $[(u+v)+w]/m$ e $[u+(v+w)]/m$. São iguais pela associatividade em $\mathbb Z$. Adicionar $0/m$ conserva o numerador. Em particular, para denominadores iguais a 1 recuperamos a soma usual de inteiros.

## A multiplicação em ℚ

Divida um retângulo de área 1 em cinco colunas iguais e marque duas. Divida-o também em três linhas e marque uma. A interseção ocupa duas das quinze células. Assim, tomar um terço de dois quintos sugere multiplicar as contagens e os números de partes.

**Definição 2.** Sejam $a,b,c,d$ inteiros, com $b,d\ne0$. Define-se o produto de dois racionais pondo

$$
\frac ab\cdot\frac cd:=\frac{ac}{bd}.
$$

A figura motivou a regra para partes positivas. A prova algébrica inclui os sinais. Se $av=bu$ e $cs=dr$, então

$$
(ac)(vs)=(av)(cs)=(bu)(dr)=(bd)(ur).
$$

Esse é exatamente o teste de equivalência entre $(ac,bd)$ e $(ur,vs)$. O produto é bem definido. Trocar a ordem dos fatores ou reagrupar três frações só troca a ordem ou o agrupamento dos produtos inteiros nos dois campos. Portanto, valem comutatividade e associatividade.

Multiplicar por $\frac11$ deixa o registro intacto. Multiplicar $\frac ab$ por $\frac b1$ produz $\frac{ab}{b}$, equivalente a $\frac a1$, porque $ab\cdot1=b\cdot a$. Logo $\frac ab$ é de fato uma solução de $bx=a$.

**Proposição 1.** A multiplicação de racionais é distributiva em relação à adição.

*Demonstração.* Podemos escrever as duas parcelas com um denominador comum $m$. Temos, então,

$$
\frac ab\left(\frac um+\frac vm\right)=\frac{a(u+v)}{bm}=\frac{au}{bm}+\frac{av}{bm}.
$$

A segunda igualdade usa a distributividade nos inteiros e a regra da soma de frações de mesmo denominador. Os dois termos à direita são precisamente os produtos de $a/b$ pelas parcelas.

## O inverso multiplicativo e a divisão

Uma fita mede 8 metros. Quantos pedaços de meio metro cabem nela? Cada metro rende dois, portanto são 16. Tomar metade da fita daria 4 metros. A distinção é entre contar quantas vezes uma medida cabe em outra e tomar uma parte do total.

Para racionais $A$ e $B\ne0$, queremos chamar de quociente o único $x$ que satisfaz $Bx=A$. Escrever $x=A/B$ nesse ponto dá um nome à resposta. Queremos calculá-la com uma operação já construída.

O racional cujo produto por $B$ é 1 chama-se *inverso multiplicativo* de $B$ e será indicado por $B^{-1}$. Se $B=c/d\ne0$, seu inverso é $d/c$, pois $cd/(dc)=1$. Aqui o sinal $-1$ é apenas uma notação para o inverso.

**Proposição 2.** Para todo racional $A$ e todo racional $B\ne0$, a equação $Bx=A$ tem uma única solução, dada por $x=B^{-1}A$.

*Demonstração.* Se $Bx=A$, então

$$
B^{-1}A=B^{-1}(Bx)=(B^{-1}B)x=1x=x.
$$

Assim, uma solução, caso exista, só pode ser $B^{-1}A$. Para verificar a existência, faça a conta no outro sentido. Temos $B(B^{-1}A)=(BB^{-1})A=A$. Pela comutatividade, podemos também escrever $x=AB^{-1}$. Portanto, para $b,c,d\ne0$,

$$
\frac ab\div\frac cd=\frac ab\cdot\frac dc.
$$

O denominador $b$ e o denominador $d$ já precisavam ser não nulos para escrever as frações. Exigir $c\ne0$ impede que o divisor seja zero. O numerador $a$, por sua vez, pode ser zero.

Para comparar produtos de racionais, escreva $u/m<v/m$ com $m>0$. Multiplicando ambos por $p/q$ com $q>0$, obtemos $pu/(qm)$ e $pv/(qm)$. A ordem se conserva se $p>0$ e se inverte se $p<0$, pela regra já provada nos inteiros. Isso permite conferir, por exemplo, por que dividir um número positivo por meio o faz aumentar.

**Exemplo.** Consideremos $A=7/20$ e $B=17/6$. O multiplicador que transforma $17/6$ em 1 é $6/17$. Multiplicar os dois membros da equação por esse número força

$$
x=\frac6{17}\cdot\frac7{20}=\frac{42}{340}=\frac{21}{170}.
$$

Agora confira na direção oposta. Ao multiplicar $21/170$ por $17/6$, obtemos $357/1020$, equivalente a $7/20$, pois $357\cdot20=1020\cdot7$. Encontramos um candidato necessário e verificamos que funciona.

:::tente
Um programa recebe a operação $(3/5-1/4)\div(7/3+1/2)$. Antes de fazer a divisão, como verificar se as duas somas de frações foram reduzidas à escala correta? Calcule o resultado exato.
:::resposta
Na primeira expressão, um quinto contém quatro vigésimos e um quarto contém cinco. Portanto $3/5-1/4=12/20-5/20=7/20$. Na segunda, cada terço contém dois sextos e cada meio contém três. Logo $7/3+1/2=14/6+3/6=17/6$. Essas são as duas frações do exemplo anterior. Multiplicando $7/20$ pelo inverso $6/17$, chegamos a $21/170$.
:::

## O que faz dos racionais um corpo

O cálculo $3x=2$ até tem sentido nos inteiros, mas não tem solução inteira. Nos racionais basta multiplicar por $1/3$. O que tornou a conta possível é uma propriedade da multiplicação. Cada racional diferente de zero tem outro racional que, multiplicado por ele, dá 1.

Quando precisamos repetir argumentos em muitos conjuntos, convém reunir as hipóteses exatas. Um **corpo** é um conjunto $K$ com duas operações internas, soma e produto, e elementos distintos $0,1$, com as seguintes leis para quaisquer $x,y,z\in K$.

- A soma é associativa e comutativa, $x+0=x$ e cada $x$ possui oposto $-x$ com $x+(-x)=0$.
- O produto é associativo e comutativo, $x\cdot1=x$ e cada $x\ne0$ possui inverso $x^{-1}$ com $xx^{-1}=1$.
- O produto se distribui sobre a soma, $x(y+z)=xy+xz$.

“Interna” exige uma única resposta no próprio conjunto para cada par de entradas. A divisão é definida depois, para divisor não nulo. Nos racionais, a fórmula da soma se lê especialmente bem pondo três frações numa mesma escala. Se seus numeradores são $a,b,c$ e o denominador é $L$, os dois agrupamentos da soma dão $(a+b+c)/L$ pela associatividade dos inteiros. Trocar duas parcelas também preserva a contagem. Para o produto, os dois agrupamentos resultam em $abc/L^3$, e a ordem dos fatores não importa. Os neutros são $0/1$ e $1/1$, o oposto de $a/L$ é $-a/L$, e para $a\ne0$ o inverso é $L/a$. Com a distributividade verificada acima, ficam conferidas todas as leis.

### Regras que não precisam entrar na definição

Pela distributividade, $x\cdot0=x(0+0)=x\cdot0+x\cdot0$. Somar o oposto de $x\cdot0$ aos dois lados dá $x\cdot0=0$. Se $xy=0$ e $x\ne0$, multiplique pelo inverso de $x$. A associatividade reduz o primeiro lado a $y$ e o resultado anterior reduz o outro a zero. Acabamos de provar a regra do produto nulo para qualquer corpo.

O inverso, quando existe, é único. Se $xu=xv=1$, então $u=u(xv)=(ux)v=v$. O mesmo argumento, com a soma no lugar do produto e o zero no lugar de 1, prova a unicidade do oposto.

:::tente
O conjunto das frações da forma $m/2^n$, com $m$ inteiro e $n$ natural, contém 0 e 1 e é fechado para soma e produto. Verifique essas afirmações. Ele é um corpo com as operações usuais?
:::resposta
Use $n=0$ para obter os inteiros, incluindo 0 e 1. O produto dos denominadores $2^n$ e $2^k$ é $2^{n+k}$ e pode ser usado também na soma. Porém, 3 pertence ao conjunto e seu inverso não. Se $1/3=m/2^n$, teríamos $2^n=3m$, incompatível com a fatoração em primos. Falta o inverso de pelo menos um elemento não nulo.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 179–202.
