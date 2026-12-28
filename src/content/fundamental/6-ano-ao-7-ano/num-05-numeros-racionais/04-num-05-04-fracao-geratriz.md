---
id: num-05-numeros-racionais-num-05-04
topicId: num-05-numeros-racionais
title: Fração geratriz
difficulty: Médio
estimatedMinutes: 37
order: 4
summary: Reconhecer o período, deduzir a regra dos noves e dos zeros e conferir a fração pelos restos da divisão.
status: ready
goals:
  - Distinguir período de anteperíodo
  - Explicar a escolha dos multiplicadores
  - Verificar o resultado por divisão
prerequisites:
  - num-05-numeros-racionais-num-05-02
  - num-05-numeros-racionais-num-05-03
tags:
  - num-05-04
  - intermediario
canonicalIds:
  - NUM.05.04
---
# Fração geratriz

Um visor de oito casas mostra $0{,}33333333$. Pode ser o resultado de dividir 1 por 3. Também pode ser o número que alguém digitou, algarismo por algarismo. Há uma conta que distingue as duas situações. Se tomarmos três vezes o número digitado, obteremos $0{,}99999999$. Ainda falta $0{,}00000001$ para completar a unidade. Se tomarmos três vezes a terça parte da unidade, não falta nada.

A distinção está nos algarismos que **não aparecem** no visor. Escrevendo $0{,}\overline{3}$, comprometemo-nos a repetir o 3 indefinidamente. Uma **fração geratriz** de uma dízima é uma fração cujo valor é exatamente o número representado pela dízima. No caso de $0{,}\overline3$, tanto $1/3$ como $2/6$ servem. Costumamos dar a resposta na forma irredutível.

## Onde começa a repetição

Compare estas três escritas, lendo em voz alta alguns dos algarismos que viriam depois da vírgula.

| Escrita | Primeiras casas | O que se repete |
| --- | --- | --- |
| $0{,}213$ | $21300000\ldots$ | A escrita termina em 3 |
| $0{,}\overline{213}$ | $21321321\ldots$ | 213 desde a primeira casa |
| $0{,}2\overline{13}$ | $21313131\ldots$ | 13 depois de um 2 inicial |

Na terceira linha, o 2 pertence à parte decimal, mas fica fora do trecho que se repete. Chamamos **anteperíodo** ao trecho inicial de casas decimais que antecede a repetição. O menor bloco que se repete a partir daí chama-se **período**. A dízima é *simples* quando a repetição começa logo depois da vírgula e *composta* quando há anteperíodo.

A parte inteira não interfere nessa classificação. Tanto $0{,}\overline{27}$ como $8{,}\overline{27}$ têm período 27 e nenhuma casa de anteperíodo.

## A ideia de subtrair duas cópias

Comecemos com $x=0{,}\overline{7}$. A letra $x$ representa um número determinado. Queremos encontrar dois inteiros cujo quociente seja esse número.

Multiplicar por 10 faz cada algarismo passar a uma posição de valor dez vezes maior. O primeiro 7, que valia sete décimos, passa a valer sete unidades. À direita da vírgula continua uma sucessão de setes. Ora, já sabemos chamar essa parte de $x$.

$$
\begin{aligned}
10x &= 7{,}7777\ldots\\
x &= 0{,}7777\ldots
\end{aligned}
$$

Lidas em conjunto, as duas linhas dizem que $10x=7+x$. Retirando uma cópia de $x$ dos dois membros, sobram nove cópias de um lado e sete unidades do outro.

$$
10x-x=7,\qquad 9x=7,\qquad x=\frac79.
$$

Podemos conferir por divisão. Na primeira casa decimal, dividimos 70 por 9. Cabem 7, com resto $70-63=7$. Para obter a casa seguinte voltamos a dividir 70 por 9. O mesmo resto obriga a repetir a conta indefinidamente.

## Por que às vezes multiplicamos por 100?

Seja agora $x=0{,}\overline{27}$. Uma multiplicação por 10 produz $2{,}727272\ldots$. A nova parte decimal começa por 7. A antiga começa por 2. Subtraí-las ainda nos deixaria com uma parte decimal.

Para reencontrar o começo do bloco 27, desloquemos **duas** casas.

$$
\begin{aligned}
100x &= 27{,}272727\ldots\\
x &= 0{,}272727\ldots\\
99x &= 27.
\end{aligned}
$$

