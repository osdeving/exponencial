---
id: set-02-teoria-elementar-dos-conjuntos-set-02-13
topicId: set-02-teoria-elementar-dos-conjuntos
title: Partição de conjuntos
difficulty: Médio
estimatedMinutes: 14
order: 13
summary: Verificar cobertura e disjunção numa partição.
status: ready
goals:
  - Verificar cobertura e disjunção numa partição
prerequisites:
tags:
  - set-02-13
  - opcional
canonicalIds:
  - SET.02.13
---
# Partição de conjuntos

Uma partição de $A$ é uma família de blocos não vazios cuja união é $A$ e que são dois a dois disjuntos. Em outras palavras, cada elemento de $A$ recebe exatamente uma classificação.

## Exemplo resolvido

De 0 a 7, separar pelo resto da divisão por 3 produz $\{0,3,6\}$, $\{1,4,7\}$ e $\{2,5\}$. Todo inteiro da lista tem um resto, e o resto é único. Isso prova cobertura e disjunção sem testar par por par.

Separar em “múltiplos de 2” e “múltiplos de 3” falha duas vezes. O 6 fica nos dois blocos e o 5 não fica em nenhum.

## Consertar uma classificação

Restrinja os dados a $A=\{1,2,\ldots,8\}$. Marque em cada número as respostas a duas perguntas, “é múltiplo de dois?” e “é múltiplo de três?”. Em vez de usar cada pergunta como uma classe, use a combinação das respostas.

| Divisível por 2 | Divisível por 3 | Bloco |
| --- | --- | --- |
| Sim | Sim | $\{6\}$ |
| Sim | Não | $\{2,4,8\}$ |
| Não | Sim | $\{3\}$ |
| Não | Não | $\{1,5,7\}$ |

Cada número tem uma única combinação. Isso dá a partição que os dois conjuntos originais não forneciam. Se limitássemos o universo aos números de 1 a 5, a primeira linha ficaria vazia. Ela ainda poderia aparecer como categoria da tabela, mas teríamos de removê-la da família de blocos.

## Estar na mesma classe

Fixada uma partição, diga que $x$ e $y$ se relacionam quando pertencem ao mesmo bloco. Todo elemento se relaciona consigo, e trocar a ordem das duas entradas não altera a resposta. Se $x$ está no mesmo bloco que $y$ e $y$ está no mesmo bloco que $z$, os dois blocos citados coincidem, pois $y$ pertence a um único bloco. Logo $x$ e $z$ também estão juntos.

Essas três propriedades se chamam reflexividade, simetria e transitividade. Em conjunto, definem uma **relação de equivalência**.

:::tente
Um cadastro separa pessoas por ano de nascimento. Que informação adicional permitiria refinar os blocos sem mover ninguém de um ano para outro? E por que separar só pelo mês já não garante isso?
:::resposta
Use o par ano e mês. Dois registros juntos na classificação nova têm o mesmo ano e já estavam juntos na anterior. Se guardarmos apenas o mês, poderemos reunir pessoas de janeiro de anos diferentes, misturando blocos antigos.
:::
