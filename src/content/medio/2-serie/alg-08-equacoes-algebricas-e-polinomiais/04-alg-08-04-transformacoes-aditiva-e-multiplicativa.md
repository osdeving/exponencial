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
