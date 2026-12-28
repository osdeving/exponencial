---
id: decimal-fractions
topicId: decimal-numbers
title: Relação entre Frações e Decimais
difficulty: Médio
estimatedMinutes: 22
order: 3
summary: Converte frações em decimais, decimais em frações e prepara a leitura de porcentagens.
status: ready
goals:
  - Converter frações em decimais
  - Ler medidas e preços
  - Preparar base para porcentagem
prerequisites:
  - fractions-intro
tags:
canonicalIds:
  - NUM.07.07
  - NUM.07.09
---
Meio litro pode ser medido enchendo cinco copos de um décimo de litro. Os cinco copos juntos contêm $5/10$ de litro. Agrupando os dez copos necessários para um litro em dois grupos iguais, vemos por que $0{,}5=5/10=1/2$.

Uma **fração decimal** tem denominador $10$, $100$, $1000$ ou outra potência positiva de dez. Para escrever um decimal finito como fração, basta contar em unidades da menor ordem registrada.

| Decimal | Unidade de contagem | Fração correspondente |
| --- | --- | --- |
| $0{,}7$ | décimo | $7/10$ |
| $0{,}25$ | centésimo | $25/100$ |
| $1{,}08$ | centésimo | $108/100$ |
| $3{,}125$ | milésimo | $3125/1000$ |

Em $1{,}08$ há cem centésimos na unidade inteira e mais oito. Isso explica o numerador $108$. Podemos simplificar $108/100$ para $27/25$ dividindo os dois termos por quatro. As duas frações são exatas, ainda que só a primeira exiba diretamente a quantidade de centésimos.

## Da fração para a escrita decimal

Para escrever $3/4$ em centésimos, observe que $4\cdot25=100$. Se cada quarto for dividido em vinte e cinco partes, a unidade inteira ficará dividida em cem. Os três quartos passarão a ocupar setenta e cinco delas.

$$
\frac34=\frac{3\cdot25}{4\cdot25}=\frac{75}{100}=0{,}75.
$$

Também podemos dividir $3$ por $4$. As três unidades equivalem a trinta décimos. Cada uma das quatro partes recebe sete décimos e sobram dois décimos. Trocando essa sobra por vinte centésimos, podemos dar mais cinco centésimos a cada parte. O resultado é outra vez $0{,}75$.

Com $1/3$, os dez décimos dão três décimos por parte, com sobra de um décimo. Esse décimo vira dez centésimos. Repetimos a mesma divisão, agora com sobra de um centésimo. A cada etapa o resto numérico volta a ser $1$ e o algarismo seguinte volta a ser $3$. Por isso

$$
\frac13=0{,}\overline3=0{,}333\ldots
$$

A barra assinala o bloco que se repete. A escrita curta $0{,}3$ vale $3/10$. Três vezes essa aproximação dão $0{,}9$, enquanto três terços dão exatamente um.

## Prever se a divisão termina

Na forma irredutível, $3/8$ tem denominador $8=2\cdot2\cdot2$. Podemos completar três fatores dez multiplicando numerador e denominador por $5\cdot5\cdot5=125$. Assim $3/8=375/1000=0{,}375$.

Uma potência de dez só tem fatores primos $2$ e $5$. Ao simplificar uma fração decimal, retiramos fatores do denominador. Nenhum outro primo pode aparecer. No sentido inverso, se o denominador reduzido contiver apenas fatores $2$ e $5$, basta acrescentar os que faltam para formar pares $2\cdot5$. Isso justifica o critério nos dois sentidos. O denominador $1$ corresponde a um inteiro.

Se a divisão não terminar, algum resto se repetirá. Ao dividir por $7$, por exemplo, há apenas seis restos não nulos possíveis. Cada resto determina o próximo algarismo e o próximo resto quando o multiplicamos por dez e dividimos novamente por sete. A repetição de um resto força a repetição do bloco seguinte. É assim que surgem as dízimas periódicas.

## A unidade de referência da porcentagem

Na escrita $25\%$, contamos vinte e cinco partes em cada cem. Podemos escolher a representação que simplifica o cálculo.

