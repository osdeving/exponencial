---
id: fractions-operations
topicId: fractions
title: Operações com Frações
difficulty: Médio
estimatedMinutes: 20
order: 2
summary: Justificar as quatro operações com frações, converter números mistos e interpretar o resto de uma divisão.
status: ready
goals:
  - Somar frações com mesmo denominador
  - Resolver soma com MMC
  - Multiplicar, dividir e interpretar problemas
prerequisites:
  - fractions-intro
tags:
canonicalIds:
  - NUM.06.12
  - NUM.06.13
  - NUM.06.14
  - NUM.06.15
  - NUM.06.16
  - NUM.06.17
  - NUM.06.18
---
# Operações com Frações

Há $2/3$ de uma folha sobre a mesa. Acrescentar $1/2$ folha e usar $1/2$ do que está na mesa são instruções bem diferentes. No primeiro caso terminamos com mais de uma folha. No segundo, com menos de meia. Essa estimativa ajuda a decidir que conta faz sentido.

## Somar e subtrair

Quando juntamos dois sétimos e três sétimos, contamos cinco partes de tamanho $1/7$. A unidade de contagem permanece, como ao juntar dois centímetros e três centímetros. Da mesma maneira, $9/10-4/10=5/10=1/2$.

Para somar os $2/3$ e $1/2$ do exemplo, imagine uma folha retangular cortada em três colunas iguais. Uma dobra horizontal ao meio divide cada coluna em dois sextos e cada metade em três sextos. Por isso

$$
\frac23+\frac12=\frac46+\frac36=\frac76=1+\frac16.
$$

Um múltiplo comum dos denominadores permite fazer a mesma troca por escrito. O menor múltiplo comum positivo, ou MMC, costuma manter os números pequenos. Em $3/4+2/3-4/5$, por exemplo, $60$ é múltiplo de 4, 3 e 5. Um quarto vale quinze sexagésimos, um terço vale vinte, um quinto vale doze. Portanto

$$
\frac34+\frac23-\frac45=\frac{45+40-48}{60}=\frac{37}{60}.
$$

### Duas medidas na mesma escala

O modelo começa em $1/2+1/3$. As divisões finas mostram os sextos que cabem em cada parte. Experimente $3/4+2/3$. A terceira faixa já não basta para acomodar toda a soma. Antes de mudar os controles, calcule quanto vai sobrar para a faixa seguinte.

:::modelo soma

Cada quarto corresponde a três doze avos e cada terço, a quatro. Assim, juntamos $9+8=17$ doze avos. A primeira unidade fica completa com 12 e sobram cinco doze avos.

## Quando falta uma parte na subtração

Para subtrair $1\frac34$ de $3\frac12$, escreva a metade em quartos. Só há dois quartos na parte fracionária inicial. Podemos trocar um dos três inteiros por quatro quartos.

$$
3+\frac24=2+\frac64.
$$

Agora sobram $2-1=1$ inteiro e $6/4-3/4=3/4$. Conferindo só em quartos, $14/4-7/4=7/4$. O resultado é o mesmo.

:::tente
Calcule $4\frac13-2\frac56$. Encontre a troca que permite trabalhar com a parte inteira separada.
:::resposta
Um terço vale dois sextos. Troque um dos quatro inteiros por seis sextos. O primeiro número fica $3+8/6$. Tirando dois inteiros e cinco sextos, resta $1+3/6=1\frac12$.
:::

## Tomar uma parte de outra

Volte à folha com três colunas e duas linhas. Duas colunas ocupam quatro das seis regiões. A metade dessas duas colunas ocupa duas regiões. Logo $(1/2)(2/3)=2/6=1/3$.

![Uma folha dividida em seis retângulos. Quatro representam dois terços, e tomar dois desses quatro deixa um terço da folha.](/content-assets/fundamental/fracao-dobra.svg)

Para calcular $2/3$ de $4/5$, desenhe cinco colunas iguais e marque quatro. Divida a folha em três linhas iguais e use duas das linhas marcadas em cada coluna escolhida. Das quinze regiões, tomamos oito.

$$
\frac23\cdot\frac45=\frac{2\cdot4}{3\cdot5}.
$$

