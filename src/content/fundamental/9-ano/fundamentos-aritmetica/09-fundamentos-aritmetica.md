---
id: fundamentos-aritmetica-09
topicId: fundamentos-aritmetica
title: Raízes, irracionais e completude
difficulty: Difícil
estimatedMinutes: 55
order: 9
summary: Uma medida que nenhuma fração alcança
status: ready
goals:
  - A insuficiência dos números racionais
  - Aproximações por falta e por excesso
  - O supremo e a raiz quadrada de 2
prerequisites:
  - fundamentos-aritmetica-08
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.11.01
  - NUM.11.07
  - NUM.11.08
  - NUM.11.09
---
## A insuficiência dos números racionais

Um editor de desenho armazena cada comprimento como uma fração de inteiros. Um quadrado com lado de $3/2$ unidade tem área de $9/4$ unidades quadradas. Para desenhar um quadrado de área 2, o editor precisa de um comprimento positivo $x$ que satisfaça $x^2=2$.

Tente escrever esse comprimento como $p/q$, com $p,q$ inteiros positivos sem divisor comum maior que 1. Se alguma fração servisse, sua forma reduzida também serviria. Multiplicando $p^2/q^2=2$ por $q^2$, obtemos

$$
p^2=2q^2.
$$

Pela divisão euclidiana por 2, um inteiro é da forma $2k$ ou $2k+1$, conforme o resto seja 0 ou 1. No primeiro caso diz-se *par* e no segundo, *ímpar*. O quadrado de um ímpar é ímpar, pois $(2k+1)^2=2(2k^2+2k)+1$. Como $p^2$ é par, $p$ precisa ser par. Substitua $p=2r$. De $4r^2=2q^2$ segue $q^2=2r^2$, portanto $q$ também é par. Isso contradiz a escolha de uma fração reduzida.

Acabamos de excluir todos os candidatos racionais de uma vez. Aumentar a capacidade dos inteiros no programa não resolve o problema da representação exata.

## Aproximações por falta e por excesso

O programa ainda pode fornecer limites seguros. Mantenha dois racionais positivos $u,v$ com $u^2<2<v^2$. Comece em 1 e 2 e teste o ponto médio $m=(u+v)/2$. Se $m^2<2$, troque $u$ por $m$. Se $m^2>2$, troque $v$ por $m$. A igualdade está excluída pela prova anterior.

Nas duas primeiras rodadas, $1{,}5^2=2{,}25$ reduz o limite superior e $1{,}25^2=1{,}5625$ eleva o inferior. Em cada rodada, um intervalo fica contido no anterior e a largura cai à metade. Após $k$ rodadas ela vale $1/2^k$.

Uma **cota superior** é um número maior ou igual a todos os valores de um conjunto. Considere os racionais positivos $r$ com $r^2<2$. Cada $v$ do procedimento é uma cota superior. De fato, se $r\ge v$, então $r^2\ge v^2>2$. Usamos que, entre positivos, aumentar um fator de cada vez aumenta o produto.

## O supremo e a raiz quadrada de 2

Seja $A$ o conjunto dos racionais positivos cujo quadrado é menor que 2. Na etapa $k$, escrevamos $u_k$ e $v_k$ para os limites inferior e superior obtidos. Temos $u_k\in A$, e $v_k$ é cota superior de $A$. Qualquer menor cota superior $s$, se existir, terá necessariamente de satisfazer $u_k\le s\le v_k$ para todo $k$.

Como $s^2$ e 2 pertencem ao intervalo de $u_k^2$ a $v_k^2$, a distância entre ambos não excede o comprimento desse intervalo. Assim,

$$
|s^2-2|\le v_k^2-u_k^2
=(v_k-u_k)(v_k+u_k)\le\frac4{2^k}.
$$

A última desigualdade usa $v_k-u_k=1/2^k$ e o fato de ambos os extremos serem no máximo 2. Uma largura de $1/2^k$, por si só, controla o erro na medida do lado. A fatoração acima é o passo que controla o erro na área.

### Por que a diferença só pode ser zero

Por indução, $2^k\ge k+1$ para todo natural $k$. No caso inicial vale a igualdade. Se $2^k\ge k+1$, então $2^{k+1}\ge2k+2\ge k+2$. Se $e=|s^2-2|$ fosse um racional positivo, poderíamos escolher um natural $k>4/e$. Com efeito, qualquer racional positivo escrito como $p/q$, com $p,q$ naturais positivos, é menor que $p+1$. Teríamos $4/2^k\le4/(k+1)<e$, contrariando a estimativa.

Portanto, se houvesse em $\mathbb Q$ uma menor cota superior para $A$, ela teria quadrado 2. A prova de irracionalidade exclui tal número. O conjunto $A$ tem cotas superiores racionais, mas nenhuma é a menor.