| Porcentagem | Fração reduzida | Decimal |
| --- | --- | --- |
| $50\%$ | $1/2$ | $0{,}5$ |
| $25\%$ | $1/4$ | $0{,}25$ |
| $20\%$ | $1/5$ | $0{,}2$ |
| $10\%$ | $1/10$ | $0{,}1$ |
| $1\%$ | $1/100$ | $0{,}01$ |

Para calcular $20\%$ de $45$, por exemplo, tomar um quinto dá $45\div5=9$. Multiplicar por $0{,}2$ produz a mesma resposta.

:::tente
Um colega afirmou que $6/15$ produz uma dízima porque $15$ contém o fator primo $3$. Em que etapa da justificativa ele se enganou?
:::resposta
O critério exige a fração reduzida. Dividindo os dois termos por três, obtemos $2/5$. O fator $3$ desaparece do denominador e $2/5=4/10=0{,}4$.
:::

## Prática guiada

1. Transforme $0{,}6$ em fração simplificada.
2. Transforme $0{,}125$ em fração.
3. Transforme $\frac{2}{5}$ em decimal.
4. Escreva $40\%$ em decimal e em fração simplificada.
5. Qual é maior: $\frac{3}{4}$ ou $0{,}7$?

## Medidas decimais na circunferência e no círculo

Um disco tem diâmetro de $2{,}4$ metros. Queremos uma fita para a borda e uma folha para cobrir a face. A fita é medida em metros. A folha é medida em metros quadrados. A diferença entre as unidades já indica por que os dois cálculos não podem seguir a mesma regra.

O comprimento da circunferência dividido pelo diâmetro tem o mesmo valor em todos os círculos. Uma ampliação multiplica as duas medidas pelo mesmo fator. Denotamos essa razão por $\pi$. A borda do disco mede, portanto, $2{,}4\pi$ metros. Para a face, imagine muitos setores iguais dispostos alternadamente com a ponta para cima e para baixo. Metade da borda compõe cada lado comprido. À medida que os setores se estreitam, a altura se aproxima do raio e a base, de meio comprimento da borda. O cálculo detalhado por aproximações está na [dedução da área do círculo](?leitura=geo-06-circunferencia-e-circulo-geo-06-09).

Como o raio é $1{,}2$ m, a área vale $(1{,}2\pi)\cdot1{,}2=1{,}44\pi$ m². Até aqui os dois resultados são exatos. Com $\pi\approx3{,}14159$, as medidas são aproximadamente $7{,}54$ m de fita e $4{,}52$ m² de folha, arredondadas a duas casas. Usar $3{,}14$ como se fosse o valor exato eliminaria uma distinção importante entre a medida e o cálculo aproximado.

### Arredondar no início pode mudar a compra

Para uma fita vendida em centímetros inteiros, a largura do intervalo de erro pode importar. Tomando os limites $3{,}1415<\pi<3{,}1416$, o comprimento em centímetros fica entre $240\cdot3{,}1415=753{,}96$ e $240\cdot3{,}1416=753{,}984$. Tanto o limite inferior como o superior ficam entre 753 e 754. Sem prever emendas nem perdas, 754 cm bastam e 753 cm não bastam.

:::tente
Se o diâmetro do disco passar de $2{,}4$ m para $3{,}6$ m, por quais fatores mudam a fita e a área? Calcule sem substituir $\pi$.
:::resposta
A razão dos diâmetros é $3{,}6/2{,}4=3/2$. O comprimento acompanha o diâmetro e cresce por esse fator. O raio também cresce por $3/2$ e aparece duas vezes na área. A razão das áreas é $9/4$. Conferindo, $1{,}8^2/1{,}2^2=3{,}24/1{,}44=2{,}25$.
:::

Quando a escrita decimal não termina, é preciso saber se os dígitos se repetem. Na aula de [fração geratriz](?leitura=num-05-numeros-racionais-num-05-04), a subtração de duas cópias com as mesmas casas decimais permite recuperar a fração exata de uma dízima periódica.
