---
id: set-02-teoria-elementar-dos-conjuntos-set-02-12
topicId: set-02-teoria-elementar-dos-conjuntos
title: Cardinalidade finita
difficulty: Médio
estimatedMinutes: 29
order: 12
summary: Contar uma união finita sem duplicatas.
status: ready
goals:
  - Contar uma união finita sem duplicatas
prerequisites:
tags:
  - set-02-12
canonicalIds:
  - SET.02.12
---
# Cardinalidade finita

A cardinalidade $\lvert A\rvert$ de um conjunto finito é seu número de elementos. Contá-los consiste em emparelhar cada um exatamente uma vez com um índice de 1 a $n$. Ao vazio corresponde 0.

Na soma dos tamanhos de $A$ e $B$, as entradas comuns aparecem duas vezes. Para contar a união basta subtrair uma cópia da interseção.

## Exemplo resolvido

De 1 até 30 há 15 múltiplos de 2 e 10 múltiplos de 3. Os comuns são os 5 múltiplos de 6. Logo há $15+10-5=20$ inteiros divisíveis por 2 ou por 3.

Ter a mesma cardinalidade não implica igualdade. Os pares e os ímpares de 1 a 10 têm cinco entradas cada e nenhuma em comum.

## Contar três listas sem repetir ninguém

Suponha três conjuntos finitos $A,B,C$. Comece somando seus tamanhos. Um elemento que aparece em apenas uma lista recebeu uma marca. Quem está em duas recebeu duas. Quem está nas três recebeu três. Ao subtrairmos os tamanhos das três interseções de pares, o segundo tipo fica com uma marca, como queríamos.

O terceiro tipo, porém, acaba sem marca. Cada elemento comum aos três apareceu nos pares $AB, AC, BC$. Perdemos suas três marcas. Por isso devolvemos uma cópia da interseção tripla. Essa contagem se chama **princípio da inclusão e exclusão**.

$$
\begin{aligned}
\lvert A\cup B\cup C\rvert
&=\lvert A\rvert+\lvert B\rvert+\lvert C\rvert\\
&\quad-\lvert A\cap B\rvert-\lvert A\cap C\rvert\\
&\quad-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert.
\end{aligned}
$$

No exemplo das oficinas, a conta dá $18+16+12-7-5-6+3=31$, o mesmo total obtido somando as sete regiões internas do diagrama.

:::tente
Em uma equipe de 20 pessoas, 14 conhecem a linguagem A e 13 conhecem a linguagem B. Qual é o menor número possível de pessoas que conhecem ambas? Mostre que o mínimo é atingível.
:::resposta
A união tem no máximo 20 pessoas, por isso a interseção tem no mínimo $14+13-20=7$. Podemos escolher 7 que conhecem ambas, 7 que conhecem só A e 6 que conhecem só B. As três regiões somam 20 e verificam os totais do problema.
:::

## Uma ressalva quando a lista é infinita

Dois conjuntos têm a mesma cardinalidade quando é possível emparelhar seus elementos sem repetições nem sobras de nenhum lado. No caso finito, retirar um elemento diminui a contagem em um. Seria arriscado estender essa conclusão sem exame.

Emparelhe cada natural $n$ ao par $2n$. Naturais diferentes dão pares diferentes, pois podemos desfazer a multiplicação por 2. Todo par natural surge, pois tem a forma $2k$ para algum natural $k$. Assim os naturais e seus pares têm a mesma cardinalidade, embora o segundo conjunto não contenha nenhum ímpar.

## Quais conjuntos infinitos cabem numa lista

Uma lista numerada $a_0,a_1,a_2,\ldots$ só tem posições naturais. Chamamos um conjunto infinito de **enumerável** quando é possível listar todos os seus elementos uma única vez dessa maneira. A lista pode nunca terminar. O requisito é que cada elemento tenha uma posição finita.

Os inteiros cabem na lista $0,1,-1,2,-2,3,-3,\ldots$. Para $k>0$, a posição $2k-1$ recebe $k$ e a posição $2k$ recebe $-k$. Nenhum inteiro fica sem posição. Já listar primeiro todos os positivos e só depois os negativos não funcionaria, pois nunca haveria uma primeira posição para um negativo.

### Uma ordem de percurso para os racionais

Considere a grade de todos os pares $(p,q)$ de inteiros positivos. Se ficarmos na primeira linha até esgotá-la, nunca chegaremos à segunda. Percorra, então, as diagonais de soma constante $p+q$.

| Soma | Pares visitados | Frações novas |
| --- | --- | --- |
| 2 | $(1,1)$ | $1$ |
| 3 | $(1,2),(2,1)$ | $1/2,2$ |
| 4 | $(1,3),(2,2),(3,1)$ | $1/3,3$ |
| 5 | $(1,4),(2,3),(3,2),(4,1)$ | $1/4,2/3,3/2,4$ |

Em cada diagonal, guarde somente os pares de máximo divisor comum igual a 1. Isso explica o descarte de $2/2$. Toda fração positiva tem [um único representante irredutível com denominador positivo](?leitura=fundamentos-aritmetica-06). Se ele for $p/q$, será visitado na diagonal $p+q$. Há um número finito de pares em cada diagonal e apenas um número finito de diagonais anteriores. Finalmente, escreva zero e, para cada positivo da lista, escreva também seu oposto. Temos uma enumeração de $\mathbb Q$.

