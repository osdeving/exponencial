---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-01
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Símbolos, notação e convenções
difficulty: Médio
estimatedMinutes: 13
order: 1
summary: Traduzir uma convenção antes de calcular.
status: ready
goals:
  - Traduzir uma convenção antes de calcular
prerequisites:
tags:
  - set-01-01
canonicalIds:
  - SET.01.01
---
# Símbolos, notação e convenções

Na escrita $2(3+4)$, o espaço entre o 2 e os parênteses indica uma multiplicação. Em $f(3+4)$, a mesma vizinhança pode indicar o argumento da função $f$. Decide-se pela definição dos símbolos.

Usaremos $\mathbb N=\{0,1,\ldots\}$ e $\mathbb N^*$ para os naturais positivos. Um intervalo com colchete fechado inclui aquela extremidade. Um parêntese a exclui.

## Exemplo resolvido

Em $x\in[2,5)$ e $x\in\mathbb N$ há duas exigências simultâneas. Da primeira vem $2\le x<5$. A segunda deixa apenas $2,3,4$. Se a segunda fosse omitida, $2{,}5$ também serviria.

O ponto nos números escritos em português pode separar milhares. No código de um programa costuma indicar a parte decimal. Escreva a unidade e confira a convenção antes de comparar duas saídas.

## O alcance de cada símbolo

O traço de uma fração também funciona como um par de parênteses em cada andar. Por exemplo, se $x=4$, a expressão $\frac{x+2}{3}$ vale $6/3=2$. Digitando $x+2/3$ na calculadora, obtemos $4+2/3$. A barra curta da divisão, na escrita em linha, alcançou apenas o 2. Para recuperar a primeira expressão escrevemos $(x+2)/3$.

Essa distinção aparece também em $-3^2$ e $(-3)^2$. Na primeira escrita o quadrado atua em 3 e só depois tomamos o oposto, $-(3\cdot3)=-9$. Na segunda, o fator repetido é $-3$, e o produto é 9.

## Traduzir uma condição inteira

Um vetor de cinco posições tem índices inteiros de zero a quatro. A condição “$i$ é um índice permitido” pode ser escrita $i\in\mathbb Z$ e $0\le i<5$. O símbolo $\in$ indica que um objeto pertence a um conjunto. A letra $\mathbb Z$ nomeia os inteiros. A cadeia de desigualdades abrevia duas condições sobre o mesmo $i$.

Muitos programas pedem a escrita separada dessas comparações, ligadas por um “e” lógico. É essa leitura que rejeita tanto $-1$ quanto $5$. Adotar o intervalo $[0,5)$ deixa o índice final disponível como início do próximo bloco. Dois blocos seguidos, $[0,5)$ e $[5,9)$, atribuem o cinco uma única vez.

:::tente
Uma função aceita índices inteiros $j$ com $2<j\le6$. Escreva o mesmo conjunto usando um intervalo com a ponta direita aberta e conte os índices.
:::resposta
Os índices são $3,4,5,6$. Para inteiros, passar de $j>2$ para $j\ge3$ e de $j\le6$ para $j<7$ preserva as opções. Logo $j\in[3,7)$ e $j\in\mathbb Z$. São quatro índices. Para reais essa troca perderia, por exemplo, $2{,}5$.
:::