### O que a completude acrescenta

Os **reais** estendem os racionais preservando as regras de cálculo e de ordem. Usaremos primeiro a **completude** para obter a raiz. Mais adiante, construímos os reais e demonstramos essa propriedade. Todo conjunto não vazio de reais com cota superior possui uma menor cota superior real, chamada **supremo**.

Dessa propriedade decorre que os naturais superam qualquer número real fixado. Se fossem limitados, teriam supremo real $L$. Como $L-1$ não seria cota superior, algum natural $n$ o superaria. Mas então $n+1>L$, em contradição com a escolha de $L$.

Visto como subconjunto dos reais, $A$ contém 1 e tem cota superior 2. Logo existe $s=\sup A$. A estimativa para $|s^2-2|$ continua válida e, pelo argumento anterior, podemos escolher $k>4/e$ mesmo que $e$ seja um real positivo qualquer. Concluímos que $s^2=2$. Como $s\ge1$ e o quadrado é estritamente crescente entre positivos, esse $s$ é a única solução positiva. Indicamo-lo por $\sqrt2$. Ele é o supremo de $A$, mas não pertence a $A$.

:::tente
Depois de sete divisões ao meio, que erro máximo se pode garantir para a aproximação de $\sqrt2$ pelo ponto médio do intervalo que restou? Esse ponto pode ser a própria raiz?
:::resposta
O intervalo tem largura $1/2^7=1/128$. Do ponto médio até qualquer uma das pontas a distância é $1/256$. Como a raiz fica estritamente entre as pontas, o erro é menor que $1/256$. O ponto médio é racional por ser a soma de dois racionais dividida por 2. A prova inicial exclui que ele seja a raiz.
:::

## Como construir um real a partir de aproximações racionais

A prova anterior mostrou o que se ganha com a completude. Falta justificar que existe um sistema numérico com essa propriedade. Para construí-lo, voltemos aos intervalos racionais que cercam o lado do quadrado de área 2. Use, por enquanto, só as contas com frações. Mesmo sem conhecer o lado, sabemos que duas extremidades esquerdas escolhidas após o décimo corte distam no máximo $1/1024$. Podemos tornar esse limite tão pequeno quanto desejarmos, escolhendo a partir de que corte vamos observar as extremidades.

Uma **sequência** de racionais associa a cada índice natural $n$ um número racional $a_n$. Dizemos que é **de Cauchy** se para toda tolerância racional $\varepsilon>0$ há um índice $N$ tal que

$$
m,n\ge N\ \Longrightarrow\ |a_m-a_n|<\varepsilon.
$$

O mesmo $N$ tem de servir a todos os pares de índices daí em diante. A exigência permite comparar aproximações entre si sem pressupor que o número procurado já exista. As extremidades esquerdas formam uma sequência de Cauchy porque, depois do corte $N$, todas pertencem ao mesmo intervalo de largura $1/2^N$. Basta escolher $N$ com $1/2^N<\varepsilon$.

Uma sequência $e_n$ **tende a zero** se, para toda tolerância positiva, $|e_n|$ acaba ficando abaixo dela e permanece abaixo. As extremidades esquerdas e direitas dos nossos intervalos são duas sequências diferentes, mas a diferença entre elas tende a zero. Usaremos essa observação como critério de igualdade.

### O número e seus representantes

Para sequências de Cauchy de racionais, escreva $a\sim b$ se $a_n-b_n$ tende a zero. Uma sequência é equivalente a si própria e trocar a ordem só muda o sinal da diferença. Se $a\sim b$ e $b\sim c$, exija que cada diferença tenha módulo menor que $\varepsilon/2$. Depois do maior dos dois índices necessários, a desigualdade triangular dá

$$
|a_n-c_n|\le |a_n-b_n|+|b_n-c_n|<\varepsilon.
$$

Temos uma relação de equivalência. Definimos um **número real** como uma classe $[a]$ de sequências de Cauchy equivalentes. O racional $r$ fica representado pela sequência constante $r,r,r,\ldots$. Constantes distintas não são equivalentes, pois a diferença fixa entre elas não pode ficar abaixo de toda tolerância positiva.

A representação não é única. A sequência $1/(n+1)$ também representa zero. Já a sequência alternada $1,-1,1,-1,\ldots$ nem sequer é de Cauchy. Por mais tarde que comecemos a observar, aparecem dois termos separados por 2.

:::tente
Uma sequência de Cauchy é alterada nos primeiros mil termos. Pode deixar de ser de Cauchy ou passar a representar outro número? E se somarmos $1/1000$ a todos os termos?
:::resposta
Para qualquer tolerância, basta usar um índice posterior às alterações e ao índice original exigido. A diferença entre as sequências é então zero. Somar uma constante a todos os termos preserva as distâncias entre os termos de uma mesma sequência, logo preserva a condição de Cauchy. Contudo a diferença entre a nova e a antiga passa a ser $1/1000$, que nunca fica abaixo de $1/2000$. O número representado mudou.
:::

