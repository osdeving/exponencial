---
id: set-02-teoria-elementar-dos-conjuntos-set-02-09
topicId: set-02-teoria-elementar-dos-conjuntos
title: Diferença
difficulty: Médio
estimatedMinutes: 14
order: 9
summary: Retirar de um conjunto as entradas de outro.
status: ready
goals:
  - Retirar de um conjunto as entradas de outro
prerequisites:
tags:
  - set-02-09
canonicalIds:
  - SET.02.09
---
# Diferença

A diferença $A\setminus B$ reúne as entradas de $A$ que não estão em $B$. Testa-se primeiro a pertinência a $A$. Nada que estivesse fora dele pode aparecer no resultado.

## Exemplo resolvido

De $A=\{1,2,5\}$ retire os elementos de $B=\{2,7\}$. O 2 sai e o 7 não afeta a conta. Assim $A\setminus B=\{1,5\}$. Trocando a ordem, o resultado é $\{7\}$.

Retirar $B$ e depois $C$ equivale a retirar $B\cup C$. Sobrevive exatamente quem escapa das duas exclusões.

## Tirar quem já recebeu

Considere a lista $A$ dos inscritos num curso e a lista $B$ das pessoas a quem já foi emitido um certificado. A consulta $A\setminus B$ devolve quem está inscrito e ainda não recebeu certificado. Já $B\setminus A$ pode ajudar a descobrir registros de emissão sem inscrição correspondente.

Podemos separar os inscritos em dois grupos,

$$
A=(A\setminus B)\cup(A\cap B).
$$

Todo inscrito recebeu ou não recebeu. Nenhum inscrito pode estar nos dois grupos ao mesmo tempo. Para conjuntos finitos, isso permite calcular a quantidade pendente tirando do total de inscritos apenas os certificados que correspondem de fato a inscritos.

## Diferença simétrica

Para localizar qualquer divergência entre duas listas, reúna as duas diferenças. Chama-se **diferença simétrica** o conjunto

$$
A\mathbin{\triangle}B=(A\setminus B)\cup(B\setminus A).
$$

Cada entrada da união pertence a exatamente uma lista. Outra maneira de chegar às mesmas entradas é reunir tudo e retirar o que está em comum. Assim $A\mathbin{\triangle}B=(A\cup B)\setminus(A\cap B)$. A ordem das listas deixa de importar.

## Por que os parênteses importam

Tirar $B$ e depois $C$ exclui quem aparecer em qualquer uma dessas listas. Tirar $B\setminus C$, por sua vez, protege da exclusão quem também estava em $C$. Um elemento pertencente às três listas basta para diferenciar as regras.

:::tente
Se $A=\{1,2,3,4\}$, $B=\{2,3\}$ e $C=\{3,4\}$, compare $(A\setminus B)\setminus C$ com $A\setminus(B\setminus C)$.
:::resposta
Na primeira conta sobram $1,4$ após excluir $B$. Excluir $C$ deixa apenas 1. Na segunda, $B\setminus C=\{2\}$, logo ficam $1,3,4$. O 3 ilustra o caso comum às três listas e o 4 só foi excluído na primeira conta.
:::
