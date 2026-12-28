---
id: natural-numbers-operations
topicId: natural-numbers
title: Operações Fundamentais e Expressões
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Aplicar as quatro operações em expressões numéricas.
status: ready
goals:
  - Resolver expressões
  - Respeitar prioridade das operações
  - Justificar etapas
prerequisites:
  - Leitura e ordem de números naturais
  - Valor posicional decimal
tags:
canonicalIds:
  - NUM.02.01
  - NUM.02.02
  - NUM.02.03
  - NUM.02.04
  - NUM.02.05
  - NUM.02.06
  - NUM.02.07
  - NUM.02.08
  - NUM.02.09
  - NUM.02.10
---
Em uma caixa há $28$ peças e em outra, $14$. Quem deseja juntar as peças precisa calcular uma soma. Quem quer saber quantas faltam na segunda caixa para igualar a primeira precisa descobrir uma diferença. Os dados são os mesmos. A pergunta determina a operação.

| Operação | Ideia principal | Exemplo |
|---|---|---|
| adição | juntar | $28 + 14$ |
| subtração | retirar ou comparar | $28 - 14$ |
| multiplicação | repetir parcelas iguais | $7\cdot 6$ |
| divisão | repartir ou medir grupos | $42\div 6$ |

Na escrita decimal, uma dezena pode ser trocada por dez unidades sem alterar a quantidade. Os algoritmos da adição e da subtração usam essa troca em sentidos opostos.

## Adição e o vai um

Calcule:

$$
278 + 146
$$

Decompondo:

$$
278 = 200 + 70 + 8
$$

$$
146 = 100 + 40 + 6
$$

Somando por posições:

| Ordem | Soma | Resultado |
|---|---:|---:|
| unidades | $8 + 6$ | $14$ unidades |
| dezenas | $70 + 40$ | $110$ |
| centenas | $200 + 100$ | $300$ |

As $14$ unidades viram $1$ dezena e $4$ unidades. Esse é o famoso **vai um**.

Nas dezenas, além das sete da primeira parcela e das quatro da segunda, recebemos uma das unidades. As $7+4+1=12$ dezenas formam uma centena e duas dezenas. Somando a centena recém-formada às três já existentes, obtemos quatro centenas. Assim $278+146=424$. A anotação “vai um” correspondeu primeiro a uma dezena e depois a uma centena.

## Subtração e o empresta

Calcule:

$$
304 - 178
$$

A dificuldade aparece porque não dá para tirar $8$ unidades de $4$ unidades.

Mas $304$ tem $3$ centenas e $0$ dezenas. Podemos trocar uma centena por dez dezenas:

$$
304 = 2\text{ centenas} + 10\text{ dezenas} + 4\text{ unidades}
$$

Depois trocamos uma dezena por dez unidades:

$$
304 = 2\text{ centenas} + 9\text{ dezenas} + 14\text{ unidades}
$$

Agora a subtração fica possível:

| Ordem | Conta |
|---|---:|
| unidades | $14 - 8 = 6$ |
| dezenas | $9 - 7 = 2$ |
| centenas | $2 - 1 = 1$ |

Logo:

$$
304 - 178 = 126
$$

Não há nada para devolver a uma coluna anterior. Continuamos trabalhando com $304$, só que escrito como $200+90+14$. Podemos conferir recolocando o que foi retirado, pois $126+178=304$.

## Multiplicação como repetição e como área

Multiplicar $23\cdot 4$ é somar $23$ quatro vezes:

$$
23 + 23 + 23 + 23 = 92
$$

Mas também podemos usar valor posicional:

$$
23\cdot4 = (20 + 3)\cdot4
$$

$$
23\cdot4 = 20\cdot4 + 3\cdot4 = 80 + 12 = 92
$$

Para multiplicações maiores, essa decomposição continua funcionando:

$$
34\cdot12 = 34\cdot(10 + 2)
$$

$$
34\cdot12 = 340 + 68 = 408
$$

Uma disposição retangular com $34$ colunas e $12$ linhas permite enxergar essa conta. Divida o retângulo numa parte de dez linhas e outra de duas. A primeira contém $340$ elementos e a segunda contém $68$. Reuni-las explica a propriedade distributiva. Também explica o deslocamento de uma casa na multiplicação escrita. O algarismo $1$ de $12$ representa uma dezena.

## Divisão como repartir e como medir

A divisão pode aparecer de duas formas.

Se $48$ figurinhas serão repartidas entre $6$ pessoas:

$$
48\div6 = 8
$$

Cada pessoa recebe $8$ figurinhas.

Mas também podemos perguntar:

> Quantos grupos de $6$ cabem em $48$?

Também são $8$ grupos.

Essas duas ideias são próximas, mas a pergunta muda:

| Situação | Pergunta |
|---|---|
| repartir | quanto cada grupo recebe? |
| medir grupos | quantos grupos cabem? |

## Quando sobram unidades

Distribua $157$ peças em caixas de doze. Dez caixas consomem $120$ peças e deixam $37$. Enchem-se mais três caixas com $36$ peças. Sobra uma. Assim $157=12\cdot13+1$. O quociente $13$ conta as caixas completas e o resto $1$ conta as peças avulsas.

O resto de uma divisão de naturais por um divisor positivo precisa ser menor que o divisor. Se ainda sobrassem doze peças, caberia mais uma caixa. Essa exigência também explica a unicidade da resposta. Uma caixa a mais exigiria peças que faltam e uma a menos deixaria o resto grande demais.

Ao repartir zero peças entre seis pessoas, cada uma recebe zero. Já na tentativa de dividir $48$ por zero, nenhum número de grupos de tamanho zero pode reunir $48$ peças. E na conta $0\div0$, a multiplicação por zero devolveria zero qualquer que fosse o número proposto. Por isso não definimos a divisão por zero.

## Prioridade das operações

Se a compra inclui um item de $18$ reais e seis itens de quatro reais, o total é $18+6\cdot4=18+24=42$. A multiplicação tem prioridade sobre a adição por convenção de escrita. Para pedir quatro cópias de uma compra de $18+6$ reais, escrevemos $(18+6)\cdot4=96$.

Calculamos primeiro o que estiver entre parênteses, começando pelos mais internos. Em seguida vêm as potências, as multiplicações e divisões, depois as adições e subtrações. Dentro do mesmo nível de multiplicações e divisões ou de adições e subtrações, seguimos da esquerda para a direita.

:::tente
Uma turma precisa transportar as $157$ peças do exemplo usando apenas caixas de até doze peças. Bastam treze caixas? Explique usando quociente e resto.
:::resposta
Treze caixas completas acomodam $156$ peças. O resto $1$ exige uma décima quarta caixa, mesmo que quase vazia. O quociente responde quantas caixas ficam cheias. A pergunta sobre o transporte exige contar também a caixa incompleta.
:::

## Exercícios sugeridos

1. Calcule $458 + 367$ e explique onde aparece o "vai um".
2. Calcule $602 - 249$ mostrando as trocas entre centenas, dezenas e unidades.
3. Resolva $37\cdot 8$ usando decomposição.
4. Resolva $156\div 12$ e confira com multiplicação.
5. Calcule $40 - 6\cdot 5 + 8$.
6. Compare os resultados de $(40 - 6)\cdot5$ e $40 - 6\cdot5$.
