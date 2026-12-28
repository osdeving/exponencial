---
id: set-02-teoria-elementar-dos-conjuntos-set-02-07
topicId: set-02-teoria-elementar-dos-conjuntos
title: União
difficulty: Médio
estimatedMinutes: 13
order: 7
summary: Reunir elementos sem contar duas vezes os que se repetem.
status: ready
goals:
  - Reunir elementos sem contar duas vezes os que se repetem
prerequisites:
tags:
  - set-02-07
canonicalIds:
  - SET.02.07
---
# União

$A\cup B$ contém os objetos que pertencem a $A$, a $B$ ou a ambos. Como a ordem do “ou” não afeta a resposta, $A\cup B=B\cup A$. Pelo mesmo motivo, $A\cup A=A$.

## Exemplo resolvido

Para $A=\{1,3,5\}$ e $B=\{3,4\}$, copie primeiro as entradas de $A$. Ao percorrer $B$, o 3 já consta e só entra o 4. A união é $\{1,3,4,5\}$.

Em intervalos reais, $[0,1)\cup(1,2]$ deixa uma lacuna. O ponto 1 foi excluído nas duas partes.

## Combinar listas de presença

Três oficinas receberam, respectivamente, os participantes de números $A=\{1,3\}$, $B=\{2,3\}$ e $C=\{1,4\}$. Para enviar uma mensagem por pessoa, podemos juntar as duas primeiras listas e depois incluir a terceira. O primeiro passo dá $\{1,2,3\}$. Acrescentar $C$ traz o 4. Começando por $B$ e $C$ já obtemos os quatro números. A inclusão final de $A$ não acrescenta ninguém.

O motivo independe das listas. Um número pertence a $(A\cup B)\cup C$ quando consta de pelo menos uma das três listas. Esse é exatamente o teste de $A\cup(B\cup C)$. A propriedade chama-se **associatividade** e permite omitir os parênteses numa sequência de uniões.

## Quando uma lista pode ser dispensada

Se $A\subseteq B$, todo elemento que $A$ poderia acrescentar já está em $B$. Logo $A\cup B=B$. Também vale a volta. Se $A\cup B=B$, escolha um elemento qualquer de $A$. Ele pertence à união e, pela igualdade suposta, a $B$. Provamos que $A\subseteq B$.

Como $\varnothing\subseteq A$ e $A\subseteq U$, seguem dois casos úteis, $A\cup\varnothing=A$ e $A\cup U=U$. O primeiro explica por que podemos iniciar a reunião de muitas listas com uma lista vazia.

:::tente
Um programa aceita horários em $[8,12)$ ou $(12,18]$. Como corrigir a regra para aceitar todos os instantes de 8 a 18, incluindo o meio-dia, sem colocar o mesmo instante em dois turnos?
:::resposta
Inclua o 12 em um dos blocos apenas. Por exemplo, $[8,12)\cup[12,18]=[8,18]$. O primeiro aceita os instantes anteriores a 12 e o segundo começa exatamente às 12.
:::
