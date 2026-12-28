---
id: set-02-teoria-elementar-dos-conjuntos-set-02-08
topicId: set-02-teoria-elementar-dos-conjuntos
title: Interseção
difficulty: Médio
estimatedMinutes: 14
order: 8
summary: Impor duas condições ao mesmo elemento.
status: ready
goals:
  - Impor duas condições ao mesmo elemento
prerequisites:
tags:
  - set-02-08
canonicalIds:
  - SET.02.08
---
# Interseção

$A\cap B$ reúne os elementos comuns aos dois conjuntos. Chama-se disjunto um par de conjuntos cuja interseção é vazia. A interseção sempre está contida em cada um dos dois conjuntos.

## Exemplo resolvido

Para satisfazer $x\in[-1,4]$ e $x\in(2,7]$, o real precisa ficar acima de 2 e no máximo em 4. A resposta é $(2,4]$. O limite inferior é aberto porque uma das condições rejeita 2.

Dois intervalos que só se tocam podem ter interseção unitária. $[0,1]\cap[1,2]=\{1\}$.

## Filtros sucessivos

Uma consulta pede os números de 1 a 12 que são pares e múltiplos de 3. O primeiro filtro produz $A=\{2,4,6,8,10,12\}$. Entre esses números só 6 e 12 passam no segundo filtro. Começando pelos múltiplos de 3, $B=\{3,6,9,12\}$, e só depois exigindo paridade, obtemos os mesmos dois números.

Cada resultado precisa passar em ambos os testes. Logo $A\cap B=B\cap A$. Se incluirmos um terceiro filtro $C$, qualquer agrupamento exigirá os três testes, o que explica $(A\cap B)\cap C=A\cap(B\cap C)$.

Exigir duas vezes o mesmo teste deixa as mesmas opções, $A\cap A=A$. Todo candidato do universo já passa no teste de pertencer a $U$, portanto $A\cap U=A$. Ninguém passa no teste de pertencer ao vazio, então $A\cap\varnothing=\varnothing$.

## Distribuir uma exigência

Suponha que um arquivo deva ser pequeno ($A$) e ter formato de texto ($B$) ou de imagem ($C$), com o limite de tamanho valendo para os dois formatos. Há duas consultas possíveis,

$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C).
$$

Um arquivo aceito à esquerda é pequeno e tem pelo menos um dos formatos. No primeiro caso passa na primeira alternativa da direita, no segundo passa na segunda. Na volta, cada alternativa da direita já garante tamanho e formato. As duas inclusões dão a **lei distributiva**.

:::tente
O que muda se o programador escrever $(A\cap B)\cup C$? Construa um arquivo que distinga os dois testes.
:::resposta
Uma imagem acima do limite pertence a $C$ e não pertence a $A$. É aceita pela nova consulta e recusada pela anterior. Na nova expressão o limite vale só para o primeiro grupo.
:::
