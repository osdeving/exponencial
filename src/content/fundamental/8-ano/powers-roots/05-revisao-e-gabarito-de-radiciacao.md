---
id: roots-chapter-review
topicId: powers-roots
title: Revisão e Gabarito de Radiciação
difficulty: Difícil
estimatedMinutes: 26
order: 5
summary: Consolida a parte de radicais com problemas de revisão e gabarito comentado por item.
status: ready
goals:
  - Revisar simplificação, racionalização e extração
  - Resolver problemas de revisão com radicais
  - Conferir respostas no gabarito comentado
prerequisites:
  - roots-square
tags:
  - revisão
  - gabarito
  - concursos
canonicalIds:
  - NUM.11.01
  - NUM.11.02
  - NUM.11.03
  - NUM.11.04
  - NUM.11.05
  - NUM.11.07
  - NUM.11.08
---
## Uma raiz entre dois números conhecidos

Para cortar a diagonal de um quadrado de lado 1 m, precisamos de um comprimento de $\sqrt2$ metros. Uma régua graduada em décimos de metro não traz essa marca. Podemos, porém, descobrir entre quais marcas fica a diagonal comparando quadrados. Como $1{,}4^2=1{,}96$ e $1{,}5^2=2{,}25$, a diagonal passa da primeira marca e não chega à segunda.

Há uma maneira de fazer a mesma comparação sem trabalhar com vírgulas. Multiplicamos o comprimento por 10, o que multiplica o quadrado por 100. Assim $10\sqrt2=\sqrt{200}$.

Uma aproximação por falta tem duas exigências. O número escolhido não pode ultrapassar a raiz e o próximo valor da escala deve ultrapassá-la. Como $14^2=196\le200<225=15^2$, obtemos $14\le\sqrt{200}<15$. Dividir por 10 produz $1{,}4\le\sqrt2<1{,}5$. O erro de usar 1,4 é menor que um décimo.

## Qual é o maior resto?

Se $q$ é a parte inteira da raiz quadrada de um natural $N$, então $q^2\le N<(q+1)^2$. Escrevendo $N=q^2+r$ e subtraindo $q^2$, segue $0\le r<2q+1$. Como $r$ é inteiro, seu máximo é $2q$. Para a raiz cúbica, de $(q+1)^3-q^3=3q^2+3q+1$ obtemos resto máximo $3q^2+3q$.

## Quando o quadrado perde o sinal

Em $\sqrt{x+2}=x$, qualquer solução tem de cumprir $x\ge0$. Ao elevar os dois membros ao quadrado, obtemos $x^2-x-2=0$, ou $(x-2)(x+1)=0$. O valor $-1$ satisfaz esta última equação, mas a raiz principal nunca vale $-1$. Resta $x=2$ e, de fato, $\sqrt4=2$.

## Um produto que desfaz uma soma

Para achar $\sqrt{7+4\sqrt3}$, procure um quadrado $(u+v)^2=u^2+2uv+v^2$. As parcelas $4+3$ somam 7 e $2\cdot2\sqrt3=4\sqrt3$. Assim o radicando é $(2+\sqrt3)^2$ e a raiz é $2+\sqrt3$. No caso de uma diferença, use o módulo antes de resolver o sinal.

## Mais uma casa decimal

Para cercar $\sqrt2$ entre centésimos, procuramos a parte inteira de $100\sqrt2=\sqrt{20\,000}$. Temos $141^2=19\,881$ e $142^2=20\,164$. Portanto $1{,}41\le\sqrt2<1{,}42$.

Isso resolve a aproximação por falta, mas ainda resta escolher a marca mais próxima. O ponto médio entre as marcas é $1{,}415$. Como $1{,}415^2=2{,}002225>2$, a raiz está abaixo do ponto médio. O arredondamento ao centésimo mais próximo dá $1{,}41$.

:::tente
Qual é o maior inteiro cuja raiz quadrada tem parte inteira 12? Qual é o resto?
:::resposta
O próximo quadrado é $13^2=169$, portanto o inteiro procurado é 168. Subtraindo $12^2=144$, sobra 24, que coincide com o limite $2q$ para $q=12$.
:::
