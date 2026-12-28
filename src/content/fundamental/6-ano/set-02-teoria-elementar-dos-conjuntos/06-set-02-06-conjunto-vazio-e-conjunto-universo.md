---
id: set-02-teoria-elementar-dos-conjuntos-set-02-06
topicId: set-02-teoria-elementar-dos-conjuntos
title: Conjunto vazio e conjunto universo
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Identificar o conjunto vazio e fixar o universo.
status: ready
goals:
  - Identificar o conjunto vazio e fixar o universo
prerequisites:
tags:
  - set-02-06
canonicalIds:
  - SET.02.06
---
# Conjunto vazio e conjunto universo

O conjunto sem elementos é o vazio, escrito $\varnothing$. Se houvesse dois conjuntos vazios, nada pertenceria exclusivamente a um deles. Pela igualdade de conjuntos, seriam o mesmo.

O universo $U$ delimita quais objetos estão em discussão. Uma condição pode não ter solução num universo e ter em outro.

## Exemplo resolvido

A equação $2x=1$ equivale a $x=1/2$. Em $\mathbb Z$ o conjunto solução é vazio. Em $\mathbb Q$ é $\{1/2\}$. A equação permaneceu a mesma.

$\varnothing$ é subconjunto de todo conjunto, pois não há elemento seu que possa violar a inclusão. Já $\{\varnothing\}$ tem um elemento.

## Zero resultados ou um resultado vazio

Uma pesquisa num catálogo devolveu $\varnothing$. Outra devolveu $\{\varnothing\}$. Imagine que a pesquisa procure pastas e que identifiquemos cada pasta pelo conjunto de arquivos que contém. A primeira procura não encontrou pasta alguma. A segunda encontrou uma pasta sem arquivos. No primeiro resultado não há o que abrir. No segundo podemos abrir a única pasta encontrada.

Essa diferença esclarece duas perguntas sobre o vazio. Para qualquer conjunto $A$, temos $\varnothing\subseteq A$. Para afirmar $\varnothing\in A$, precisamos examinar as entradas de $A$. Se $A=\{1,2\}$, a segunda afirmação é falsa. Se $A=\{\varnothing,2\}$, é verdadeira.

## Uma condição sem candidatos

A frase “todos os arquivos desta pasta têm menos de dez páginas” poderia ser falsa apenas se houvesse um arquivo ali com dez páginas ou mais. Numa pasta vazia não existe tal arquivo. A frase universal é verdadeira nesse caso, embora a afirmação “há um arquivo com menos de dez páginas” seja falsa. A essa situação se dá o nome de **verdade por vacuidade**.

O mesmo raciocínio explica a inclusão do vazio. Um contraexemplo a $\varnothing\subseteq A$ precisaria, antes de qualquer outra coisa, ser um elemento do vazio.

:::tente
Liste todos os subconjuntos de $\varnothing$ e de $\{\varnothing\}$. Escreva o conjunto das partes de cada um.
:::resposta
Sem elementos para escolher, a única opção é o próprio vazio, portanto $\mathcal P(\varnothing)=\{\varnothing\}$. No segundo caso podemos escolher ou recusar o único elemento. Obtemos $\mathcal P(\{\varnothing\})=\{\varnothing,\{\varnothing\}\}$.
:::
