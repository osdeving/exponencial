---
id: natural-numbers-reading
topicId: natural-numbers
title: Leitura, Ordem e Valor Posicional
difficulty: Fácil
estimatedMinutes: 14
order: 1
summary: Organizar números naturais e interpretar ordens e classes.
status: ready
goals:
  - Ler números grandes
  - Comparar números
  - Usar valor posicional
prerequisites:
  - Contagem básica
  - Sistema numérico posicional
tags:
canonicalIds:
  - NUM.01.01
  - NUM.01.02
  - NUM.01.03
  - NUM.01.04
  - NUM.01.05
  - NUM.01.06
  - NUM.01.07
---
No número $47\,582$, o algarismo $7$ indica sete mil unidades. Em $70$, indica sete dezenas. Em $7$, sete unidades soltas. A quantidade indicada pelo algarismo depende da posição ocupada, por isso chamamos nosso sistema de numeração de **posicional**.

Aqui usamos os **números naturais** com o zero incluído, $0,1,2,3,\ldots$. A contagem de objetos de uma caixa vazia é zero. Quando colocamos um objeto por vez, passamos de um natural ao seguinte. Ao chegar a dez unidades, podemos formar uma dezena. Com dez dezenas, formamos uma centena. A escrita decimal registra quantos grupos completos existem em cada ordem.

![Quadro de valor posicional do número 47.582](/content-assets/fundamental/place-value-columns.svg)

## Ordens e classes

Cada posição de um algarismo é chamada de **ordem**.

No sistema decimal, as ordens crescem da direita para a esquerda:

| Ordem | Nome | Valor da posição |
|---|---|---|
| 1ª | unidade | $1$ |
| 2ª | dezena | $10$ |
| 3ª | centena | $100$ |
| 4ª | unidade de milhar | $1\,000$ |
| 5ª | dezena de milhar | $10\,000$ |
| 6ª | centena de milhar | $100\,000$ |

As ordens também podem ser agrupadas em **classes**, normalmente de três em três:

| Classe | Ordens | Exemplo |
|---|---|---|
| unidades simples | unidade, dezena, centena | $582$ |
| milhares | unidade, dezena e centena de milhar | $47\,000$ |
| milhões | unidade, dezena e centena de milhão | $3\,000\,000$ |

Por isso, separar um número em grupos de três ajuda a ler:

$$
47\,582
$$

Lemos:

> quarenta e sete mil, quinhentos e oitenta e dois.

O grupo $47$ está na classe dos milhares. O grupo $582$ está na classe das unidades simples.

## Decomposição

Decompor um número é mostrar quanto cada algarismo vale na posição em que está.

Exemplo:

$$
47\,582 = 40\,000 + 7\,000 + 500 + 80 + 2
$$

Outra forma, usando potências de $10$:

$$
47\,582 = 4\cdot10^4 + 7\cdot10^3 + 5\cdot10^2 + 8\cdot10^1 + 2\cdot10^0
$$

O expoente conta quantos fatores dez entram no valor de cada posição. Por exemplo, $10^3=10\cdot10\cdot10=1000$. Na posição das unidades, não há multiplicação por dez. Escrevemos $10^0=1$, de modo que a parcela final vale $2\cdot1=2$.

## Comparação de números

Para comparar números naturais, comece pela esquerda, porque as posições da esquerda valem mais.

Compare:

$$
12\,350 \quad \text{e} \quad 12\,305
$$

Até $12\,3$, eles parecem iguais:

| Posição | $12\,350$ | $12\,305$ |
|---|---:|---:|
| dezena de milhar | $1$ | $1$ |
| unidade de milhar | $2$ | $2$ |
| centena | $3$ | $3$ |
| dezena | $5$ | $0$ |
| unidade | $0$ | $5$ |

A primeira diferença está na dezena: $5$ dezenas é maior que $0$ dezenas.

Então:

$$
12\,350 > 12\,305
$$

Repare que o $5$ de $12\,350$ vale $50$, enquanto o $5$ de $12\,305$ vale só $5$. De novo, a posição decide.

O motivo para começar pela esquerda é que todas as casas posteriores juntas valem menos que uma unidade da primeira casa em que os números diferem. Uma centena vale cem, enquanto o máximo possível nas dezenas e unidades é noventa e nove. Do mesmo modo, uma unidade de milhar supera as $999$ unidades que se podem escrever nas três últimas casas. A comparação pressupõe que alinhamos as ordens dos números, começando pelas unidades.

## O zero como marcador de posição

O zero não significa apenas "nada". Em um número posicional, ele também pode funcionar como **marcador de posição**.

Compare:

| Número | Leitura | O que o zero faz |
|---|---|---|
| $507$ | quinhentos e sete | mostra que não há dezenas |
| $570$ | quinhentos e setenta | mostra que não há unidades |
| $5\,070$ | cinco mil e setenta | segura a casa das centenas |

Sem o zero, $507$ viraria $57$, que é outro número.

## Usando um sistema inventado para entender melhor

Imagine uma base com três símbolos:

| Símbolo | Valor |
|---|---:|
| `#` | zero |
| `$` | um |
| `@` | dois |

Nessa escrita, o símbolo sozinho não basta. A posição também importa.

Por exemplo, em base três, a casa da direita vale $1$ e a casa seguinte vale $3$.

Então a escrita `@$` representa:

$$
@\cdot3 + \$\cdot1
$$

Como `@` vale dois e `$` vale um:

$$
@\$ = 2\cdot3 + 1 = 7
$$

Na ordem inversa, os mesmos dois símbolos indicariam um grupo de três e duas unidades soltas, isto é, cinco unidades.

## Aproximar pelo milhar mais próximo

O número $47\,582$ fica entre $47\,000$ e $48\,000$. Dista $582$ do primeiro e $418$ do segundo. O milhar mais próximo é portanto $48\,000$. O ponto médio é $47\,500$. Qualquer número abaixo desse ponto, no intervalo considerado, está mais perto de $47\,000$. Acima dele, está mais perto de $48\,000$. No empate adotaremos a convenção de arredondar para o milhar maior.

:::tente
Um relatório informa que o público, arredondado à centena mais próxima, foi de $2400$ pessoas. Quais são as contagens inteiras mínima e máxima compatíveis com o relatório?
:::resposta
A menor é $2350$, que no empate arredondamos para $2400$. A maior é $2449$. Já $2450$ está no ponto médio entre $2400$ e $2500$ e arredondaria para $2500$.
:::

## Exercícios sugeridos

1. Decomponha $8\,406$ em milhares, centenas, dezenas e unidades.
2. Escreva por extenso o número $235\,019$.
3. Compare usando $>$, $<$ ou $=$: $9\,080$ e $9\,800$.
4. Explique por que o zero em $4\,205$ é importante.
5. No número $72\,727$, qual é o valor relativo de cada algarismo $7$?
6. No sistema inventado com `#`, `$` e `@`, explique por que `@$` não é a mesma coisa que `$@`.