:::tente
Há infinitos racionais entre 0 e 1. Como listá-los sem repetir e sem depender de uma suposta próxima fração depois de zero?
:::resposta
Use as mesmas diagonais e aceite os pares coprimos com $p<q$. Cada fração entre 0 e 1 ainda aparece no seu índice de soma finita. A ordem da visita não é a ordem crescente. Dada uma fração positiva, sua metade seria outra menor e ainda positiva. Uma lista crescente de todos os racionais desse intervalo nem sequer teria primeiro termo.
:::

## O argumento diagonal de Cantor

Suponha que alguém tenha listado **todos os subconjuntos** de $\mathbb N$, com os nomes $A_0,A_1,A_2,\ldots$. Podemos repetir conjuntos, se isso ajudar. Forme um novo conjunto examinando em cada linha apenas o índice daquela linha,

$$
D=\{n\in\mathbb N:n\notin A_n\}.
$$

Se $0\in A_0$, exclua 0 de $D$. Se $1\notin A_1$, inclua 1 em $D$. O procedimento diz precisamente quais naturais entram. Para qualquer posição $k$, os conjuntos $D$ e $A_k$ respondem de maneira oposta à pergunta “$k$ pertence?”. Portanto $D$ é diferente de todos os conjuntos listados. A lista supostamente completa perdeu pelo menos um elemento do conjunto das partes.

A prova funciona com qualquer conjunto $X$ no lugar de $\mathbb N$. Dada uma função $F:X\to\mathcal P(X)$, o conjunto $\{x\in X:x\notin F(x)\}$ não aparece como saída de $F$. Por outro lado, a aplicação $x\mapsto\{x\}$ identifica cada elemento com um subconjunto diferente. Assim, mesmo para conjuntos infinitos, o conjunto das partes tem cardinalidade estritamente maior. Aplicar esse processo repetidamente produz uma sucessão de infinitos de tamanhos distintos.

### Onde ficam os reais nessa comparação

Codifique um subconjunto $A$ dos naturais num decimal. A casa de número $n+1$ recebe 2 se $n\in A$ e 1 se $n\notin A$. Por exemplo, o conjunto dos pares produz $0{,}212121\ldots$. Dois conjuntos diferentes produzem números diferentes. Na primeira casa de divergência, de ordem $k$, a diferença vale $1/10^k$. Mesmo que todas as casas posteriores tentassem compensá-la, a soma das diferenças seguintes seria no máximo $1/(9\cdot10^k)$, pela [soma geométrica](?leitura=geometric-progression). Essa escolha evita também a duplicidade de escritas com noves.

Há, portanto, uma injeção de $\mathcal P(\mathbb N)$ no intervalo $(0,1)$. Uma injeção associa entradas diferentes a saídas diferentes. Se os reais pudessem ser listados, bastaria percorrer a lista e guardar os códigos acima para listar todos os subconjuntos de $\mathbb N$, o que é impossível.

No sentido inverso, numere os racionais como $q_0,q_1,\ldots$. A cada real $x$ associe o conjunto $\{n:q_n<x\}$. Se $x<y$, existe [um racional entre os dois](?leitura=fundamentos-aritmetica-09&secao=racionais-e-irracionais-em-qualquer-intervalo). Seu índice pertence ao conjunto de $y$ e não ao de $x$. Temos uma injeção de $\mathbb R$ em $\mathcal P(\mathbb N)$.

### Por que duas injeções opostas bastam

Sejam $f:A\to B$ e $g:B\to A$ injetoras. Seja $C_0=A\setminus g(B)$ o conjunto, possivelmente vazio, dos elementos de $A$ não atingidos por $g$. Para esses elementos a escolha é usar $f$. Os destinos escolhidos já ficam ocupados. Para não reutilizá-los na volta por $g$, use também $f$ nos elementos de $C_1=g(f(C_0))$. Repita a regra $C_{n+1}=g(f(C_n))$ e reúna todos os $C_n$ em $C$.

Defina uma correspondência de $A$ para $B$. Em $C$, use $f$. Fora de $C$, envie $a$ ao único $b$ com $g(b)=a$. Esse $b$ existe porque $a$ não está em $C_0$ e é único pela injetividade de $g$.

Os dois procedimentos nunca disputam uma saída. Se $b=f(c)$ para $c\in C$, então $g(b)$ pertence à etapa seguinte de $C$, logo não está no grupo que usa o caminho de volta. Se $b$ não pertence a $f(C)$, então $g(b)$ não está em $C_0$ nem em etapa posterior, pois uma etapa posterior exigiria $g(b)=g(f(c))$ e a injetividade daria $b=f(c)$. Assim esse $b$ é atingido pelo caminho de volta. Dentro de cada grupo não há repetições. Temos uma bijeção, o **teorema de Cantor–Bernstein**.

Concluímos que $\mathbb R$ e $\mathcal P(\mathbb N)$ têm a mesma cardinalidade, chamada cardinalidade do contínuo. Também $(0,1)$ tem esse tamanho, pela codificação decimal e pela inclusão do intervalo nos reais.

:::tente
Pode haver uma lista contendo uma única vez todos os irracionais? Justifique usando o que sabemos dos racionais e dos reais.
:::resposta
Se houvesse, poderíamos alternar um racional e um irracional das respectivas listas. Como os dois conjuntos são disjuntos e incluem todos os reais, isso daria uma enumeração de $\mathbb R$. O argumento diagonal exclui essa possibilidade.
:::
