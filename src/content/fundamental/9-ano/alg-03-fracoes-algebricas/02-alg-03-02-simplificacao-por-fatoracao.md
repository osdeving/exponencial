---
id: alg-03-fracoes-algebricas-alg-03-02
topicId: alg-03-fracoes-algebricas
title: Simplificação por fatoração
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Cancelamento de fatores com conservação do domínio da expressão original.
status: ready
goals:
  - Cancelar fatores sem cancelar parcelas
  - Conservar as restrições originais ao reduzir a fração
prerequisites:
tags:
  - alg-03-02
canonicalIds:
  - ALG.03.02
---
Simplificar $12/18$ dividindo ambos os termos por $6$ funciona porque $6/6=1$. Pelo mesmo motivo, $\frac{AC}{BC}=\frac AB$ para $B\ne0$ e $C\ne0$. O fator cancelado deve multiplicar o numerador e o denominador por inteiro.

## Uma diferença no denominador

Em $\frac{x^2-4}{2-x}$, a restrição é $x\ne2$. Escreva $(x-2)(x+2)$ no numerador e $-(x-2)$ no denominador. O fator comum vale algo diferente de zero em todo o domínio, de modo que resta $-(x+2)$.

Para $x=1$, a fração inicial vale $-3$. O sinal negativo é indispensável.

Em $\frac{x+5}{x}$ o $x$ do numerador é uma parcela. Dividindo cada parcela por $x$, chega-se a $1+5/x$, que em $x=5$ vale $2$.

## Um numerador com três parcelas

Em $(x^2+5x+6)/(x^2+4x+4)$ não se vê imediatamente o que cancelar. Comece pelo denominador. Ele é o quadrado de $x+2$ e só se anula em $-2$. Procure agora duas parcelas que somem 5 e tenham produto 6. São 2 e 3, de modo que o numerador é $(x+2)(x+3)$.

$$
\frac{(x+2)(x+3)}{(x+2)(x+2)}
=\frac{x+3}{x+2},\qquad x\ne-2.
$$

A cópia de $x+2$ do numerador permite retirar uma das duas cópias do denominador. A outra precisa permanecer. Se retirássemos ambas, o resultado em $x=0$ passaria de $6/4$ para 3.

Há um teste útil para saber se vale a pena procurar o fator $x+2$ num polinômio. Se esse fator existir, ao substituir $x=-2$ teremos obrigatoriamente zero. Por exemplo, em $x^2+5x+7$ a substituição dá $4-10+7=1$. Logo esse numerador não admite o cancelamento anterior.

## Simplificação e igualdade de frações

Em $(x^2-1)/(x-1)=3$, registre $x\ne1$ e cancele o fator comum. Sobra $x+1=3$, logo $x=2$. Se o segundo membro fosse $2$, a forma reduzida sugeriria $x=1$. A restrição registrada antes da conta nos obriga a concluir que essa segunda equação não tem solução.

:::tente
Reduza $(4-x^2)/(x^2+4x+4)$ e confira a resposta em $x=1$.
:::resposta
Escreva $4-x^2=(2-x)(2+x)$. Para $x\ne-2$, a fração vale $(2-x)/(2+x)$. Em 1 obtemos $1/3$, exatamente o valor de $(4-1)/(1+4+4)$.
:::
