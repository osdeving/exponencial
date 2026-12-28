---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 09d948f6bab0dbd16a5432256a76716419e5fc26a42379a3c78423c635b2ee52
id: fundamentos-aritmetica-07
topicId: fundamentos-aritmetica
title: Operações com frações e inversos
difficulty: Médio
estimatedMinutes: 30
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

**Exemplo.** Consideremos $A=7/20$ e $B=17/6$. O multiplicador que transforma $17/6$ em 1 é $6/17$. Multiplicar os dois membros da equação por esse número força

$$
x=\frac6{17}\cdot\frac7{20}=\frac{42}{340}=\frac{21}{170}.
$$

Agora confira na direção oposta. Ao multiplicar $21/170$ por $17/6$, obtemos $357/1020$, equivalente a $7/20$, pois $357\cdot20=1020\cdot7$. Encontramos um candidato necessário e verificamos que funciona.

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 179–202.

[Abrir o caderno de investigação da aula 07](https://osdeving.github.io/matematica-zero/#caderno/7)
