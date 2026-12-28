---
id: num-05-numeros-racionais-num-05-07
topicId: num-05-numeros-racionais
title: Operações com racionais
difficulty: Médio
estimatedMinutes: 22
order: 7
summary: Justificar as quatro operações por meio da unidade escolhida.
status: ready
goals:
  - Justificar as quatro operações por meio da unidade escolhida
prerequisites:
tags:
  - num-05-07
canonicalIds:
  - NUM.05.07
---
# Operações com racionais

Uma garrafa contém $3/4$ de litro. Despejamos $2/5$ de litro num copo. Antes de calcular o que sobrou, já podemos dar dois limites. Como $2/5$ é menor que $1/2$, sobra mais de $1/4$. E como é maior que $1/4$, sobra menos de $1/2$.

## Somar medidas exige escolher uma unidade

Em $3/4-2/5$, o três conta quartos, e o dois conta quintos. Uma régua graduada em vigésimos de litro permite ler as duas medidas. Para descobrir quantas marcas ocupa um quarto, repartimos os vinte intervalos em quatro grupos iguais. Cada grupo tem cinco intervalos. Um quinto ocupa quatro.

$$
\frac34-\frac25
=\frac{3\cdot5}{20}-\frac{2\cdot4}{20}
=\frac7{20}.
$$

A estimativa confere, pois $5/20<7/20<10/20$. E se tivesse aparecido $12/20$ no lugar de $3/4$? O denominador comum estaria certo. O erro estaria no fator usado para mudar a escala. Para conferir uma linha dessas, basta perguntar quantas vezes o denominador antigo cabe no novo. Aqui $4k=20$ obriga $k=5$.

A mesma troca de unidade dá a regra para quaisquer inteiros $a,b,c,d$ com $b,d>0$.

$$
\frac ab\pm\frac cd=\frac{ad\pm bc}{bd}.
$$

O produto $bd$ sempre serve. Para $5/12+1/18$, usar $36$ como denominador encurta a conta. Como $36=3\cdot12=2\cdot18$, chegamos a $(15+2)/36=17/36$.

:::tente
Uma pessoa calculou $1/3+1/2=2/5$. Como descartar a resposta antes de procurar o denominador comum?
:::resposta
Somamos uma quantidade positiva a $1/2$, logo a soma tem de ultrapassar $1/2$. Dois quintos ficam aquém da metade. Em sextos, o resultado é $2/6+3/6=5/6$.
:::

## Multiplicar por uma fração

Desta vez tomamos $2/5$ **do que há** na garrafa. O total a repartir é $3/4$ de litro. Dividindo cada um dos três quartos em cinco partes, obtemos quinze vigésimos. Uma das cinco porções contém três vigésimos. Duas contêm seis.

$$
\frac25\cdot\frac34=\frac6{20}=\frac3{10}.
$$

Dois quintos de litro e dois quintos de três quartos de litro são quantidades diferentes. Na segunda pergunta, a palavra “de” identifica a medida a que se aplica o fator.

A regra se estende a numeradores negativos. Se $p=a/b$ e $q=c/d$, então $bp=a$ e $dq=c$. Multiplicando as duas igualdades e reagrupando os fatores, $(bd)(pq)=ac$. Como $bd$ é diferente de zero, $pq=ac/(bd)$. O sinal é decidido pelos produtos de inteiros.

## Dividir é recuperar um fator

Quantas porções de $1/2$ litro correspondem a $3/4$ de litro, admitindo parte de uma porção? Uma porção usa dois quartos. Sobra ainda um quarto, que corresponde à metade de outra porção. O quociente é $1+1/2=3/2$.

Multiplicar por $1/2$ toma a metade. **Dividir por $1/2$ dobra** o número, pois queremos contar quantas metades cabem na quantidade dada.

Para dividir $A$ por $c/d$, procuramos um número $x$ tal que $(c/d)x=A$. Se $c\ne0$ e $d\ne0$, temos

$$
\frac dc\cdot\frac cd=\frac{dc}{cd}=1.
$$

Multiplicando os dois lados da equação por $d/c$, sobra $1x=A(d/c)$. A conta mostra que só esse valor pode servir. Ele de fato serve, pois multiplicá-lo de volta por $c/d$ restitui $A$. É daí que vem a inversão do divisor.

Se $c=0$, a equação passa a $0x=A$. Com $A\ne0$ ela não tem solução. Com $A=0$ todos os valores servem. Nenhum dos dois casos define um quociente único.

:::tente
Um reservatório está com $3/8$ da capacidade. Depois de acrescentar 15 litros, passa a $5/8$. Que operação recupera a capacidade?
:::resposta
A variação de $2/8=1/4$ do total equivale a 15 litros. Procuramos $x$ com $x/4=15$. Dividindo $15$ por $1/4$, obtemos $60$ litros. A leitura passou de $22{,}5$ a $37{,}5$ litros, uma diferença de 15.
:::

## Uma expressão com duas barras de fração

$$
E=\frac{\frac34-\frac25}{\frac73+\frac12}.
$$

A barra principal agrupa tudo que está acima e tudo que está abaixo. Já calculamos o numerador, $7/20$. No denominador, $7/3+1/2=14/6+3/6=17/6$. Este valor é positivo, portanto podemos dividir.

$$
E=\frac7{20}\cdot\frac6{17}
=\frac7{10}\cdot\frac3{17}
=\frac{21}{170}.
$$

Na segunda passagem, dividimos por dois o numerador e o denominador do produto inteiro. Tentar cancelar o $7$ da soma $7/3+1/2$ com o $7$ que apareceu no numerador, por exemplo, deixaria de dividir o termo $1/2$ pelo mesmo fator. Só se cancela um fator de toda a expressão.

:::tente
Confira o resultado por multiplicação. Depois resolva a mesma expressão multiplicando, de saída, os dois andares por $60$. Por que a conta fica tão curta?
:::resposta
Temos $(21/170)(17/6)=21/60=7/20$. Na segunda solução, $60$ é múltiplo de todos os denominadores. O andar de cima vira $45-24=21$ e o de baixo $140+30=170$. Multiplicar ambos por $60$ equivale a multiplicar o quociente por $60/60=1$.
:::