É a contagem de linhas e colunas que explica o produto dos denominadores. Um fator inteiro pode ser escrito com denominador um. Assim, três porções de $4/5$ totalizam $(3/1)(4/5)=12/5$.

### A área comum de duas marcações

No desenho a seguir, a faixa vertical indica uma fração da largura e a horizontal, uma fração da altura. A região comum indica o produto. Compare $1/2$ de $2/3$ com $2/3$ de $1/2$. O retângulo comum muda de orientação e conserva a área.

:::modelo multiplicacao

:::tente
Na malha de cinco colunas e quatro linhas, marque três colunas e duas linhas. Que fração da folha ficou marcada nas duas direções? E em pelo menos uma?
:::resposta
Das 20 células, seis estão nas duas faixas, o que dá $6/20=3/10$. As três colunas ocupam 12 e as duas linhas ocupam 10. Somamos 12 e 10 e retiramos uma cópia das seis comuns. Ficam $16/20=4/5$. A região comum entra duas vezes na soma das áreas individuais.
:::

## Divisão de frações

Em $(3/4)\div(2/5)$ procuramos quantas porções de $2/5$ correspondem a $3/4$. Para medir as duas quantidades em vigésimos, convertemos $3/4$ em $15/20$ e $2/5$ em $8/20$. Agora contamos grupos de oito em quinze. Cabe um grupo e sobram sete das oito partes de outro. O resultado é $15/8$.

Essa comparação explica a regra geral. Com denominadores positivos e divisor diferente de zero, trocamos a unidade para $1/(bd)$ e comparamos as duas contagens.

$$
\frac ab\div\frac cd
=\frac{ad}{bc}
=\frac ab\cdot\frac dc.
$$

Apenas o divisor é invertido. Multiplicar o resultado por $c/d$ deve recuperar $a/b$.

:::tente
Quantos copos de $3/8$ de litro se enchem completamente com dois litros? E quanto sobra?
:::resposta
O quociente é $2\cdot8/3=16/3=5+1/3$. Enchem-se cinco copos. Sobra um terço **de copo**, equivalente a $(1/3)(3/8)=1/8$ de litro. Também podemos subtrair $15/8$ de $16/8$.
:::

### O que significa a parte fracionária do quociente

No modelo, o trecho de $3/4$ de metro é medido com uma peça de $1/2$ metro. Repare em quantas peças inteiras cabem e em que fração da peça seguinte o trecho acaba.

:::modelo divisao

:::tente
Troque a medida para $2/3$ de metro sem mudar o trecho de $3/4$. A sobra é de $1/12$ de metro. Isso significa que a resposta da divisão é $1+1/12$?
:::resposta
O inteiro do quociente conta peças. A sobra também precisa ser expressa em peças. A peça inteira mede $8/12$ de metro, então $1/12$ de metro representa $1/8$ de peça. O quociente é $1+1/8=9/8$. Multiplicar $9/8$ por $2/3$ recupera $3/4$.
:::

## Multiplicar e dividir números mistos

Uma porção usa $1\frac12$ copo de farinha. Para $2\frac12$ porções, teremos duas porções completas e meia porção. Isso dá $3+3/4$ copos. Para ver a conta num único produto, converta as duas medidas em meios.

$$
\frac52\cdot\frac32=\frac{15}{4}=3+\frac34.
$$

Voltando do total à quantidade de porções, obtemos $(15/4)\div(3/2)=(15/4)(2/3)=5/2$. Usar só o produto dos inteiros e o das partes fracionárias perderia as parcelas em que o inteiro de um fator multiplica a fração do outro.

## Potências e raízes

A quarta potência de $2/3$ é o produto de quatro cópias. Há quatro fatores 2 em cima e quatro fatores 3 embaixo. Daí $(2/3)^4=2^4/3^4=16/81$. A mesma contagem vale para qualquer expoente inteiro positivo.

A raiz quadrada de $16/49$ é o número não negativo cujo quadrado vale $16/49$. É $4/7$, pois $4^2=16$ e $7^2=49$. Em geral, com $a\ge0$ e $b>0$, a razão $\sqrt a/\sqrt b$ é não negativa e seu quadrado vale $a/b$. Isso justifica a extração separada mesmo quando a resposta não é uma fração de inteiros.
