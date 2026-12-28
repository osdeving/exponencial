---
id: set-03-relacoes-e-correspondencias-set-03-01
topicId: set-03-relacoes-e-correspondencias
title: Pares ordenados
difficulty: Médio
estimatedMinutes: 13
order: 1
summary: Usar a igualdade de pares para determinar coordenadas.
status: ready
goals:
  - Usar a igualdade de pares para determinar coordenadas
prerequisites:
tags:
  - set-03-01
canonicalIds:
  - SET.03.01
---
# Pares ordenados

Um endereço formado por andar e sala distingue $(2,5)$ de $(5,2)$. A igualdade $(a,b)=(c,d)$ exige $a=c$ e $b=d$. Cada posição tem uma função determinada e a repetição é permitida.

## Exemplo resolvido

Se $(x+1,2y)=(4,10)$, comparamos as primeiras entradas, $x+1=4$. Subtraindo 1, vem $x=3$. Pelas segundas, $2y=10$ e $y=5$. A substituição recupera $(4,10)$.

A igualdade $\{2,5\}=\{5,2\}$ é verdadeira para conjuntos. Trocar parênteses por chaves perde informação.

## Inverter uma coordenada de cada vez

Um robô num piso quadriculado começa no ponto $(2,1)$. Um passo para a direita soma 1 à primeira coordenada e um passo para cima soma 1 à segunda. Depois de três passos à direita e dois para cima, ele chega a $(5,3)$. Trocar a ordem em que faz esses dois deslocamentos conserva o destino, pois cada comando atua em uma coordenada distinta. Trocar a ordem das coordenadas do destino o levaria a $(3,5)$.

Se a posição inicial fosse desconhecida, poderíamos escrever $(x+3,y+2)=(5,3)$. A igualdade de pares dá duas condições simultâneas. Para recuperar o ponto inicial, subtraímos 3 da primeira coordenada e 2 da segunda. A substituição de $(2,1)$ confirma a chegada.

## Letras repetidas impõem restrições

Em $(t,t+1)=(4,8)$, a primeira posição impõe $t=4$ e a segunda impõe $t=7$. Cada equação tem solução isoladamente. Juntas, não têm nenhuma. Numa tabela de pares produzidos pela regra $(t,t+1)$, a segunda entrada precisa superar a primeira em exatamente uma unidade.

O mesmo raciocínio decide quando trocar a ordem não tem efeito. A igualdade $(a,b)=(b,a)$ exige $a=b$ na primeira posição e repete a mesma exigência na segunda. No plano, os pares que resistem à troca são os pontos da reta $y=x$.

:::tente
É possível ter $(2t-1,t+3)=(u,u)$? Determine o ponto e depois substitua nas duas posições.
:::resposta
As duas coordenadas precisam valer $u$. Igualando-as, $2t-1=t+3$. Subtrair $t$ e somar 1 dá $t=4$. As duas expressões valem 7, logo $u=7$ e o ponto procurado é $(7,7)$.
:::
