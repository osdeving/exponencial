---
id: cal-01-limites-e-continuidade-cal-01-01
topicId: cal-01-limites-e-continuidade
title: Ideia intuitiva de limite
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Separar o comportamento perto de um ponto do valor nesse ponto.
status: ready
goals:
  - Separar o comportamento perto de um ponto do valor nesse ponto
prerequisites:
tags:
  - cal-01-01
canonicalIds:
  - CAL.01.01
---
## Até onde podemos aproximar a saída?

Uma máquina recebe $x$, calcula $x^2-1$ e divide o resultado por $x-1$. Para a entrada $1$ ela para na divisão $0/0$. Ainda assim, a tabela deixa uma suspeita sobre as entradas vizinhas.

| Entrada | Saída |
| --- | --- |
| $0{,}9$ | $1{,}9$ |
| $0{,}999$ | $1{,}999$ |
| $1{,}001$ | $2{,}001$ |
| $1{,}1$ | $2{,}1$ |

Parece que podemos fazer a saída ficar tão perto de 2 quanto quisermos. Uma tabela, por extensa que seja, só permite examinar alguns casos. Para cobrir todas as entradas próximas, precisamos de uma relação entre os dois erros.

Considere $f(x)=(x^2-1)/(x-1)$. Se $x\ne1$, a fatoração $x^2-1=(x-1)(x+1)$ permite cancelar o fator e obter $x+1$. A expressão original continua indefinida em 1.

O limite $\lim_{x\to a}f(x)=L$ descreve o que acontece com as saídas ao tomar entradas do domínio arbitrariamente próximas de $a$, diferentes de $a$. Supomos que tais entradas existam.

## Exemplo resolvido

Para $x=0{,}99$ e $1{,}01$, as saídas são $1{,}99$ e $2{,}01$. Mais precisamente, para $x\ne1$, $\lvert f(x)-2\rvert=\lvert x-1\rvert$. Para garantir erro menor que qualquer tolerância positiva, basta tomar a distância a 1 menor que essa tolerância. O limite é 2.

Em $x/\lvert x\rvert$ perto de zero, os valores à esquerda são $-1$ e à direita são 1. Não existe limite bilateral, pois não há uma única saída da qual ambos se aproximem.

Um limite pela esquerda usa apenas $x<a$ e se escreve $\lim_{x\to a^-}f(x)$. Pela direita, $x>a$ e escrevemos $\lim_{x\to a^+}f(x)$. Se existem entradas arbitrariamente próximas dos dois lados, o limite bilateral finito existe exatamente quando os dois laterais existem e coincidem. De fato, a mesma margem do limite bilateral serve para cada lado. No sentido inverso, dadas duas margens que garantem o erro pedido, usar a menor cobre ambos os lados.

## Quem escolhe a margem de erro?

Tome outra máquina, $g(x)=3x-1$. Perto de $x=2$ esperamos uma saída próxima de 5. Se precisamos de erro menor que um centésimo, até onde podemos variar a entrada? Da igualdade

$$
|g(x)-5|=|3x-6|=3|x-2|
$$

concluímos que basta impor $|x-2|<0{,}01/3$. Se a precisão pedida aumentar mil vezes, reduzimos a margem de entrada na mesma proporção.

Essa ordem das escolhas é a chave da definição. Para **cada** tolerância $\varepsilon>0$ na saída, deve existir uma margem $\delta>0$ tal que, para **todo** $x$ do domínio,

$$
0<|x-a|<\delta \ \Longrightarrow\ |f(x)-L|<\varepsilon.
$$

Na segunda máquina serve $\delta=\varepsilon/3$. A condição $0<|x-a|$ exclui apenas o próprio ponto, permitindo valores dos dois lados quando existirem.

:::tente
Se programarmos a primeira máquina para devolver 47 exatamente em $x=1$, quanto valerá o limite quando $x$ tender a 1?
:::resposta
Continuará valendo 2. Nenhuma das entradas usadas na condição $0<|x-1|<\delta$ mudou de saída. Já o valor da nova função em 1 será 47.
:::