## Operações e ordem nas classes de Cauchy

Toda sequência de Cauchy é limitada. Escolha a tolerância 1. A partir de certo $N$, os termos ficam a menos de uma unidade de $a_N$. O módulo deles é menor que $|a_N|+1$. Para abranger também o começo, tome o maior entre esse limite e os módulos dos poucos termos anteriores.

Somamos e multiplicamos termo a termo. Para a soma, o argumento das duas metades de $\varepsilon$ mostra que a sequência obtida é de Cauchy e que trocar os representantes conserva a classe. Para o produto, escolha um racional $M\ge1$ que limite os módulos de todos os termos das sequências envolvidas. Somando e subtraindo $a_n b_m$,

$$
\begin{aligned}
|a_nb_n-a_mb_m|
&\le |a_n|\,|b_n-b_m|\\
&\quad+|b_m|\,|a_n-a_m|.
\end{aligned}
$$

Se as duas diferenças à direita forem menores que $\varepsilon/(2M)$, o resultado será menor que $\varepsilon$. A mesma estimativa vale trocando $a_m,b_m$ por $a'_n,b'_n$, representantes equivalentes. Logo o produto independe dos representantes. O oposto é dado por $-a_n$. As leis associativas, comutativas e distributiva são igualdades válidas a cada índice nos racionais e, portanto, valem entre as classes. Os neutros são as classes constantes 0 e 1.

### Por que o inverso existe

Se $[a]\ne0$, existe um racional $\delta>0$ tal que, por mais adiante que comecemos, encontramos um termo com $|a_m|\ge\delta$. Essa é a negação precisa de tender a zero. Escolha $N$ de modo que dois termos com índices a partir de $N$ distem menos de $\delta/2$. Fixe um desses $m\ge N$ com $|a_m|\ge\delta$. Todos os termos a partir de $N$ têm o mesmo sinal de $a_m$ e módulo maior que $c=\delta/2$.

Defina $b_n=1/a_n$ a partir de $N$ e use 0 nos poucos índices anteriores. Para $n,m\ge N$,

$$
|b_n-b_m|=\frac{|a_n-a_m|}{|a_na_m|}
\le\frac{|a_n-a_m|}{c^2}.
$$

Para obter erro menor que $\varepsilon$, basta exigir no numerador erro menor que $c^2\varepsilon$. Assim $b$ é de Cauchy. Como $a_nb_n$ vale 1 a partir de $N$, $[b]$ é o inverso procurado. A unicidade do inverso, demonstrada para qualquer corpo, garante que outra escolha produzirá a mesma classe.

### Sinal, comparação e aproximação

Uma classe é positiva quando, a partir de certo índice, seus termos superam um mesmo racional $c>0$. Exigir apenas termos positivos seria insuficiente, como mostra $1/(n+1)$. Ao substituir a sequência por outra equivalente, o erro acaba ficando abaixo de $c/2$. A nova sequência supera $c/2$ e o sinal é preservado.

A prova do inverso mostrou que toda classe diferente de zero é positiva ou tem oposto positivo. As duas condições não podem ocorrer simultaneamente. Somas e produtos de positivos continuam positivos, pois podemos somar ou multiplicar suas cotas inferiores positivas. Definindo $x<y$ quando $y-x$ é positivo, obtemos uma ordem total. Por exemplo, $x<y<z$ implica $z-x=(z-y)+(y-x)>0$. Somar a mesma quantidade conserva a diferença e multiplicar por positivo preserva seu sinal.

Uma consequência útil é que toda classe $x$ fica entre dois inteiros. Basta escolher um inteiro acima de uma cota superior racional para os módulos dos termos de uma sequência representante. Além disso, para qualquer racional $\varepsilon>0$, um termo suficientemente adiantado $a_N$ satisfaz $|x-a_N|<\varepsilon$. Com efeito, faça $|a_n-a_N|<\varepsilon/2$ para $n\ge N$. A folga de pelo menos $\varepsilon/2$ nos dois extremos assegura a desigualdade estrita entre as classes.

## A prova da completude

Seja $E$ um conjunto não vazio de reais com alguma cota superior. Escolha uma extremidade inteira $l_0$ abaixo de um elemento de $E$ e outra $u_0$ acima de uma cota superior. Acabamos de justificar a existência desses inteiros sem usar a completude. O extremo esquerdo não é cota superior, e o direito é.