Logo $x=27/99=3/11$. O 99 apareceu porque de cem cópias retiramos uma. Um período de três casas nos levaria a $1000x-x$, portanto a 999 cópias.

:::tente
Em $0{,}\overline{05}$, um aluno desprezou o zero e escreveu $5/9$. Sem começar pela divisão, explique o erro e encontre a fração correta.
:::resposta
O primeiro algarismo após a vírgula é zero. O número é menor que um décimo, enquanto $5/9$ é maior que meio. O período tem **duas** casas. Se $x=0{,}050505\ldots$, então $100x=5{,}050505\ldots=5+x$. Daí $99x=5$ e $x=5/99$. O zero não muda o inteiro 05, mas muda o número de casas a deslocar.
:::

## A dízima composta, linha por linha

Voltemos a $x=0{,}2\overline{13}$. Se multiplicarmos diretamente por 100, obteremos $21{,}313131\ldots$. A parte que sobrou depois da vírgula não coincide com a de $x$. O 2 inicial só aparece uma vez.

Na primeira conta levaremos o 2 para a parte inteira. Assim, a parte decimal ficará periódica desde a primeira casa.

$$
10x=2{,}131313\ldots
$$

A partir **dessa linha**, avançamos um período inteiro. Como o período tem duas casas, multiplicamos $10x$ por 100. É daí que vem o 1000.

$$
100(10x)=1000x=213{,}131313\ldots
$$

Chamemos de $r$ a parte $0{,}131313\ldots$ comum às duas linhas. Escrevendo as parcelas separadamente, vê-se o que a subtração elimina.

$$
\begin{aligned}
1000x&=213+r\\
10x&=\phantom{21}2+r\\
1000x-10x&=(213-2)+(r-r)\\
990x&=211.
\end{aligned}
$$

Consequentemente, $x=211/990$. Em nenhum momento foi preciso arredondar $r$. Mesmo sem conhecer uma fração que o represente, sabemos que retirar de um número esse mesmo número dá zero.

### A divisão como prova da resposta

O numerador é menor que o denominador, portanto a parte inteira é zero. Para achar os décimos, trocamos as 211 unidades por 2110 décimos. A cada nova casa, multiplicamos por dez o resto anterior.

| Divisão | Algarismo obtido | Resto |
| --- | --- | --- |
| $2110\div990$ | 2 | $2110-1980=130$ |
| $1300\div990$ | 1 | $1300-990=310$ |
| $3100\div990$ | 3 | $3100-2970=130$ |

O resto 130 voltou. A próxima operação será novamente $1300\div990$. Produzirá 1, depois 3, depois 1. A conta recuperou inclusive o ponto em que começa a repetição.

:::geratriz

## A regra dos noves e dos zeros

Considere um número não negativo com $m$ casas antes do período, depois da vírgula, e um bloco repetido de $n$ casas, com $n\ge1$. A multiplicação por $10^m$ põe o bloco repetido junto à vírgula. Multiplicar por mais $10^n$ faz aparecer o mesmo bloco inteiro à esquerda.

Se $A$ é o inteiro formado pelos algarismos até o fim da primeira cópia do bloco e $B$ é o inteiro formado pelos algarismos anteriores a ela, as duas igualdades têm a forma

$$
\begin{aligned}
10^{m+n}x&=A+r,\\
10^m x&=B+r.
\end{aligned}
$$

Subtraindo e colocando $10^m$ em evidência, temos

$$
10^m(10^n-1)x=A-B.
$$

Podemos dividir por esse coeficiente porque $10^m$ é positivo e $10^n$ vale pelo menos 10. Assim,

$$
x=\frac{A-B}{10^m(10^n-1)}.
$$

A diferença $10^n-1$ se escreve com $n$ noves. O fator $10^m$ acrescenta $m$ zeros à direita. Eis a origem da regra. Ela dá uma fração que ainda pode admitir simplificação.

**Exemplo com parte inteira.** Em $12{,}04\overline{6}$ há duas casas de anteperíodo, 0 e 4, e uma casa de período. Temos $A=12046$ e $B=1204$. Logo

$$
\frac{12046-1204}{900}=\frac{10842}{900}=\frac{1807}{150}.
$$

Para um número negativo, faça o cálculo com o módulo e devolva o sinal ao resultado. Por exemplo, $-0{,}1\overline6=-(16-1)/90=-1/6$.

