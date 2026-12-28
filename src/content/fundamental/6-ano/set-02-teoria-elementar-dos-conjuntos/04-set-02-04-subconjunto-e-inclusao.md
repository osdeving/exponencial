---
id: set-02-teoria-elementar-dos-conjuntos-set-02-04
topicId: set-02-teoria-elementar-dos-conjuntos
title: Subconjunto e inclusão
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Verificar uma inclusão elemento por elemento.
status: ready
goals:
  - Verificar uma inclusão elemento por elemento
prerequisites:
tags:
  - set-02-04
canonicalIds:
  - SET.02.04
---
# Subconjunto e inclusão

Dizemos que $A\subseteq B$ quando cada elemento de $A$ também pertence a $B$. Admite-se igualdade. Para exigir inclusão própria, escrevemos $A\subsetneq B$.

Uma prova de inclusão começa com um elemento arbitrário de $A$ e termina mostrando que ele está em $B$.

## Exemplo resolvido

Se $A$ é o conjunto dos múltiplos inteiros de 6 e $B$ o dos múltiplos inteiros de 3, todo $a\in A$ tem a forma $6k=3(2k)$. Logo $A\subseteq B$. O número 3 mostra que a inclusão é própria.

Para refutar $A\subseteq B$, é preciso achar um elemento de $A$ fora de $B$. Um elemento de $B$ fora de $A$ refuta a inclusão inversa.

## O conjunto de todas as escolhas

Se há dois recursos disponíveis, $a$ e $b$, uma configuração pode usar nenhum deles, apenas um ou os dois. Cada configuração é um subconjunto de $S=\{a,b\}$. A coleção de todos os subconjuntos chama-se **conjunto das partes** e se escreve

$$
\mathcal P(S)=\{\varnothing,\{a\},\{b\},\{a,b\}\}.
$$

Aqui $\varnothing$ representa a escolha de nenhum recurso. Para acrescentar um terceiro recurso $c$, faça uma cópia de cada configuração e inclua $c$ nessa cópia. As antigas continuam disponíveis. Toda configuração nova que contém $c$ surgiu de uma única antiga, a que obtemos retirando $c$. Assim o total dobra a cada recurso.

Sem recurso algum só havia a escolha vazia. Após $n$ duplicações há $2^n$ escolhas. Isso também explica por que um conjunto de $n$ elementos tem $2^n-1$ subconjuntos próprios. Só precisamos excluir o próprio conjunto.

## Propriedades da inclusão

Todo conjunto está contido em si mesmo, pois qualquer de seus elementos já satisfaz a exigência. E se $A\subseteq B$ e $B\subseteq C$, escolher $x\in A$ nos dá primeiro $x\in B$ e depois $x\in C$. Portanto $A\subseteq C$. Essa passagem chama-se transitividade. É legítima para inclusão, mesmo que a leitura parecida com a de pertinência induza confusão.

:::tente
Quantos subconjuntos de $\{a,b,c,d\}$ contêm $a$ e não contêm $d$? Enumere-os e explique a contagem pelas escolhas livres.
:::resposta
A presença de $a$ e a ausência de $d$ estão decididas. Para $b$ e $c$ restam duas escolhas por elemento. Os quatro resultados são $\{a\}$, $\{a,b\}$, $\{a,c\}$ e $\{a,b,c\}$.
:::