Divida o intervalo ao meio. Se o ponto médio for cota superior de $E$, conserve a metade esquerda. Caso contrário, conserve a direita. Essa escolha define intervalos encaixados de extremos racionais $l_n,u_n$ com largura $(u_0-l_0)/2^n$. Em cada etapa, $l_n$ continua sem ser cota superior e $u_n$ continua sendo cota superior. A prova descreve quais intervalos existem. Para um conjunto arbitrário, decidir se um número é cota superior pode não ser uma tarefa computável.

A largura tende a zero. Duas extremidades esquerdas de etapas posteriores ficam no mesmo intervalo, portanto $(l_n)$ é de Cauchy. O mesmo vale para $(u_n)$. A diferença tende a zero e as duas representam uma única classe $s$. Para cada $n$, temos $l_n\le s\le u_n$. De fato, todos os termos seguintes das duas sequências estão nesse intervalo, o que exclui uma diferença de sinal contrário separada de zero.

Se algum $x\in E$ fosse maior que $s$, a diferença $x-s$ superaria um racional positivo, pela definição do sinal. Escolha uma etapa em que a largura seja menor que esse racional. Teríamos $u_n<x$, impossível para uma cota superior. Logo $s$ é cota superior.

Se $t<s$, faça a largura menor que $s-t$ pelo mesmo argumento. Então $l_n>t$. Como $l_n$ não é cota superior, existe $x\in E$ com $x>l_n>t$. Assim, nenhuma cota menor que $s$ serve. Provamos que $s=\sup E$. Fica demonstrada, neste modelo dos reais, a propriedade que usamos para encontrar a raiz de 2.

### Intervalos encaixados e sequências reais

Considere agora intervalos fechados de extremos reais $[a_n,b_n]$, cada qual contido no anterior. O conjunto das pontas esquerdas é limitado por $b_0$. Seu supremo $s$ fica acima ou no nível de cada $a_n$. Cada $b_n$ limita todas as pontas esquerdas, inclusive as anteriores, portanto $s\le b_n$. Há um ponto comum. Se as larguras tendem a zero, dois pontos comuns distintos seriam separados por uma distância maior que alguma largura. Então o ponto é único. Fechar as pontas importa. Os intervalos $(0,1/n)$, para $n\ge1$, não têm ponto comum.

Também toda sequência de Cauchy de **reais** converge. Para a cauda de índices $k\ge n$, tome o ínfimo $a_n$ e o supremo $b_n$ de seus termos. O ínfimo é a maior cota inferior, obtida tomando o oposto do supremo dos opostos. As caudas são limitadas pelo argumento da tolerância 1. Os intervalos assim obtidos ficam encaixados. Se todos os termos da cauda distam menos de $\varepsilon/3$ do primeiro, a largura é no máximo $2\varepsilon/3$. Portanto há um único ponto comum e, de certa etapa em diante, todo termo dista dele menos que $\varepsilon$. É o que significa convergir para esse ponto.

:::tente
Um algoritmo fornece intervalos fechados encaixados com larguras $3/2^n$. Demonstre que escolher em cada etapa qualquer ponto do intervalo produz uma sequência que converge ao mesmo número. A conclusão ainda vale se todas as larguras forem 3?
:::resposta
As larguras tendem a zero, logo existe um único ponto comum $s$. Qualquer escolha $x_n$ dista de $s$ no máximo $3/2^n$. Dada uma tolerância, todas as escolhas posteriores à primeira largura menor que ela satisfazem a exigência. Se todos os intervalos forem $[0,3]$, as escolhas constantes 0 e 3 já dão limites distintos, e alterná-las não dá limite algum.
:::

## Racionais e irracionais em qualquer intervalo

Dados reais $x<y$, escolha um natural positivo $n>1/(y-x)$. Há um menor inteiro $m$ estritamente acima de $nx$. Basta usar dois limites inteiros para $nx$ e procurar entre os inteiros desse intervalo, estendendo a ponta direita em uma unidade. Como $m-1\le nx<m$, vale

$$
x<\frac mn\le x+\frac1n<y.
$$

Esse argumento produz um racional em qualquer intervalo aberto. Para obter um irracional, encontre um racional $r$ entre $x-\sqrt2$ e $y-\sqrt2$. Somando $\sqrt2$, temos $x<r+\sqrt2<y$. Se a soma fosse racional, subtrair $r$ tornaria $\sqrt2$ racional. Isso contradiz a prova que iniciou a aula.

:::tente
Dê, sem usar uma expansão decimal da raiz, um irracional entre $1/3$ e $1/2$.
:::resposta
Como $1<\sqrt2<2$, basta dividir a desigualdade por 12 e acrescentar $1/3$. O número $1/3+\sqrt2/12$ é maior que $1/3$ e menor que $1/3+2/12=1/2$. Se fosse racional, poderíamos retirar $1/3$ e multiplicar por 12, obtendo uma fração para $\sqrt2$.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. V, pp. 215–238.
