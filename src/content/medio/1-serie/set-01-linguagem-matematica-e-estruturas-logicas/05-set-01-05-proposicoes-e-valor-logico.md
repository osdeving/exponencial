---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-05
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Proposições e valor lógico
difficulty: Médio
estimatedMinutes: 13
order: 5
summary: Reconhecer uma proposição e determinar sua verdade.
status: ready
goals:
  - Reconhecer uma proposição e determinar sua verdade
prerequisites:
tags:
  - set-01-05
  - opcional
  - avancado
canonicalIds:
  - SET.01.05
---
# Proposições e valor lógico

Uma proposição é uma afirmação à qual cabe atribuir verdadeiro ou falso. Uma afirmação falsa continua sendo proposição. Um pedido de cálculo não tem valor lógico.

Convém separar a pergunta sobre qual é o valor lógico daquela sobre como prová-lo. Uma busca incompleta pode deixar a segunda sem resposta.

## Exemplo resolvido

“Existe um inteiro estritamente entre 8 e 9” é uma proposição falsa. De fato, se $n>8$ é inteiro, $n-8$ é inteiro positivo, logo $n-8\ge1$. Daí $n\ge9$.

“Ache um inteiro entre 8 e 9” é uma ordem. Para obter uma proposição, afirme a existência desse inteiro e especifique se os extremos contam.

## Uma pergunta decidida sem procurar todas as opções

Considere a afirmação “há um inteiro cujo quadrado termina em 2”. Ela faz sentido mesmo antes de sabermos a resposta. Testar $0,1,2,3$ dá quadrados que terminam em $0,1,4,9$. O que falta para decidir a questão?

Se um inteiro não negativo tem último algarismo $r$, pode ser escrito como $10q+r$. Seu quadrado é

$$
100q^2+20qr+r^2.
$$

As duas primeiras parcelas são múltiplos de 10. Só $r^2$ decide o último algarismo. Basta então elevar ao quadrado os dez algarismos e anotar as terminações.

| Algarismos | Últimos algarismos dos quadrados |
| --- | --- |
| $0,1,2,3,4$ | $0,1,4,9,6$ |
| $5,6,7,8,9$ | $5,6,9,4,1$ |

O número 2 não aparece à direita. Os inteiros negativos têm os mesmos quadrados que seus opostos. A afirmação é falsa, agora por uma razão que abrange todos os inteiros.

## O papel da precisão

A frase “o arquivo é grande” depende de um critério. Se fixamos o arquivo e especificamos “o arquivo tem mais de $10^6$ bytes”, passamos a ter uma afirmação com condições precisas de verdade. Podemos ignorar o tamanho do arquivo, mas já sabemos quais medições tornam a frase verdadeira e quais a tornam falsa.

:::tente
“Um quadrado perfeito pode terminar em 6” e “todo número terminado em 6 é quadrado perfeito” são proposições? Determine os dois valores lógicos.
:::resposta
Ambas são proposições. $4^2=16$ dá um exemplo para a primeira. Para a segunda, basta observar que $2^2<6<3^2$. Como os quadrados aumentam entre inteiros não negativos e todo negativo tem o quadrado de seu oposto, 6 não é quadrado perfeito.
:::
