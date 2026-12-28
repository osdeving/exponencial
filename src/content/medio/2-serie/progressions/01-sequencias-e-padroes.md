---
id: progressions-patterns
topicId: progressions
title: Sequências e Padrões
difficulty: Fácil
estimatedMinutes: 15
order: 1
summary: Índices, termos e a diferença entre supor um padrão e definir uma sequência.
status: ready
goals:
  - Descrever regularidades
  - Comparar variações
  - Construir próximos termos
prerequisites:
tags:
canonicalIds:
  - ALG.10.01
  - ALG.10.02
  - ALG.10.10
  - ALG.10.11
  - ALG.10.12
---
Uma sequência associa um valor a cada índice de uma lista ordenada. Começaremos em $n=1$. Assim, na sequência $a_n=2n+1$, o termo $a_1$ vale $3$ e o termo $a_4$ vale $9$. Uma fórmula explícita permite consultar diretamente uma posição.

Também se pode fixar $a_1=3$ e dar a regra de recorrência $a_{n+1}=a_n+2$. Ela descreve os mesmos termos. De fato, o primeiro coincide. Se $a_n=2n+1$, então $a_{n+1}=2n+1+2=2(n+1)+1$. O argumento se repete de um índice para o seguinte.

## Duas regras para os mesmos primeiros termos

Os termos $3,5,7$ sugerem que o próximo seja $9$. Mas a regra $b_n=2n+1+(n-1)(n-2)(n-3)$ também começa em $3,5,7$. Para $n=4$, o produto adicional é $3\cdot2\cdot1=6$. Logo $b_4=15$.

Sem a lei de formação, uma lista inicial não determina uma continuação única. Mesmo numa recorrência simples, retirar o valor inicial deixa a sequência indeterminada.

## Como aparecem os coeficientes do binômio

Ao desenvolver $(a+b)^4$, escolha uma parcela de cada um dos quatro fatores. Para obter $a^2b^2$, a tarefa é escolher as duas posições que fornecerão $b$. Há quatro escolhas para a primeira e três para a segunda. Cada par de posições foi contado duas vezes, em ordens opostas. Por isso o coeficiente é $4\cdot3/2=6$.

Em geral, o número de escolhas de $k$ posições entre $n$ se denota por $\binom nk$. Para $0\le k\le n$ inteiros,

$$
\binom nk=\frac{n!}{k!(n-k)!}.
$$

O fatorial $m!$ é o produto de $1$ até $m$, com $0!=1$. O numerador $n!/(n-k)!$ conta as escolhas ordenadas e a divisão por $k!$ retira as permutações internas das mesmas posições. Há uma única escolha vazia quando $k=0$.

As parcelas com exatamente $k$ escolhas de $b$ contribuem com $\binom nk a^{n-k}b^k$. Somando de $k=0$ até $n$ obtemos o **binômio de Newton** para expoente inteiro não negativo,

$$
(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.
$$

A soma indica que se devem reunir todos os termos, inclusive os das extremidades. Na identidade polinomial formal, um fator de expoente zero significa o produto vazio, igual a $1$.

Para achar o coeficiente de $x^3$ em $(2x-1)^5$, imponha $5-k=3$. Assim $k=2$ e o termo procurado é $\binom52(2x)^3(-1)^2=80x^3$. Se o expoente de $-1$ fosse ímpar, o sinal seria negativo.

## Ler uma soma pelo índice

Na expressão $\sum_{j=2}^{5}(2j+1)$, a letra $j$ assume, um a um, os valores inteiros de $2$ até $5$, incluindo as pontas. Assim a soma é $5+7+9+11=32$. O último índice é $5$, mas há só quatro parcelas. Em geral, entre $p$ e $q$ inteiros, com $p\le q$, há $q-p+1$ índices.

Podemos contar as mesmas parcelas a partir de zero. Escreva $j=k+2$. Para $j=2$ temos $k=0$, e para $j=5$ temos $k=3$. A parcela passa a $2(k+2)+1=2k+5$. Por isso

$$
\sum_{j=2}^{5}(2j+1)=\sum_{k=0}^{3}(2k+5).
$$

Em um programa que percorre uma lista a partir do índice zero, o item de posição humana $n$ costuma ocupar o índice $n-1$. A mudança de índice na soma exige o mesmo cuidado com as extremidades.

:::tente
Qual é o coeficiente de $x^2$ em $(1-2x)^4$? Interprete as escolhas de fatores.
:::resposta
Para obter $x^2$, escolhemos $-2x$ em dois dos quatro fatores e $1$ nos demais. Há $\binom42=6$ escolhas. Cada uma produz $4x^2$, totalizando $24x^2$. O coeficiente é $24$.
:::
