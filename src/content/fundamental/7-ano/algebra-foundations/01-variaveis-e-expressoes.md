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

## De que conjunto vem o valor da letra?

Calcular o dobro de $x$ e tirar um é possível para $x=3$, $x=-3$ e $x=1/3$. Já a frase “dois grupos de $x$ pessoas, menos uma pessoa” só faz sentido para certas entradas. Uma das primeiras decisões em álgebra é especificar a que conjunto a incógnita pertence.

Começamos pelos naturais $\mathbb N=\{0,1,2,\ldots\}$. A conta $3-5$ não tem resultado nesse conjunto. Ao incluir os opostos dos naturais, chegamos aos inteiros $\mathbb Z$ e a conta passa a ter como resultado $-2$. A divisão $3\div5$, por sua vez, não produz um inteiro. Chamamos de racionais, $\mathbb Q$, os números da forma $a/b$, com $a,b$ inteiros e $b\ne0$. Cada inteiro $m$ é também racional porque $m=m/1$.

Ainda faltam pontos na reta. A diagonal de um quadrado de lado um tem comprimento $\sqrt2$, pois o quadrado da hipotenusa vale $1^2+1^2=2$. Esse comprimento não é racional. Se fosse $p/q$ em forma irredutível, com $q>0$, teríamos $p^2=2q^2$. O quadrado de um ímpar $2k+1$ é $4k^2+4k+1$, também ímpar. Logo $p$ precisa ser par. Escreva $p=2k$. Da igualdade $4k^2=2q^2$ vem $q^2=2k^2$. Pelo mesmo argumento, $q$ seria par. A fração teria o fator dois nos dois termos, contrariando a escolha.

Os números da reta formam os **reais**, $\mathbb R$. Os reais que não são racionais chamam-se **irracionais**. Assim $\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$. Cada inclusão diz que todos os elementos de um conjunto pertencem também ao seguinte. Uma raiz escrita com radical pode pertencer ao primeiro conjunto, como $\sqrt{49}=7$. Um decimal infinito pode ser racional, como $0{,}\overline3=1/3$. Quem precisar justificar a existência dos demais pontos da reta pode seguir a [construção dos números reais](?leitura=fundamentos-aritmetica-09).

:::tente
Entre os conjuntos acima, indique o menor que contém cada valor de $-12/3$, $0{,}125$, $\sqrt{81}$ e $\sqrt8$.
:::resposta
Temos $-12/3=-4$, inteiro que não é natural. Temos $0{,}125=125/1000=1/8$, racional não inteiro. A raiz de $81$ é o natural $9$. Já $\sqrt8=2\sqrt2$ é irracional, pois, se fosse racional, dividi-lo por dois tornaria $\sqrt2$ racional. Entre os quatro conjuntos apresentados, só $\mathbb R$ contém esse último valor.
:::
