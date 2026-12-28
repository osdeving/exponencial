---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-08
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Negação de enunciados
difficulty: Médio
estimatedMinutes: 14
order: 8
summary: Negar uma afirmação preservando as fronteiras do domínio.
status: ready
goals:
  - Negar uma afirmação preservando as fronteiras do domínio
prerequisites:
tags:
  - set-01-08
  - opcional
  - avancado
canonicalIds:
  - SET.01.08
---
# Negação de enunciados

Dizer que nem todos passaram significa que pelo menos um não passou. Por isso $\neg\forall x\,P(x)$ equivale a $\exists x\,\neg P(x)$. Dizer que nenhum passou significa que todos falharam, de modo que $\neg\exists x\,P(x)$ equivale a $\forall x\,\neg P(x)$.

Para negar uma conjunção, basta uma falha. Para negar uma disjunção, ambas as alternativas precisam falhar.

## Exemplo resolvido

A frase “todo valor registrado está entre 2 e 8, inclusive” falha se existe um registro $x$ com $x<2$ ou $x>8$. Os valores 2 e 8 satisfazem a frase original, por isso ficam de fora da negação.

Trocar “todo” por “nenhum” é excessivo. A lista $(2,10)$ já invalida a frase, embora contenha um dado no intervalo.

## As leis de De Morgan em um programa

Um formulário aceita uma idade $i$ exatamente quando $i\ge18$ e $i\le65$. Para escrever a regra de rejeição, negamos o teste inteiro. A primeira condição falha com $i<18$. A segunda falha com $i>65$. Qualquer dessas falhas é suficiente para rejeitar. Exigir as duas ao mesmo tempo produziria um teste que nunca rejeita ninguém.

Em símbolos, a primeira regra de De Morgan é

$$
\neg(P\land Q)\iff(\neg P\lor\neg Q).
$$

Agora suponha que basta apresentar um documento $P$ ou outro $Q$. Quem trouxe apenas o primeiro satisfaz o pedido. Para haver falha, os dois precisam faltar. Obtemos a segunda regra,

$$
\neg(P\lor Q)\iff(\neg P\land\neg Q).
$$

Uma forma de verificar a primeira é marcar a única linha em que $P\land Q$ é verdadeira. Ao negar, ficam as outras três linhas, justamente aquelas em que falta pelo menos uma das condições. A segunda pode ser conferida a partir da única linha em que a disjunção é falsa.

## Negar uma garantia

“Todo pedido aceito tem um responsável” tem a forma $\forall x\,(A(x)\Rightarrow R(x))$. Para desmentir a garantia precisamos de algum pedido que tenha sido aceito e esteja sem responsável. Vale, portanto,

$$
\neg(P\Rightarrow Q)\iff P\land\neg Q.
$$

Um pedido recusado e sem responsável não serviria como testemunha. A regra não faz promessa alguma para ele.

:::tente
Negue “para todo arquivo há pelo menos um programa que consegue abri-lo”. Seria suficiente exibir um programa que não abre arquivo algum?
:::resposta
A negação é “existe um arquivo que nenhum programa consegue abrir”. Fixamos um arquivo e exigimos a falha de todos os programas para ele. Um único programa incapaz de abrir qualquer arquivo pode conviver com outro que abre todos.
:::
