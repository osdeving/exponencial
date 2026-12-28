---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-04
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Transformações aditiva e multiplicativa
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: Como transportar raízes por translação ou mudança de escala.
status: ready
goals:
  - Obter a mudança inversa da variável
  - Construir polinômios com raízes deslocadas ou multiplicadas
prerequisites:
tags:
  - alg-08-04
canonicalIds:
  - ALG.08.04
---
Se $P(r)=0$ e queremos que a nova raiz seja $r+3$, precisamos de uma expressão que devolva $r$ ao receber $r+3$. É $x-3$. Por isso $Q(x)=P(x-3)$ desloca as raízes três unidades à direita.

Em geral, para obter raízes $ar+b$ com $a\ne0$, use $Q(x)=P((x-b)/a)$. De $Q(x)=0$ segue que $(x-b)/a$ é raiz de $P$. A recíproca vem por substituição. Assim nenhuma raiz é perdida.

## O sinal da mudança de variável

Parta de $P(t)=t^2-3t+2$, com raízes $1$ e $2$. Desejamos as raízes $2t+1$. Faça $t=(x-1)/2$. Multiplique a nova equação por $4$ para eliminar denominadores. Resulta $(x-1)^2-6(x-1)+8=0$, ou $x^2-8x+15=0$, cujas raízes são $3$ e $5$.

Substituir $P(t)$ por $2P(t)$ multiplica as saídas, preservando os zeros. Para dobrar as raízes é preciso alterar a entrada.

## Usar uma translação para simplificar a conta

Parta de $x^3+6x^2+11x+6=0$. Podemos fazer desaparecer o termo de segundo grau pela escolha de uma nova origem. Escreva $x=y+h$. No cubo de $y+h$, a parcela de segundo grau é $3hy^2$. Já em $6(y+h)^2$ ela é $6y^2$. Os demais termos não contribuem com quadrados.

O novo coeficiente é $3h+6$. Para anulá-lo, tome $h=-2$. Substituindo $x=y-2$, as parcelas ficam

$$
\begin{aligned}
(y-2)^3&=y^3-6y^2+12y-8,\\
6(y-2)^2&=6y^2-24y+24,\\
11(y-2)+6&=11y-16.
\end{aligned}
$$

A soma é $y^3-y$, pois também se anularam os termos constantes. Segue que $y(y-1)(y+1)=0$. Para $y=0,1,-1$, a volta $x=y-2$ fornece respectivamente $-2,-1,-3$.

Na cúbica geral $ax^3+bx^2+cx+d$, com $a\ne0$, o mesmo cálculo produz $3ah+b$ como coeficiente de $y^2$. A escolha $h=-b/(3a)$ sempre elimina o quadrado. O cancelamento do termo constante, porém, depende dos dados particulares do exemplo.

Como conferência, $(x+1)(x+2)(x+3)=(x^2+4x+3)(x+2)$. Distribuindo o produto, recuperamos os quatro coeficientes da equação original.

:::tente
Se as únicas raízes reais de $P$ são $2$ e $5$, quais são as raízes reais de $Q(x)=P(3-2x)$?
:::resposta
O argumento $3-2x$ precisa valer $2$ ou $5$. Resolvendo essas duas equações, obtemos $x=1/2$ e $x=-1$. Substituí-los no argumento recupera as raízes antigas.
:::