:::tente
Dois alunos leram a mesma dízima como $0{,}\overline{12}$ e $0{,}\overline{1212}$. Um obteve $12/99$ e o outro $1212/9999$. A escolha do bloco mais longo alterou o número?
:::resposta
Não. As sequências de algarismos são iguais. Mais precisamente, $1212=12\cdot101$ e $9999=99\cdot101$. Ao cancelar o fator comum obtemos a primeira fração. Dois algarismos bastam para escrever o período mínimo.
:::

## O caso em que a divisão termina

Para $x=0{,}\overline9$, o mesmo raciocínio dá $10x=9+x$, de onde $9x=9$ e $x=1$. Se a igualdade parece estranha, compare as diferenças.

$$
1-0{,}9=0{,}1,\quad
1-0{,}99=0{,}01,\quad
1-0{,}999=0{,}001.
$$

Cada escrita interrompida fica aquém de 1. A dízima inteira está acima de cada uma delas. Se sobrasse uma diferença positiva fixa, bastaria tomar casas suficientes para que $1/10^k$ fosse menor que essa diferença. Já o trecho de $k$ noves estaria mais perto de 1 que a própria dízima, o que é impossível. E a dízima não ultrapassa 1, como se vê também da equação $9x=9$.

Isso explica por que, ao conferir $0{,}24\overline9$ por divisão, aparece $0{,}25$. De fato, $(249-24)/900=225/900=1/4$. Uma mesma medida pode ter uma escrita decimal finita e outra com uma sucessão de noves.

## A dízima como soma de parcelas cada vez menores

Volte a $0{,}2\overline{13}$. Em vez de subtrair duas cópias, separe os blocos pelo valor que cada um ocupa. O primeiro 13 vale treze milésimos. O segundo foi deslocado duas casas para a direita e vale a centésima parte do primeiro. Com três blocos completos temos

$$
0{,}2131313=\frac2{10}+\frac{13}{1000}
+\frac{13}{100000}+\frac{13}{10000000}.
$$

Para entender o que significa acrescentar blocos indefinidamente, comece com um número finito $N$ deles. Chame de $S_N$ a soma dos blocos, sem o $2/10$ inicial. Se dividirmos $S_N$ por 100, cada parcela passa a ocupar a posição da seguinte. Subtraindo as somas finitas, as parcelas comuns desaparecem,

$$
S_N-\frac{S_N}{100}
=\frac{13}{1000}\left(1-\frac{1}{100^N}\right).
$$

A divisão por $99/100$ dá $S_N=(13/990)(1-1/100^N)$. O número proposto para a soma infinita dos blocos é $13/990$. Quanto falta para atingi-lo? A diferença exata é $13/(990\cdot100^N)$. Podemos torná-la menor que qualquer tolerância positiva tomando $N$ grande o suficiente. É nesse sentido que a soma infinita vale $13/990$. Com o anteperíodo, recuperamos $2/10+13/990=211/990$.

Este cálculo explica também a existência do número que representamos por uma escrita decimal sem fim. Trabalhe primeiro com o valor absoluto e recoloque o sinal no fim. Cortando a escrita depois de $k$ casas, todos os cortes posteriores ficam entre esse valor e esse valor acrescido de $1/10^k$. O maior aumento possível corresponde a completar as casas restantes com noves. Para cada corte finito vale a desigualdade, pois nove décimos mais nove centésimos e assim por diante até a posição $m$ somam $1-1/10^m$. Esses intervalos fechados ficam encaixados e sua largura tende a zero. A [construção dos reais e o teorema dos intervalos encaixados](?leitura=fundamentos-aritmetica-09&secao=intervalos-encaixados-e-sequencias-reais) garantem a existência de um único ponto comum.

:::tente
Para $0{,}\overline{09}$, qual é a diferença exata entre a dízima e o corte $0{,}0909$? Seria suficiente ler quatro casas se o erro permitido fosse menor que um milésimo?
:::resposta
O primeiro bloco vale $9/100$ e a razão é $1/100$. A mesma subtração dá a soma $(9/100)/(1-1/100)=1/11$. Após dois blocos falta $1/(11\cdot100^2)=1/110000$. É um erro menor que $1/1000$. A precisão pedida permite quatro casas, embora a igualdade exata exija distinguir o corte da dízima inteira.
:::

O capítulo de [séries infinitas](?leitura=geometric-progression&secao=series-infinitas-e-somas-parciais) mostra por que nem toda sequência de parcelas cada vez menores pode ser somada dessa maneira.
