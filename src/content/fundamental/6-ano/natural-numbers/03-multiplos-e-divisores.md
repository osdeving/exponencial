---
id: natural-numbers-divisibility
topicId: natural-numbers
title: Múltiplos, Divisores e Critérios
difficulty: Médio
estimatedMinutes: 18
order: 3
summary: Introduzir divisibilidade, primos e decomposição simples.
status: ready
goals:
  - Encontrar múltiplos e divisores
  - Reconhecer números primos
  - Aplicar critérios de divisibilidade
prerequisites:
  - Operações fundamentais
  - Tabuada
tags:
canonicalIds:
  - NUM.03.07
  - NUM.03.01
  - NUM.03.02
  - NUM.03.03
  - NUM.03.04
  - NUM.03.05
  - NUM.03.06
---
## Contar de quatro em quatro

Os múltiplos de um número aparecem quando contamos de tanto em tanto.

Múltiplos de $4$:

$$
0,\ 4,\ 8,\ 12,\ 16,\ 20,\ 24,\ldots
$$

Cada termo é resultado de $4$ vezes algum número natural:

| Conta | Múltiplo |
|---|---:|
| $4\cdot0$ | $0$ |
| $4\cdot1$ | $4$ |
| $4\cdot2$ | $8$ |
| $4\cdot3$ | $12$ |
| $4\cdot4$ | $16$ |

Então, dizer que $20$ é múltiplo de $4$ significa que $20$ aparece nessa contagem:

$$
20 = 4\cdot5
$$

## Quando a divisão é exata

Para números naturais $n$ e $d$, com $d>0$, dizemos que $d$ é divisor de $n$ se existe um natural $q$ tal que $n=dq$. Isso equivale a dizer que a divisão de $n$ por $d$ tem resto zero. Todo natural positivo divide zero, pois $d\cdot0=0$. Aqui, ao listar divisores, consideramos somente os positivos.

Exemplo:

$$
24\div6 = 4
$$

Como a divisão é exata, $6$ é divisor de $24$.

Também podemos dizer que:

$$
24 = 6\cdot4
$$

Por isso, múltiplos e divisores são duas formas de olhar para a mesma relação:

| Frase | Mesma ideia |
|---|---|
| $24$ é múltiplo de $6$ | $24 = 6\cdot4$ |
| $6$ é divisor de $24$ | $24\div6$ é exata |

## Lista de divisores

Para encontrar divisores de $36$, procure pares de multiplicação:

| Par | Conclusão |
|---|---|
| $1\cdot36$ | $1$ e $36$ são divisores |
| $2\cdot18$ | $2$ e $18$ são divisores |
| $3\cdot12$ | $3$ e $12$ são divisores |
| $4\cdot9$ | $4$ e $9$ são divisores |
| $6\cdot6$ | $6$ é divisor |

Logo:

$$
D(36)=\{1,2,3,4,6,9,12,18,36\}
$$

Para saber onde parar a busca, observe que em cada par de produto $36$ existe pelo menos um fator menor ou igual a $6$. Se ambos fossem maiores, o produto superaria $6\cdot6=36$. O único número de $1$ a $6$ ausente na primeira coluna é $5$, que deixa resto $1$ na divisão de $36$ por $5$. O par $6\cdot6$ fornece um divisor apenas.

## Números primos

Um número natural maior que $1$ é **primo** quando tem exatamente dois divisores positivos: $1$ e ele mesmo.

Exemplos:

| Número | Divisores | É primo? |
|---|---|---|
| $2$ | $1,2$ | sim |
| $3$ | $1,3$ | sim |
| $4$ | $1,2,4$ | não |
| $5$ | $1,5$ | sim |
| $6$ | $1,2,3,6$ | não |

O número $1$ não é primo, porque tem apenas um divisor positivo.

Um natural maior que um que não seja primo é **composto**. Nesse caso ele tem um divisor diferente de um e de si próprio. Podemos decompô-lo no produto de dois fatores menores. Repetindo o processo com os fatores compostos, chegamos a fatores primos, pois em cada divisão os fatores diminuem. Por exemplo, $36=4\cdot9=(2\cdot2)(3\cdot3)=2^2\cdot3^2$.

## Critérios de divisibilidade

Alguns critérios funcionam por causa do sistema decimal. Como as casas têm valores $1$, $10$, $100$, $1000$ e assim por diante, certos padrões aparecem.

