---
id: algebra-variables
topicId: algebra-foundations
title: Variáveis e Expressões
difficulty: Fácil
estimatedMinutes: 14
order: 1
summary: Introduz letras como valores variáveis, expressões algébricas e substituição numérica.
status: ready
goals:
  - Ler expressões algébricas
  - Substituir valores
  - Relacionar linguagem e símbolos
prerequisites:
tags:
canonicalIds:
  - ALG.01.01
  - ALG.01.04
  - ALG.01.05
  - ALG.01.07
---
Um ingresso custa $12$ reais. Para dois ingressos, pagam-se $12+12=24$ reais. Para cinco, $12\cdot5=60$. A operação é a mesma em cada compra. Se chamarmos de $q$ a quantidade de ingressos, podemos escrever o preço total de uma só vez, $12\cdot q$, ou simplesmente $12q$.

A letra $q$ é uma **variável**. O conjunto dos valores que ela pode assumir depende do problema. Aqui admitimos quantidades inteiras não negativas. A conta $12\cdot1{,}5$ tem sentido aritmético, mas uma compra de um ingresso e meio não está prevista. Em outro problema, $q$ poderia medir a distância de uma viagem e assumir valores fracionários.

## Traduzir uma frase para a álgebra

Uma **expressão algébrica** combina números, letras e operações. O modo de escrever indica em que ordem as operações são feitas.

| Em palavras | Expressão |
| --- | --- |
| Somar sete a um número | $x+7$ |
| Dobrar um número | $2x$ |
| Triplicar um número e retirar quatro do resultado | $3x-4$ |
| Retirar quatro de um número e triplicar o resultado | $3(x-4)$ |
| Tomar a metade de um número | $x/2$ |
| Elevar um número ao quadrado | $x^2$ |

Nas duas linhas que envolvem o triplo, compare os resultados para $x=10$. Na primeira, de $30$ retiramos $4$ e sobram $26$. Na segunda, triplicamos $6$ e obtemos $18$. O parêntese fez com que a retirada de $4$ também fosse triplicada.

## Substituir um valor

O **valor numérico** de $2x+3$, para $x=5$, é $2\cdot5+3=13$. Já em $a^2-4$, a escolha $a=6$ dá $36-4=32$. Se escolhermos $a=-6$, precisamos substituir a letra pelo número inteiro, incluindo o sinal.

$$
(-6)^2-4=(-6)(-6)-4=32.
$$

Escrever $-6^2-4$ daria $-36-4=-40$. Nessa última expressão o sinal de menos fica fora da potência. Os parênteses registram exatamente o que ocupa o lugar da letra.

## Da expressão à equação

Com $3x+2$ podemos calcular uma saída para cada escolha de $x$. Já a **equação** $3x+2=11$ pede os valores de $x$ que tornam a igualdade verdadeira. Como $11-2=9$ e $9/3=3$, a resposta é $x=3$. Substituir esse valor na expressão inicial devolve $3\cdot3+2=11$.

Uma corrida custa cinco reais de partida e dois por quilômetro. Para $q$ quilômetros o preço é $5+2q$ reais. Uma viagem de oito quilômetros custa $5+2\cdot8=21$ reais. Se conhecemos só o preço final de $21$ reais, podemos descobrir a distância resolvendo $5+2q=21$. A mesma relação permite calcular em ambos os sentidos.

:::tente
Um grupo compra $q$ ingressos de $12$ reais e paga uma taxa de $3$ reais por compra. Qual é a diferença entre comprar tudo junto e comprar cada ingresso separadamente, para $q\ge1$?
:::resposta
Juntos, os ingressos custam $12q+3$ reais. Separados, custam $q(12+3)=15q$ reais. A diferença é $15q-(12q+3)=3(q-1)$ reais. Na compra conjunta evitam-se $q-1$ taxas.
:::

## Prática de leitura

1. Dobre um número e some nove ao resultado. Escreva a expressão.
2. Represente a quarta parte de um número.
3. Calcule $3x-2$ para $x=6$.
4. Calcule $a^2+1$ para $a=4$ e para $a=-4$.
5. Cada camiseta custa $30$ reais. Escreva uma expressão para o preço de $q$ camisetas.
