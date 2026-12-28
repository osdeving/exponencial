---
id: counting-principle
topicId: combinatorics-probability
title: Princípio Fundamental da Contagem
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Contar caminhos sem repetir um resultado.
status: ready
goals:
  - Contar caminhos sem repetir um resultado
prerequisites:
tags:
canonicalIds:
  - DAT.03.08
  - DAT.03.01
  - DAT.03.02
  - DAT.03.03
---
## Quando somar e quando multiplicar

Uma loja oferece três camisetas e duas calças. Para cada camiseta há duas escolhas de calça. As três listas de pares são disjuntas, pois começam com camisetas distintas. Somando seus tamanhos obtemos $2+2+2=3\cdot2$.

O princípio multiplicativo vale quando cada escolha inicial admite o mesmo número de continuações e cada resultado tem um único caminho. Para alternativas disjuntas, somam-se as quantidades.

## Exemplo resolvido

Com os algarismos 0, 1, 2 e 3, forme números de dois algarismos distintos. A dezena tem três escolhas, pois zero não serve. Em cada caso sobram três unidades, inclusive zero. Há $3\cdot3=9$ números.

Se o número ainda tiver de ser par, os caminhos deixam de ter o mesmo tamanho. Com unidade zero há três dezenas possíveis. Com unidade 2 há duas. O total é $3+2=5$.

## Contagem pelo complemento

Em senhas de quatro posições feitas com os dígitos 0, 1 e 2, quantas contêm ao menos um zero? Podemos separar os casos com um, dois, três e quatro zeros. É mais curto contar o que sobra quando se eliminam as senhas sem zero. Ao todo há $3^4=81$. Sem zero há $2^4=16$. A diferença é 65.

A resposta muda para números de quatro algarismos. O primeiro dígito só pode ser 1 ou 2. Logo o total passa a $2\cdot3^3=54$ e o número pedido cai a $54-16=38$.

## Escolher qualquer quantidade

Quatro opções de um programa podem ser ligadas ou desligadas separadamente. Cada conjunto de opções ativas determina uma sequência de quatro decisões, e cada sequência determina um único conjunto. Pelo princípio multiplicativo, são $2^4=16$ configurações, incluindo a de todas as opções desligadas. Generalizando, um conjunto com $n$ elementos tem $2^n$ subconjuntos. O vazio e o próprio conjunto já entram na conta.

## Contar por duas portas de entrada

Em uma turma de 30 alunos, 18 praticam natação e 14 jogam vôlei. Seis fazem as duas atividades. Para saber quantos praticam pelo menos uma, a soma $18+14$ tem um defeito. Os seis que participam de ambas aparecem duas vezes.

Podemos separar os grupos em 12 que só nadam, 8 que só jogam vôlei e 6 que fazem as duas atividades. Agora as listas são disjuntas. A soma dá 26, o mesmo que $18+14-6$. Sobram quatro estudantes que não fazem nenhuma das duas.

Em geral, se $|A|$ indica o número de elementos de um conjunto finito $A$, vale

$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$

:::tente
Dos números de 1 a 30, quantos são múltiplos de 2 ou de 3, incluindo os que satisfazem as duas condições?
:::resposta
Há 15 múltiplos de 2 e 10 de 3. Os múltiplos comuns são os cinco múltiplos de 6, pois 6 é o mínimo múltiplo comum de 2 e 3. A união tem $15+10-5=20$ elementos.
:::