| Divisibilidade | Critério | Exemplo |
|---|---|---|
| por $2$ | termina em $0,2,4,6,8$ | $348$ é divisível por $2$ |
| por $3$ | soma dos algarismos é múltipla de $3$ | $372$: $3+7+2=12$ |
| por $5$ | termina em $0$ ou $5$ | $1\,235$ é divisível por $5$ |
| por $10$ | termina em $0$ | $8\,910$ é divisível por $10$ |

Retire as unidades de $4837$. Restam $4830=483\cdot10$, quantidade divisível por dois, por cinco e por dez. Para cada um desses divisores basta examinar o sete que sobrou. Como sete não é divisível por nenhum dos três, $4837$ também não é.

O mesmo princípio fornece o teste do quatro. Cada centena vale $4\cdot25$. Portanto basta examinar os dois últimos algarismos. Em $7316$, as $73$ centenas são divisíveis por quatro e as $16$ unidades restantes também.

## Por que a soma dos algarismos ajuda no 3?

Observe:

$$
372 = 3\cdot100 + 7\cdot10 + 2
$$

No sistema decimal:

$$
100 = 99 + 1
$$

$$
10 = 9 + 1
$$

Como $99$ e $9$ são múltiplos de $3$, o que decide a divisibilidade por $3$ é a soma dos algarismos:

$$
3 + 7 + 2 = 12
$$

Como $12$ é múltiplo de $3$, $372$ também é múltiplo de $3$.

Em cada ordem acima das unidades, retirar um do valor da posição deixa um número formado por noves, como $99$ ou $999$. Todos eles são múltiplos de nove, pois $999=9\cdot111$, e assim por diante. Substituir cada potência de dez por um na decomposição altera o número por um múltiplo de nove. Assim o teste da soma dos algarismos também vale para nove. No exemplo, $372$ é divisível por três, mas não por nove, já que $12$ não é múltiplo de nove.

## Quando dois ciclos coincidem

Uma luz pisca a cada doze segundos e outra a cada dezoito. Se piscarem juntas agora, as próximas coincidências ocorrerão em múltiplos comuns positivos. A primeira ocorre aos $36$ segundos. Nas decomposições $12=2^2\cdot3$ e $18=2\cdot3^2$, um múltiplo comum precisa comportar pelo menos dois fatores $2$ e dois fatores $3$. O produto $2^2\cdot3^2=36$ já serve e divide qualquer outro múltiplo comum. É o **mínimo múltiplo comum**, ou MMC.

:::tente
Uma terceira luz pisca a cada seis segundos e também piscou agora. O primeiro instante de coincidência das três muda?
:::resposta
Não. Todo múltiplo de doze já é múltiplo de seis, pois $12=6\cdot2$. Em particular, aos $36$ segundos a terceira luz completa seis ciclos. A condição adicional não excluiu nenhum encontro das outras duas.
:::

## Exercícios sugeridos

1. Liste os múltiplos de $6$ de $0$ até $60$.
2. Encontre todos os divisores de $48$.
3. Explique por que $45$ é múltiplo de $9$.
4. Diga se $1\,248$ é divisível por $2$, por $3$ e por $5$.
5. Separe em primos e compostos: $11$, $15$, $17$, $21$, $29$.
6. Explique com suas palavras a diferença entre "ser múltiplo" e "ser divisor".

## Contagem de divisores positivos

Em $12=2^2\cdot3$, um divisor positivo pode ter zero, um ou dois fatores 2. Também pode ter zero ou um fator 3. As seis combinações produzem $1,2,4,3,6,12$.

Em geral, suponha a decomposição em primos distintos $n=p_1^{a_1}\cdots p_s^{a_s}$. Cada divisor positivo usa, para cada primo, um expoente de zero até $a_i$. Um expoente maior, ou um primo extra, impediria a divisão exata. A unicidade da fatoração garante que duas escolhas diferentes não dão o mesmo divisor. Assim, o número de divisores positivos é $(a_1+1)\cdots(a_s+1)$. Para $n=1$ só existe o divisor 1. A [prova da unicidade da fatoração](?leitura=fundamentos-aritmetica-05&secao=existencia-e-unicidade-da-fatoracao-em-primos) explica por que essas escolhas não deixam nenhum divisor de fora.
