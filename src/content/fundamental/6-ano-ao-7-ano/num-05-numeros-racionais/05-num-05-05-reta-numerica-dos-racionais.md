---
id: num-05-numeros-racionais-num-05-05
topicId: num-05-numeros-racionais
title: Reta numérica dos racionais
difficulty: Médio
estimatedMinutes: 17
order: 5
summary: Localizar racionais negativos e calcular pontos médios.
status: ready
goals:
  - Localizar racionais negativos e calcular pontos médios
prerequisites:
tags:
  - num-05-05
canonicalIds:
  - NUM.05.05
---
# Reta numérica dos racionais

Uma régua tem duas marcas numeradas, $0$ e $1$, com quatro intervalos iguais entre elas. A terceira marca depois do zero está em $3/4$. Se apagarmos a numeração e escrevermos $2$ no lugar de $1$, a mesma marca passará a indicar $3/2$. Sua posição no papel continua a mesma. O que mudou foi o comprimento escolhido para representar uma unidade.

Para dar coordenadas aos pontos de uma reta, marcamos uma origem, escolhemos um sentido positivo e fixamos a unidade. Vamos usar o sentido positivo para a direita. À esquerda da origem, as marcações continuam, com os mesmos espaçamentos.

## Passos de um quarto

Para localizar $7/4$, divida a unidade em quatro segmentos iguais. Cada passo mede $1/4$. O quarto termina em $1$. O sétimo termina três quartos depois, em $1+3/4$. Essa conta também se lê na divisão de $7$ por $4$. O quociente indica as unidades completas e o resto conta os quartos que sobraram.

Para localizar $-7/4$, dê os sete passos no sentido oposto. A marca fica entre $-2$ e $-1$. Partindo de $-2=-8/4$, basta um passo à direita. Confira na sequência de marcas, lida da esquerda para a direita.

$$
-2,\quad -\frac74,\quad -\frac64,\quad -\frac54,\quad -1
$$

![Um passo de um quarto à direita de menos dois termina em menos sete quartos.](/content-assets/fundamental/quartos-negativos.svg)

Repare que só há quatro intervalos para cinco marcas. Quem divide o segmento em quatro partes e conta o ponto de partida como primeiro passo acaba uma casa antes.

:::tente
As marcas de uma régua vão de $-1/2$ a $1/4$, com três intervalos iguais. Quais são as duas marcas internas?
:::resposta
A distância total é $1/4-(-1/2)=3/4$. Cada passo mede $1/4$. Partindo de $-2/4$, chegamos a $-1/4$, depois a $0$ e por fim a $1/4$.
:::

## Posição e distância

Um termômetro marca $-3/2$ de grau e depois marca $1/2$ grau. O aumento é de $2$ graus. Houve um trecho de $3/2$ até o zero e outro de $1/2$ dali em diante. Na volta a variação seria $-2$, embora a distância entre as leituras continuasse igual.

Em geral, para ir da posição $u$ à posição $v$, procuramos a variação $h$ que satisfaz $u+h=v$. Daí $h=v-u$. O comprimento percorrido em linha reta é o módulo dessa diferença, $|v-u|$. O módulo conserva o valor se ele for positivo ou zero e toma o oposto se for negativo.

## Há algum racional logo depois de outro?

Entre $1/3$ e $2/5$, medir em quinze avos parece deixar pouco espaço. As marcas são consecutivas, $5/15$ e $6/15$. Basta refinar a escala. Em trinta avos elas passam a $10/30$ e $12/30$. No meio aparece $11/30$.

Esse argumento funciona para quaisquer racionais $u<v$. A distância $v-u$ é positiva. Partindo de $u$ e andando a metade dela, chegamos a

$$
m=u+\frac{v-u}{2}=\frac{u+v}{2}.
$$

Como $m-u=v-m=(v-u)/2>0$, temos $u<m<v$. O ponto $m$ é racional, pois podemos somar as duas frações com denominador comum e duplicar o denominador do resultado. Repetindo o procedimento entre $u$ e $m$, obtemos outro ponto, e assim por diante. A essa propriedade se dá o nome de **densidade** dos racionais na própria ordem.

:::tente
Encontre dois racionais entre $0{,}7$ e $0{,}71$, sem usar a regra do ponto médio.
:::resposta
Em milésimos, os extremos são $700/1000$ e $710/1000$. Qualquer par de numeradores distintos de 701 a 709 serve. Aumentar o número de casas refinou a escala sem mudar os extremos.
:::