## Escolher delta quando o erro tem dois fatores

Vamos provar que $\lim_{x\to3}x^2=9$. Para uma tolerância de $0{,}07$ na saída, a distância de $x$ até 3 precisa ser pequena. O problema é que a igualdade

$$
|x^2-9|=|x-3|\,|x+3|
$$

ainda tem um fator variável. Escrever $\delta=0{,}07/|x+3|$ inverteria a ordem das escolhas. A margem precisa estar determinada **antes** de recebermos o valor de $x$.

Primeiro imponha a restrição provisória $|x-3|<1$. Ficamos com $2<x<4$ e, portanto, $|x+3|<7$. Agora $|x-3|<0{,}01$ basta, pois o erro será menor que $7\cdot0{,}01=0{,}07$.

Na prova para qualquer tolerância, conservamos as duas restrições. Dado $\varepsilon>0$, escolha

$$
\delta=\min\{1,\varepsilon/7\}.
$$

Se $0<|x-3|<\delta$, então $|x+3|<7$ pela primeira restrição, e $|x^2-9|<7(\varepsilon/7)=\varepsilon$ pela segunda. Mesmo para uma tolerância grande, quando $\varepsilon/7$ passa de 1, o primeiro limite continua garantindo a estimativa do fator variável.

O mesmo raciocínio vale em qualquer ponto $a$. Se $|x-a|<1$, a desigualdade triangular dá $|x+a|\le |x-a|+2|a|<1+2|a|$. Logo $\min\{1,\varepsilon/(1+2|a|)\}$ serve para provar que $x^2$ tende a $a^2$. Esse valor é uma escolha suficiente. Não precisamos encontrar o maior possível.

:::tente
Mostre diretamente que $x^2+2x$ tende a 8 quando $x$ tende a 2. Se $\varepsilon=0{,}014$, indique uma margem numérica.
:::resposta
O erro é $|(x-2)(x+4)|$. Sob $|x-2|<1$, vale $1<x<3$ e $|x+4|<7$. Tome $\delta=\min\{1,\varepsilon/7\}$. Com $0<|x-2|<\delta$, o erro é menor que $7\delta\le\varepsilon$. Para a tolerância pedida, serve $0{,}002$.
:::

## Afastar o denominador de zero

Em $\lim_{x\to2}1/x=1/2$, a diferença se escreve

$$
\left|\frac1x-\frac12\right|=\frac{|x-2|}{2|x|}.
$$

Precisamos limitar a fração por cima, portanto o denominador precisa de um limite **por baixo**. A condição $|x-2|<1$ assegura $x>1$. O erro fica menor que $|x-2|/2$. A escolha $\delta=\min\{1,2\varepsilon\}$ conclui a prova.

Para $a\ne0$, use uma vizinhança de raio $|a|/2$. De $|a|\le|x|+|x-a|$ segue $|x|>|a|/2$. Assim,

$$
\left|\frac1x-\frac1a\right|
=\frac{|x-a|}{|x|\,|a|}
\le\frac{2|x-a|}{|a|^2}.
$$

Basta tomar $\delta=\min\{|a|/2,\varepsilon |a|^2/2\}$. Em $a=0$ a primeira margem se anularia, sinal de que a hipótese tem função precisa na prova.

:::tente
Em $x\to0^+$, prove que $\sqrt x$ tende a zero. Por que a regra de dividir por uma estimativa de $\sqrt x$ não é necessária aqui?
:::resposta
Queremos $\sqrt x<\varepsilon$. Como os dois lados são não negativos, isso equivale a $x<\varepsilon^2$. Portanto tome $\delta=\varepsilon^2$. Para toda entrada do domínio com $0<x<\delta$, a desigualdade vale. Elevar ao quadrado conservou a ordem e resolveu o problema diretamente.
:::

## Combinar dois limites sem adivinhar uma margem comum

