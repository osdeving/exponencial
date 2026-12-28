---
id: linear-problems
topicId: linear-equations
title: Problemas com Equações
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Transforma enunciados em equações lineares simples.
status: ready
goals:
  - Traduzir frases em equações
  - Modelar problemas simples
prerequisites:
  - linear-intro
tags:
canonicalIds:
  - ALG.04.04
---
Pensei em um número, dobrei-o e acrescentei três ao resultado. Obtive $17$. Chamando o número de $x$, registramos as operações na ordem em que ocorreram.

$$
x\longrightarrow 2x\longrightarrow 2x+3=17.
$$

Para recuperar a entrada, desfaça a última operação. Subtrair $3$ dos dois membros dá $2x=14$. Dividir os dois por $2$ dá $x=7$. Voltando ao relato, o dobro de $7$ é $14$ e, depois de somar $3$, obtemos $17$.

Se a ordem fosse acrescentar três **antes** de dobrar, a equação seria $2(x+3)=17$. Dividir primeiro por $2$ daria $x+3=17/2$, logo $x=11/2$. Os parênteses registram uma decisão tomada antes de qualquer cálculo.

## O que se conta uma única vez

Uma encadernadora cobra $8$ reais por pedido e $3$ por exemplar. Com uma cobrança de $32$ reais, quantos exemplares foram feitos?

Seja $n$ a quantidade de exemplares. A taxa inicial é cobrada uma vez, por isso a conta é $8+3n=32$. A parcela referente aos exemplares vale $32-8=24$ reais. A $3$ reais por exemplar, isso dá $n=8$.

Caso a cobrança fosse de $33$ reais, a mesma conta produziria $25/3$. Embora esse valor satisfaça a igualdade, ele não conta exemplares inteiros. Seria preciso rever o valor informado ou o modelo de preço.

## Duas quantidades e uma letra

A soma de dois inteiros consecutivos é $41$. Se o menor é $x$, o seguinte fica determinado por $x+1$. A soma pede $2x+1=41$, logo $2x=40$ e $x=20$. A resposta completa é o par $20,21$.

Esse raciocínio também mostra por que nenhum par de inteiros consecutivos tem soma $42$. A expressão $2x+1$ é ímpar para todo inteiro $x$.

## A qual quantidade se refere a fração?

Uma pessoa gastou um quarto do que possuía e, depois, mais 12 reais. Ficou com 33 reais. Seja $x$ a quantia inicial. Depois do primeiro gasto sobraram $x-x/4=3x/4$ reais. Tirando mais 12, obtemos $3x/4-12=33$.

Reponha os 12 reais do segundo gasto. Os três quartos valiam 45 reais. Um quarto valia 15, logo a quantia inteira era 60. Voltando ao enunciado, a pessoa gastou 15 e depois 12, restando $60-15-12=33$.

:::tente
E se primeiro tivesse gasto 12 reais e depois um quarto do que sobrou, terminando também com 33?
:::resposta
Nesse caso, $3(x-12)/4=33$. Antes de gastar o quarto havia $33\cdot4/3=44$ reais. Antes do primeiro gasto havia 56. A diferença entre os resultados nasce da quantidade que serviu de base à fração.
:::

## Uma equação com dados de uma medição

Uma balança digital mostra $37$ gramas quando colocamos sobre ela uma bandeja de massa conhecida de $7$ gramas e três peças de mesma massa $x$. Se a leitura fosse exata, $7+3x=37$ daria $x=10$ gramas. A balança, porém, arredonda ao grama mais próximo. Em caso de empate, admitamos que indique o inteiro maior.

O visor mostra $37$ quando o total é pelo menos $36{,}5$ e menor que $37{,}5$. Subtraindo a massa da bandeja, obtemos

$$
29{,}5\le3x<30{,}5.
$$

Dividindo os três termos pelo mesmo número positivo, temos $59/6\le x<61/6$. O valor de dez gramas fica no centro desse intervalo e o erro de arredondamento na estimativa de cada peça é de no máximo $1/6$ de grama.

Esse limite depende de três hipóteses. A bandeja tem massa conhecida, as peças têm a mesma massa e o único erro considerado vem do arredondamento. Se as peças tiverem massas diferentes, a conta ainda estima sua média. Para comparar várias leituras que não satisfazem uma única equação exata, veja o [ajuste de uma reta a medições](?leitura=affine-problems).

:::tente
Com a mesma bandeja, agora são pesadas cinco peças idênticas. O visor indica $57$ gramas. Determine o intervalo de massas possíveis por peça sem arredondar durante a conta.
:::resposta
A massa total satisfaz $56{,}5\le7+5x<57{,}5$. Retirando sete e dividindo por cinco, encontramos $9{,}9\le x<10{,}1$ gramas. O intervalo ficou mais estreito porque o mesmo limite de meio grama sobre o total foi repartido por cinco peças.
:::
