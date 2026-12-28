---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-07
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Agrupamento
difficulty: Médio
estimatedMinutes: 12
order: 7
summary: Duas aplicações sucessivas da distributividade para formar um fator comum.
status: ready
goals:
  - Reordenar parcelas para formar binômios iguais
  - Escolher o sinal do fator externo e conferir o termo constante
prerequisites:
tags:
  - alg-02-07
canonicalIds:
  - ALG.02.07
---
Não há um fator literal em todas as parcelas de $ax+ay+bx+by$. Entretanto, os dois primeiros termos têm $a$ em comum e os outros dois têm $b$. Obtemos $a(x+y)+b(x+y)$. Agora o próprio binômio $x+y$ é um fator comum. O produto final é $(a+b)(x+y)$.

## O sinal que permite agrupar

Em $x^3-2x^2-3x+6$, o primeiro par dá $x^2(x-2)$. Para reproduzir $(x-2)$ no segundo par, retire $-3$. Resulta $x^2(x-2)-3(x-2)=(x^2-3)(x-2)$.

Se a última parcela fosse $5$, sobraria $-1$ fora desse produto. Conferir o termo constante detecta o erro antes de abrir todos os parênteses.

## Como descobrir os grupos

Queremos fatorar $6x^2+10+15x+4x$. Os dois primeiros termos permitem retirar 2, mas o par $15x+4x$ dá $19x$. Os parênteses que faltam não aparecem. Isso não encerra a tentativa. Como a ordem dos termos de uma soma pode mudar, aproximemos os termos que contêm fatores comuns maiores.

Juntando $6x^2$ com $15x$, podemos retirar $3x$. Sobram $2x+5$. Para que o agrupamento dê certo, os termos $4x$ e $10$ devem ser o produto de $2x+5$ por um mesmo número. Da primeira parcela, $4x=2\cdot2x$, suspeitamos que esse número seja 2. A parcela constante confirma, pois $10=2\cdot5$.

$$
\begin{aligned}
6x^2+15x+4x+10
&=3x(2x+5)+2(2x+5)\\
&=(3x+2)(2x+5).
\end{aligned}
$$

Agora comece por $6x^2+4x$. Sai $2x$ e fica $3x+2$. O par restante é $15x+10=5(3x+2)$. Chegamos aos mesmos fatores na ordem contrária.

Isso também explica por que às vezes repartimos um termo. Se a expressão original fosse $6x^2+19x+10$, decompor $19x$ em $15x+4x$ criaria justamente os quatro termos acima. O valor da expressão continua o mesmo para toda entrada.

## Mudar a ordem das parcelas

Em $x^2+3y+3x+xy$, agrupe o primeiro termo com o terceiro e deixe os outros dois para o segundo grupo. A soma passa a $x(x+3)+y(3+x)$. A comutatividade da adição permite escrever os dois parênteses na mesma ordem. Surge então $(x+y)(x+3)$. Essa mudança de ordem é permitida porque preservamos o sinal de cada parcela.

:::tente
Complete $2x^2+3x+4x+c$ de modo que os dois primeiros e os dois últimos termos, agrupados, revelem o mesmo binômio. Como verificar o valor encontrado?
:::resposta
Os dois primeiros termos dão $x(2x+3)$. Para obter $4x$ precisamos de $2(2x+3)$ no segundo par. Logo $c=6$. Expandir $(x+2)(2x+3)$ recupera as quatro parcelas.
:::