Suponha que $f(x)\to L$ e $g(x)\to M$ quando $x\to a$, em um domínio comum com entradas arbitrariamente próximas de $a$. Dizer que as duas estimativas valem ao mesmo tempo tem uma tradução precisa. Escolha uma margem para cada uma e use a menor delas.

Na soma, peça erro menor que $\varepsilon/2$ em cada parcela. Como

$$
|(f+g)-(L+M)|\le |f-L|+|g-M|,
$$

o erro total fica abaixo de $\varepsilon$. Para a diferença basta trocar o sinal da segunda parcela. Nas fórmulas abreviamos $f(x)$ e $g(x)$ por $f$ e $g$.

Para o produto, adicione e subtraia $fM$. Então

$$
|fg-LM|\le |f|\,|g-M|+|M|\,|f-L|.
$$

Uma margem inicial que assegure $|f-L|<1$ garante $|f|\le|L|+1$. Peça ainda $|g-M|<\varepsilon/[2(|L|+1)]$ e $|f-L|<\varepsilon/[2(|M|+1)]$. As duas parcelas ficarão menores que $\varepsilon/2$. A menor das três margens serve. O acréscimo de 1 nos denominadores permite inclusive $L=0$ ou $M=0$.

Para o quociente, suponha $M\ne0$. Peça $|g-M|<|M|/2$, o que garante $|g|>|M|/2$. Na estimativa do recíproco da seção anterior, substitua $x$ por $g$ e $a$ por $M$. Como podemos fazer $|g-M|$ tão pequeno quanto quisermos, $1/g\to1/M$. Multiplicar por $f$ dá $f/g\to L/M$.

Essas regras permitem formar um polinômio a partir dos limites de $x$ e das constantes. Justificam também substituir a entrada diretamente numa fração de polinômios quando o denominador não se anula. Se ele zera, a regra deixa a questão em aberto. A primeira máquina desta aula tinha limite mesmo com essa dificuldade.

:::tente
Mostre que $x^2\sin(1/x)$ tende a zero quando $x\to0$, sem usar uma regra que exija um limite para o seno.
:::resposta
Como $|\sin(1/x)|\le1$, o módulo do produto não supera $x^2$. Tome $\delta=\sqrt\varepsilon$. Para $0<|x|<\delta$, o erro fica abaixo de $\varepsilon$. Essa é a ideia do confronto. Um erro complicado fica controlado por uma quantidade mais simples que tende a zero.
:::

## Como negar a existência de um limite

Dois valores diferentes $L,M$ não podem ser limites da mesma função no mesmo ponto. Escolha $\varepsilon=|L-M|/3$. Numa entrada suficientemente próxima, os dois erros precisariam ficar abaixo dessa margem. Mas $|L-M|\le |L-f(x)|+|f(x)-M|$ ficaria menor que dois terços de si mesmo.

Para refutar um candidato $L$, basta apresentar **uma** tolerância positiva para a qual **toda** margem de entrada deixa passar pelo menos um erro maior ou igual à tolerância. Para negar a existência de limite finito, faça isso para cada candidato real.

Na função $f(x)=x/|x|$ perto de zero, tome $\varepsilon=1$. Se $L\ge0$, para qualquer $\delta>0$ use $x=-\delta/2$. A saída é $-1$ e o erro é pelo menos 1. Se $L<0$, use $x=\delta/2$. A saída é 1 e o erro supera 1. Nenhum candidato serve.

:::tente
Prove pela negação da definição que $1/x^2$ não tem limite real quando $x\to0$. Para um candidato $L$ arbitrário, faça o erro superar 1.
:::resposta
Dada qualquer margem $\delta>0$, escolha $x=\min\{\delta/2,1/\sqrt{|L|+2}\}$. Temos $0<x<\delta$ e $1/x^2\ge |L|+2$. Logo $|1/x^2-L|\ge2$. A tolerância 1 falha para todas as margens, qualquer que seja o real $L$.
:::
