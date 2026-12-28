---
id: alg-03-fracoes-algebricas-alg-03-01
topicId: alg-03-fracoes-algebricas
title: Domínio e restrições
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Restrições que os denominadores impõem aos valores das variáveis.
status: ready
goals:
  - Determinar onde o denominador se anula
  - Explicar por que uma simplificação pode alterar o domínio aparente
prerequisites:
tags:
  - alg-03-01
canonicalIds:
  - ALG.03.01
---
A fração $A/B$ procura o único número $q$ tal que $Bq=A$. Quando $B=0$ e $A\ne0$, nenhum número serve. Se também $A=0$, todos servem. Em ambos os casos falta um quociente único.

Para polinômios reais $P,Q$, o domínio real de $P(x)/Q(x)$ consiste nos valores em que $Q(x)\ne0$.

## Domínio antes da simplificação

Em $\frac{x-3}{x^2-9}$, fatoramos o denominador em $(x-3)(x+3)$. Ele se anula para $x=3$ ou $x=-3$. Nos demais pontos a fração vale $1/(x+3)$. Em $x=3$, esta última fórmula daria $1/6$, mas a expressão original continha $0/0$.

Um zero do numerador sozinho é permitido. Por exemplo, em $(x-1)/(x+1)$, o valor $x=1$ dá $0/2=0$.

## Uma fração pode valer zero?

Resolva $(2x-6)/(x^2-5x+6)=0$. Fatorando o denominador, obtemos $(x-2)(x-3)$. As entradas 2 e 3 estão proibidas. Para que um quociente definido valha zero, multiplicá-lo pelo denominador deve devolver um numerador igual a zero. Por isso procuramos a solução de $2x-6=0$.

Há um só candidato, $x=3$. Essa entrada foi excluída no início. Concluímos que a fração nunca vale zero, embora seu numerador se anule em um ponto. Para conferir por outra via, cancele o fator $x-3$ onde isso é permitido. Restará $2/(x-2)$, com numerador constantemente igual a 2.

## Como o conjunto de partida interfere

O denominador $x^2+1$ é positivo para todo real, pois $x^2\ge0$. Assim $1/(x^2+1)$ está definida em toda a reta. Já $1/(x^2-2)$ exclui as duas entradas reais $\sqrt2$ e $-\sqrt2$. Se a pergunta se limitar a entradas inteiras, não haverá nenhuma exclusão a fazer nesse último exemplo.

Com duas letras, o domínio pode excluir uma linha inteira de pares. Em $1/(x-y)$ precisamos de $x\ne y$. Os pares $(0,0)$ e $(3,3)$ ficam de fora, ao passo que $(0,3)$ é permitido. A restrição recai sobre a diferença, não sobre cada coordenada isolada.

:::tente
É verdade que $0/(x-4)$ representa a função constante zero definida em todos os reais?
:::resposta
Em cada entrada permitida a saída vale zero. Falta, porém, a entrada 4. A constante definida em todos os reais e a fração têm domínios distintos.
:::
