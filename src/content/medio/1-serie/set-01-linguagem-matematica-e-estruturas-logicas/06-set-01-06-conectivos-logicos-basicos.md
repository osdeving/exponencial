---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-06
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Conectivos lógicos básicos
difficulty: Médio
estimatedMinutes: 18
order: 6
summary: Decidir quando uma implicação falha.
status: ready
goals:
  - Decidir quando uma implicação falha
prerequisites:
tags:
  - set-01-06
  - opcional
  - avancado
canonicalIds:
  - SET.01.06
---
# Conectivos lógicos básicos

Para afirmações $P,Q$, a conjunção $P\land Q$ exige ambas. A disjunção $P\lor Q$ admite pelo menos uma, inclusive as duas. A negação $\neg P$ troca o valor lógico.

A implicação $P\Rightarrow Q$ proíbe exatamente o caso $P$ verdadeiro e $Q$ falso. Por isso equivale a $\neg P\lor Q$. O bicondicional $P\iff Q$ exige as duas implicações.

## Exemplo resolvido

Para um inteiro $n$, tome $P$ como “4 divide $n$” e $Q$ como “2 divide $n$”. Com $n=6$, $P$ é falsa e $Q$ verdadeira. Assim, $P\Rightarrow Q$ não falha nesse teste, mas a recíproca falha.

No geral, $n=4k=2(2k)$ prova a primeira implicação.

Testar $n=8$ faria as duas condições verdadeiras e esconderia o erro da recíproca.

## Uma linha para cada combinação

Imagine uma regra de atendimento. Se uma solicitação é urgente ($P$), ela recebe resposta no dia ($Q$). Um pedido comum respondido no dia não viola a regra. Um pedido comum respondido amanhã também não. Para apontar uma violação precisamos apresentar um pedido urgente que ficou sem resposta no dia.

Cada linha abaixo registra uma possibilidade. Chamamos esse registro de **tabela-verdade**. Usamos V e F para verdadeiro e falso.

| $P$ | $Q$ | $P\land Q$ | $P\lor Q$ | $P\Rightarrow Q$ | $P\iff Q$ |
| --- | --- | --- | --- | --- | --- |
| V | V | V | V | V | V |
| V | F | F | V | F | F |
| F | V | F | V | V | F |
| F | F | F | F | V | V |

A última coluna diz que a urgência seria condição necessária e suficiente para a resposta no dia. Isso exigiria, além da regra original, que nenhum pedido comum recebesse resposta no dia. A terceira linha mostra o custo dessa exigência extra.

## Recíproca e contrapositiva

A recíproca $Q\Rightarrow P$ troca as posições das letras. A contrapositiva $\neg Q\Rightarrow\neg P$ também nega as duas condições. Esta última só falha se $Q$ for falsa e $P$ verdadeira, justamente a segunda linha. Por isso é equivalente à implicação original. “Se ficou sem resposta no dia, o pedido não era urgente” é uma conclusão legítima quando sabemos que a regra foi cumprida.

Uma fórmula verdadeira em todas as linhas é uma **tautologia**. Por exemplo, $P\lor\neg P$. Uma falsa em todas é uma **contradição**, como $P\land\neg P$. Se as linhas se dividem entre verdadeiras e falsas, a fórmula é contingente.

:::tente
Um sistema permite escolher exatamente uma entre duas opções. Construa uma condição com “ou”, “e” e “não” que aceite só as linhas centrais da tabela.
:::resposta
A condição $P\lor Q$ elimina a última linha. Para eliminar a primeira exigimos ainda $\neg(P\land Q)$. Logo $(P\lor Q)\land\neg(P\land Q)$ aceita exatamente uma escolha. Esse conectivo também se chama “ou exclusivo”.
:::
