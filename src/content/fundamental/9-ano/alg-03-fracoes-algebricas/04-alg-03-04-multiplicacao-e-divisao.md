---
id: alg-03-fracoes-algebricas-alg-03-04
topicId: alg-03-fracoes-algebricas
title: Multiplicação e divisão
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: Produto, divisão e valores proibidos pelo inverso da segunda fração.
status: ready
goals:
  - Identificar as entradas que anulam o divisor
  - Reduzir o produto pelo inverso sem perder restrições
prerequisites:
tags:
  - alg-03-04
canonicalIds:
  - ALG.03.04
---
O produto de $A/B$ e $C/D$, com $B,D\ne0$, é $AC/(BD)$. De fato, multiplicar o produto por $BD$ devolve $AC$. Para dividir por $C/D$, exige-se ainda $C\ne0$, pois seu inverso $D/C$ precisa existir. Multiplicar por esse inverso desfaz a multiplicação pelo divisor.

## A restrição que desaparece da escrita

Em $\frac{x}{x-2}\div\frac{x+1}{x-2}$, exclua primeiro $x=2$. Exclua também $x=-1$, que anularia o divisor. Inverta apenas a segunda fração. O produto $\frac{x}{x-2}\cdot\frac{x-2}{x+1}$ dá $\frac{x}{x+1}$ no domínio indicado.

Em $x=2$, o resultado simplificado teria valor $2/3$, embora as duas frações de partida sejam indefinidas. Em $x=0$, o dividendo é zero e a divisão é válida.

## As entradas proibidas dependem da operação

Compare a multiplicação e a divisão das mesmas frações

$$
A=\frac{x^2-1}{x+2},\qquad B=\frac{x-1}{x+2}.
$$

Para formar o produto, a única proibição é $x=-2$. Fatorando $x^2-1$ obtemos

$$
AB=\frac{(x-1)^2(x+1)}{(x+2)^2}.
$$

Em $x=1$ o produto vale zero. Já para formar o quociente $A/B$ é preciso retirar essa entrada porque $B=0$. Em todas as demais entradas permitidas,

$$
\frac AB=\frac{(x-1)(x+1)}{x+2}\cdot\frac{x+2}{x-1}=x+1.
$$

Podemos conferir sem repetir as simplificações. Multiplique $x+1$ pelo divisor $B$. O resultado é $(x+1)(x-1)/(x+2)$, justamente $A$. Essa conferência testa a propriedade que define o quociente.

Em $x=1$, a identidade $(x+1)B=A$ também vale, mas nesse caso ela diz apenas $2\cdot0=0$. Qualquer número no lugar de 2 produziria a mesma igualdade. É a unicidade que se perde.

## Por que só o divisor é invertido

Chame o quociente procurado de $q$. A frase “dividir $A$ por $B$” pede a solução de $qB=A$. Se $B=C/D$ é uma fração não nula, multiplicar os dois membros por $D/C$ deixa $q$ sozinho à esquerda. À direita aparece $A\cdot D/C$. O dividendo permanece como estava porque a operação desfeita foi a multiplicação por $B$.

:::tente
Para $A=(x^2-1)/(x+2)$ e $B=(x-1)/(x+2)$, calcule $A/B$ em $x=-1$. Nessa mesma entrada, o quociente $B/A$ existe?
:::resposta
Temos $A=0$ e $B=-2$. Logo $A/B=0$. Na ordem inversa teríamos de dividir por zero, operação indefinida.
:::
