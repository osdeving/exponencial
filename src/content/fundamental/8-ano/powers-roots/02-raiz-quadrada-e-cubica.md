---
id: roots-square
topicId: powers-roots
title: Radiciação, Propriedades e Extração
difficulty: Médio
estimatedMinutes: 30
order: 2
summary: Consolida definição de radical, propriedades, operações e extração de raízes.
status: ready
goals:
  - Relacionar potência e raiz
  - Simplificar radicais e operar com segurança
  - Extrair raízes e estimar erros
prerequisites:
tags:
canonicalIds:
  - NUM.11.06
  - NUM.11.10
  - NUM.11.01
  - NUM.11.02
  - NUM.11.03
  - NUM.11.04
  - NUM.11.05
---
## O lado de um quadrado

Um quadrado tem área 36. Procuramos o comprimento não negativo cujo quadrado é 36. O número $-6$ também resolve $x^2=36$, mas não é a medida de um lado. Assim, $\sqrt{36}=6$ e, para qualquer real $x$, $\sqrt{x^2}=\lvert x\rvert$.

## O índice e o sinal

Para um inteiro $n\ge2$, a raiz $\sqrt[n]{A}$ elevada a $n$ deve dar $A$. Se $n$ é par, só admitimos $A\ge0$ nos reais e escolhemos a raiz não negativa. Se é ímpar, o radicando pode ser negativo. Por exemplo, $\sqrt[3]{-8}=-2$.

Dois números não negativos distintos não podem servir. Se $0\le u<v$, então $v^n-u^n=(v-u)(v^{n-1}+v^{n-2}u+\cdots+u^{n-1})>0$. Para índice ímpar o caso negativo se reduz a este pela troca de sinal. A existência das raízes reais positivas usa a completude da reta real, discutida na aula de fundamentos sobre raízes.

## Produto e quociente

Para $a,b\ge0$, o produto $\sqrt[n]a\sqrt[n]b$ é não negativo e sua potência de ordem $n$ vale $ab$. Pela unicidade, é $\sqrt[n]{ab}$. Para $b>0$, elevar o quociente à mesma potência prova também que $\sqrt[n]{a/b}=\sqrt[n]a/\sqrt[n]b$.

A condição do produto importa. $\sqrt{(-4)(-9)}$ está definida nos reais, mas as raízes isoladas não estão. Outra cautela é o sinal de um fator que passa para dentro de uma raiz par. $-3\sqrt2$ não pode virar $\sqrt{18}$, pois a segunda expressão é positiva.

## Extrair fatores e agrupar termos

Para $a>0$, escrevemos $a^{m/n}=\sqrt[n]{a^m}$, com $m$ inteiro e $n$ positivo. Separe grupos completos de $n$ fatores. Por exemplo, $\sqrt[3]{54}=\sqrt[3]{27\cdot2}=3\sqrt[3]2$.

Para calcular $\sqrt{72}-\sqrt8$, tire os quadrados perfeitos. Resultam $6\sqrt2-2\sqrt2=(6-2)\sqrt2=4\sqrt2$. A última passagem é distributividade. A simplificação não vale para uma soma dentro da raiz. $\sqrt{9+16}=5$, ao passo que $3+4=7$.

## Racionalizar uma fração

O denominador radical é válido. Às vezes convém trocá-lo por um racional para comparar ou somar parcelas. Multiplique o quociente por uma expressão de valor 1.

$$
\frac3{\sqrt2}=\frac{3\sqrt2}2,\qquad
\frac1{3-\sqrt5}=\frac{3+\sqrt5}{9-5}.
$$

No segundo exemplo usamos o conjugado. O produto $(u-v)(u+v)=u^2-v^2$ cancela os termos cruzados. Confira se o conjugado também é diferente de zero.

Para raízes cúbicas, o fator útil precisa completar um cubo. Em $1/\sqrt[3]2$, o denominador tem apenas um fator 2 sob o radical. Faltam dois. Multiplicamos a fração por $\sqrt[3]4/\sqrt[3]4$, obtendo $\sqrt[3]4/\sqrt[3]8=\sqrt[3]4/2$. A escolha depende do índice da raiz.

## Distância e módulo

O módulo de um real é sua distância a zero. Se $x\ge0$, essa distância é $x$. Se $x<0$, é $-x$. A distância de $a$ a $b$ é $\lvert a-b\rvert$, pois subtrair $b$ de todas as coordenadas põe o segundo ponto na origem sem alterar as distâncias.

Assim $\lvert x-3\rvert<2$ pede os pontos a menos de 2 unidades de 3. As extremidades são 1 e 5, excluídas. Algebricamente, $-2<x-3<2$ equivale a $1<x<5$ ao somar 3 nos três membros.

## Por que um expoente pode ser uma fração?

Se a regra $a^u a^v=a^{u+v}$ continuar a valer para expoentes fracionários, multiplicar $9^{1/2}$ por si mesmo terá de produzir $9^1=9$. A escolha positiva é $9^{1/2}=3$. Da mesma forma, três fatores iguais a $8^{2/3}$ devem produzir $8^2=64$. Cada fator vale 4.

Para $a>0$, essa definição independe da escrita da fração. Se $m/n=p/q$, com $n,q$ inteiros positivos, então $mq=pn$. Elevando $\sqrt[n]{a^m}$ e $\sqrt[q]{a^p}$ à potência $nq$, obtemos $a^{mq}$ e $a^{pn}$, que são iguais. Como os dois números de partida são positivos, a unicidade da raiz garante que também são iguais.

:::tente
Que problema surgiria ao calcular $(-8)^{1/3}$ e $(-8)^{2/6}$ pela regra de elevar ao numerador e extrair a raiz indicada pelo denominador?
:::resposta
A primeira escrita daria $\sqrt[3]{-8}=-2$ e a segunda, $\sqrt[6]{64}=2$. O expoente é o mesmo. Essa ambiguidade explica a restrição a bases positivas na definição geral usada aqui. A raiz cúbica real de $-8$ continua perfeitamente definida.
:::
