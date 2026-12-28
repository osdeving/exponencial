---
id: geometric-progression
topicId: progressions
title: Progressão Geométrica
difficulty: Difícil
estimatedMinutes: 53
order: 3
summary: Fator constante, somas finitas e condição de convergência de uma PG.
status: ready
goals:
  - Calcular razão geométrica
  - Encontrar termos
  - Comparar PA e PG
prerequisites:
tags:
canonicalIds:
  - ALG.10.06
  - ALG.10.07
  - ALG.10.08
  - ALG.10.09
---
Na sequência $3,6,12,24,\ldots$, dobra-se o termo anterior. Uma progressão geométrica, ou PG, satisfaz $a_{n+1}=qa_n$ para uma constante $q$. As $n-1$ multiplicações dão $a_n=a_1q^{n-1}$ para $n\ge2$. A recorrência admite ainda $q=0$, quando todos os termos após o primeiro se anulam.

Se $S_n=a_1+\cdots+a_n$, então $qS_n=a_2+\cdots+a_{n+1}$. Subtrair cancela os termos comuns e dá $(1-q)S_n=a_1(1-q^n)$. Portanto

$$
S_n=a_1\frac{1-q^n}{1-q}\quad(q\ne1).
$$

## Somar cancelando os termos comuns

Em $8+4+2+1$, a razão é $1/2$. Para $n=4$ obtemos $8(1-1/16)/(1/2)=15$. Continuando indefinidamente, as somas são $16(1-2^{-n})$ e se aproximam de $16$. Nenhuma soma parcial é exatamente $16$.

Em geral, se $|q|<1$, então $q^n$ tende a zero. Para $0<|q|<1$, escreva $1/|q|=1+t$ com $t>0$. Então $|q|^n\le1/(1+nt)$ pelo desenvolvimento de $(1+t)^n$. A soma infinita, definida pelo limite das somas parciais, vale $a_1/(1-q)$.

Se $q=1$, a soma finita é $na_1$. Se $a_1\ne0$ e $|q|\ge1$, os termos não tendem a zero. Isso impede a convergência, pois a diferença de duas somas parciais consecutivas deveria tender a zero.

## O sinal da razão

Sabendo que $a_1=2$ e $a_3=18$, temos $2q^2=18$. Tanto $q=3$ como $q=-3$ funcionam. No primeiro caso a sequência começa em $2,6,18$. No segundo, começa em $2,-6,18$. Conhecer duas posições separadas por um número par de passos pode deixar o sinal da razão indeterminado.

Em três termos consecutivos $u,v,w$ temos $v=uq$ e $w=uq^2$. Multiplicando $u$ por $w$, obtemos $u^2q^2=v^2$. Por isso, se os três termos forem positivos, o central é a média geométrica $\sqrt{uw}$. Sem essa condição, $v$ também pode ser negativo.

## Uma dízima escrita como soma

As casas decimais de $0{,}\overline{27}$ dão a soma $27/100+27/100^2+27/100^3+\cdots$. Cada parcela desloca o mesmo bloco duas casas para a direita. A razão é $1/100$, portanto o limite das somas parciais é

$$
\frac{27/100}{1-1/100}=\frac{27}{99}=\frac{3}{11}.
$$

O cancelamento entre $S_n$ e $qS_n$ tem a mesma origem que o cancelamento das caudas ao calcular uma fração geratriz.

## Parcelas iguais em datas distintas

Ao fim de cada mês, depositam-se $100$ unidades numa conta que cresce $1\%$ ao mês. Logo após o terceiro depósito, a primeira parcela passou por duas atualizações, a segunda por uma e a última por nenhuma. O saldo é $100(1{,}01)^2+100(1{,}01)+100=303{,}01$.

Escrevendo as parcelas da mais recente para a mais antiga, encontramos uma PG de primeiro termo $100$ e razão $1{,}01$. Após $n$ depósitos o saldo será $100((1{,}01)^n-1)/0{,}01$. Se todos os depósitos fossem feitos no começo do mês e o saldo fosse consultado ao fim do último mês, cada parcela teria uma atualização a mais. Todo o resultado ficaria multiplicado por $1{,}01$.

:::tente
A soma $1-1/2+1/4-1/8+\cdots$ existe? Por que os sinais alternados não impedem a resposta?
:::resposta
A razão é $-1/2$ e seu módulo é menor que $1$. Portanto $(-1/2)^n$ tende a zero e as somas parciais tendem a $1/(1+1/2)=2/3$, ora por cima, ora por baixo.
:::

## Comparar pagamentos feitos em datas diferentes

Suponha que uma unidade de hoje se transforme em $1+i$ unidades ao fim de cada período, com taxa constante $i>-1$. Escreva $q=1+i$. Receber $110$ daqui a um período equivale a receber $100$ hoje quando $i=10\%$, pois $100\cdot1{,}1=110$. Para trazer uma quantia futura ao instante atual, desfazemos as multiplicações correspondentes. Esse é o significado de **valor presente**.

Uma sequência de pagamentos em datas combinadas recebe o nome de **renda**. Se a parcela $P$ é paga no fim de cada período, do primeiro ao de número $n$, seu valor total na data do último pagamento é

$$
F=P(1+q+\cdots+q^{n-1})
=P\frac{q^n-1}{q-1}.
$$

A última parcela não sofreu atualização, a penúltima passou por uma e a primeira por $n-1$. Para calcular o valor hoje, divida tudo por $q^n$, pois o instante final fica $n$ períodos adiante. Se $i\ne0$, resulta

$$
V=P\frac{1-q^{-n}}{i}.
$$

Outra verificação é somar diretamente $P/q+P/q^2+\cdots+P/q^n$. Com $i=0$, não usamos uma fórmula que divide por zero. Cada parcela vale $P$ em qualquer data e o total é $nP$.

Se os pagamentos forem antecipados para o começo de cada período, as datas passam a ser $0,1,\ldots,n-1$. Cada parcela é adiantada um período e o valor presente anterior fica multiplicado por $q$. Se houver uma carência de $m$ períodos antes de começar a sequência original, com primeiro pagamento na data $m+1$, o valor presente fica dividido por $q^m$.

:::tente
A uma taxa didática de $10\%$ ao período, qual é o valor presente de duas parcelas de $121$ nos instantes um e dois? E se forem pagas nos instantes zero e um?
:::resposta
Nos instantes um e dois, temos $121/1{,}1+121/(1{,}1)^2=110+100=210$. Antecipando as duas datas, obtemos $121+110=231$. A razão entre os resultados é $231/210=1{,}1$, como prevê o deslocamento de um período.
:::

## Prestação, juros e amortização

Um saldo devedor inicial de $210$ unidades será quitado em duas prestações iguais, com a mesma taxa de $10\%$. Os dados anteriores já mostram que cada prestação deve ser de $121$. Para ver o que cada pagamento faz, atualize o saldo antes de descontar a prestação.

| Período | Saldo inicial | Juros | Prestação | Amortização | Saldo final |
| --- | --- | --- | --- | --- | --- |
| $1$ | $210$ | $21$ | $121$ | $100$ | $110$ |
| $2$ | $110$ | $11$ | $121$ | $110$ | $0$ |

A **amortização** é a redução do saldo principal. No primeiro período, $21$ pagam os juros e só $100$ reduzem o saldo. No segundo, com menos juros, uma parte maior da mesma prestação reduz a dívida. A soma das amortizações é $210$ e o total de juros é $32$.

Com saldo inicial $B_0$, taxa $i$ e prestação fixa $P$ paga no fim de cada período, a recorrência é $B_k=qB_{k-1}-P$. No segundo passo temos $B_2=q^2B_0-P(q+1)$. Por repetição,

$$
B_n=q^n B_0-P(1+q+\cdots+q^{n-1}).
$$

Impor $B_n=0$ é o mesmo que igualar $B_0$ ao valor presente das parcelas. Para $i\ne0$, encontramos $P=B_0i/(1-q^{-n})$. Para taxa zero, $P=B_0/n$. Em uma tabela arredondada a centavos, uma pequena diferença pode surgir na parcela final. O cálculo aqui mantém os valores exatos.

Há outra maneira de repartir o principal. Com **amortização constante**, em cada período retiramos $B_0/n$ do saldo, somando à prestação os juros sobre o saldo anterior. No mesmo exemplo, amortizamos $105$ em cada período. A primeira prestação é $105+21=126$ e a segunda $105+10{,}5=115{,}5$. Os juros totais, $31{,}5$, são menores porque uma parcela maior do principal foi devolvida antes. O exemplo considera somente a taxa indicada e os pagamentos nas datas descritas.

:::tente
Com saldo inicial $300$, taxa de $5\%$ e amortização constante ao longo de três períodos, determine as prestações e confira os juros totais.
:::resposta
O principal diminui $100$ por vez. Os saldos iniciais são $300,200,100$ e os juros são $15,10,5$. As prestações ficam em $115,110,105$. O total pago é $330$ e, retirado o principal de $300$, restam $30$ de juros, também iguais a $15+10+5$.
:::

## Quando as parcelas variam

Se a primeira parcela é $P_1$ e as seguintes crescem por um fator $g>0$, a parcela do período $k$ é $P_1g^{k-1}$. Trazer essa parcela à data zero dá

$$
\frac{P_1g^{k-1}}{q^k}
=\frac{P_1}{q}\left(\frac gq\right)^{k-1}.
$$

Os valores presentes formam outra PG, agora de razão $g/q$. Se $g=q$, todos os termos têm o mesmo valor presente $P_1/q$. Se $g\ne q$, somar $n$ termos dá $(P_1/q)(1-(g/q)^n)/(1-g/q)$. Uma renda infinita de parcelas positivas assim definida tem valor presente finito somente quando $g<q$, caso em que a soma vale $P_1/(q-g)$.

Nem toda sequência de pagamentos tem razão constante. Para valores livres $P_1,\ldots,P_n$ e taxa fixa, basta somar $P_k/q^k$ nas datas corretas. Se até as taxas variarem, use, no lugar de $q^k$, o produto dos $k$ fatores de atualização efetivamente transcorridos.

:::tente
Uma dívida começa em $300$ unidades. A taxa é $10\%$ por período. Pagam-se $110$ no primeiro e $121$ no segundo. Qual prestação final no terceiro período zera o saldo? Confira por valor presente.
:::resposta
Após a primeira atualização e o pagamento sobram $330-110=220$. Após a segunda sobram $242-121=121$. A terceira prestação deve quitar $121\cdot1{,}1=133{,}1$. Na data zero, cada parcela equivale a $100$, pois cresce no mesmo ritmo da atualização. Os três valores presentes somam $300$.
:::

## Séries infinitas e somas parciais

Uma sequência de depósitos de 1 real, meio real, um quarto de real e assim por diante se aproxima de um total de 2 reais. E se o depósito de número $n$ fosse de $1/n$ de real? Os dois planos têm parcelas tendendo a zero. Só o primeiro tem um total finito. Para entender a diferença, precisamos comparar o que se acumula **depois** de uma etapa, e não apenas o próximo depósito.

Dada uma sequência $a_1,a_2,\ldots$, chame de soma parcial $S_n=a_1+\cdots+a_n$. A série $\sum_{k=1}^{\infty}a_k$ converge para $S$ se para cada $\varepsilon>0$ existe um índice $N$ tal que $|S_n-S|<\varepsilon$ sempre que $n\ge N$. Quando não existe tal número real, a série diverge.

Pelo [critério de Cauchy para os reais](?leitura=fundamentos-aritmetica-09&secao=intervalos-encaixados-e-sequencias-reais), a convergência equivale a poder tornar todo bloco tardio de parcelas tão pequeno quanto se queira. De fato, se $S_n$ e $S_m$ estão a menos de $\varepsilon/2$ do limite, sua diferença tem módulo menor que $\varepsilon$. No sentido inverso, controlar essas diferenças torna a sequência das somas de Cauchy, logo convergente. Para $m>n$, a diferença é precisamente

$$
S_m-S_n=a_{n+1}+\cdots+a_m.
$$

Em particular, o bloco de uma parcela só também deve tender a zero. Essa condição é necessária. A **série harmônica** mostra por que ela não basta. Depois do termo $1/n$, some as $n$ parcelas seguintes. Cada uma é pelo menos $1/(2n)$, logo

$$
S_{2n}-S_n\ge n\cdot\frac{1}{2n}=\frac12.
$$

Não importa quão adiante comecemos, sempre haverá um bloco que soma pelo menos meio. Os termos se aproximam de zero, mas as somas parciais não podem se aproximar de um mesmo total finito.

:::tente
Calcule a soma de $\sum_{n=1}^{\infty}1/(n(n+1))$. Antes de passar ao limite, escreva $1/(n(n+1))$ como diferença de duas frações e determine o erro exato após $N$ termos.
:::resposta
Subtraindo com denominador comum, $1/n-1/(n+1)=1/(n(n+1))$. Nos primeiros $N$ termos, as parcelas internas se anulam duas a duas. Sobra $S_N=1-1/(N+1)$. Portanto o limite é 1 e o erro é $1/(N+1)$. Para obter erro estritamente menor que $1/100$, por exemplo, precisamos de pelo menos 100 termos.
:::

## Como decidir a convergência

Para uma série de termos não negativos, cada soma parcial é pelo menos tão grande quanto a anterior. Basta provar que as somas têm uma cota superior. Se $S$ é o supremo dessas somas, para cada $\varepsilon>0$ existe alguma $S_N>S-\varepsilon$. Caso contrário, $S-\varepsilon$ seria uma cota menor. Todas as somas seguintes ficam entre $S_N$ e $S$. Isso prova a convergência.

### Comparação e controle do erro

Se $0\le a_n\le b_n$ a partir de certo índice e $\sum b_n$ converge, as somas dos $a_n$ também ficam limitadas. Basta comparar as caudas e somar de volta os poucos termos iniciais. Por contraposição, se a série menor diverge, a maior não pode convergir. Comparar uma série com uma maior que diverge não decide nada sobre a menor.

Para $n\ge2$,

$$
0<\frac1{n^2}\le\frac1{(n-1)n}=\frac1{n-1}-\frac1n.
$$

A última série tem cancelamento interno. Somando de $N+1$ até $M$, a diferença total é $1/N-1/M$. A série dos inversos dos quadrados converge e o que falta após $N$ termos é no máximo $1/N$. Obtivemos informação sobre a precisão sem conhecer o valor exato da soma.

Quando $a_n,b_n>0$ e $a_n/b_n$ tende a $L$ com $0<L<\infty$, a partir de certo índice a razão fica entre $L/2$ e $3L/2$. Assim $a_n$ fica entre dois múltiplos positivos de $b_n$ e as séries têm o mesmo comportamento. Por exemplo, $n/(n^2+1)$ dividido por $1/n$ dá $n^2/(n^2+1)$, que tende a 1. A série diverge como a harmônica.

### Razão entre vizinhos e raiz de ordem n

Uma série cujos termos ficam pequenos tão depressa quanto os de uma PG convergente pode ser tratada por comparação. Se, para algum $0<q<1$, vale $|a_{n+1}|\le q|a_n|$ sempre que $n\ge N$, então $|a_{N+k}|\le |a_N|q^k$ por indução. A soma dos módulos a partir de $N$ fica limitada por $|a_N|/(1-q)$.

É o **teste da razão**. Se os termos são eventualmente não nulos e o limite de $|a_{n+1}/a_n|$ é $L<1$, escolha $q$ entre $L$ e 1. A estimativa passa a valer. Para $a_n=3^n/n!$, com $n!=1\cdot2\cdots n$, a razão é $3/(n+1)$. A partir de $n=5$ é no máximo $1/2$. Se a razão tende a um valor maior que 1, os módulos acabam crescendo e não podem tender a zero.

O **teste da raiz** usa $\sqrt[n]{|a_n|}$. Se esse número acaba ficando abaixo de um $q<1$ positivo, elevar à potência $n$ dá $|a_n|\le q^n$. Se o limite supera 1, os módulos acabam acima de 1 e a série diverge. Por exemplo, a série com termos $(n/(2n+1))^n$ converge, pois as raízes são menores que $1/2$.

No limite 1, nenhum dos dois testes dá uma decisão geral. Para o teste da razão, compare $1/n$ com $1/n^2$. As razões tendem a 1 nos dois casos e já vimos que os resultados são opostos.

:::tente
Na série de termos $3^n/n!$, suponha que já tenham sido somados os termos até o índice 6. Sem calcular todos os termos restantes, dê uma cota para a cauda usando o primeiro termo omitido e a razão $1/2$.
:::resposta
O primeiro termo omitido é $a_7=3^7/7!=2187/5040$. Cada parcela seguinte é no máximo metade da anterior. A cauda é, portanto, no máximo $2a_7=243/280$. Essa cota não inclui $a_6$, que já entrou na soma. Se desejarmos uma cota mais estreita, podemos usar $3/8$ a partir de $a_7$.
:::

### Séries alternadas

Convergência absoluta significa que $\sum|a_n|$ converge. Nesse caso $\sum a_n$ converge também, pois o módulo da soma de qualquer bloco não supera a soma dos módulos desse bloco. O critério de Cauchy passa de uma série à outra.

O caminho inverso pode falhar. Para $b_n$ não negativos, decrescentes em sentido amplo e tendendo a zero, considere $b_1-b_2+b_3-b_4+\cdots$. As somas com quantidade par de termos crescem ou ficam iguais, pois acrescentar $b_{2k+1}-b_{2k+2}$ não as diminui. As somas com quantidade ímpar diminuem ou ficam iguais pelo mesmo cálculo com os sinais invertidos. Cada intervalo $[S_{2k},S_{2k+1}]$ contém o seguinte e tem largura $b_{2k+1}$. Por [intervalos encaixados](?leitura=fundamentos-aritmetica-09&secao=intervalos-encaixados-e-sequencias-reais), os dois tipos de soma aproximam o mesmo número. Ele está entre duas somas consecutivas, portanto o erro após $N$ termos não excede $b_{N+1}$.

Com $b_n=1/n$, a série alternada converge. A série dos módulos é a harmônica e diverge. A esse caso se dá o nome de **convergência condicional**.

:::tente
Na série harmônica alternada, qual é o primeiro número de termos para o qual a cota pelo termo seguinte garante erro menor que $0{,}01$? A soma parcial nesse índice fica abaixo ou acima do limite?
:::resposta
Exija $1/(N+1)<1/100$, ou $N+1>100$. A primeira garantia estrita por essa cota ocorre em $N=100$. Como o índice é par e os termos diminuem estritamente, a soma parcial fica abaixo do limite. Uma soma com 99 termos fornece pela cota apenas a garantia de erro menor ou igual a $0{,}01$.
:::

## Teste da integral e séries de potências de n

Esta parte usa a noção de [integral definida](?leitura=cal-03-integrais-cal-03-03). Se $f$ é contínua, positiva e decrescente em $[1,\infty)$, a área entre $n$ e $n+1$ fica entre as áreas de dois retângulos de largura 1 e alturas $f(n+1)$ e $f(n)$. Juntando as faixas,

$$
\sum_{n=2}^{N+1} f(n)
\le\int_1^{N+1}f(x)\,dx
\le\sum_{n=1}^{N} f(n).
$$

As somas e as áreas crescem. Se uma delas fica limitada, a outra também, pois a diferença entre os dois limites usados na comparação é no máximo $f(1)$. Assim a série converge exatamente quando a área até $T$ tem limite finito ao fazer $T$ crescer indefinidamente. Comparar primeiro em pontas inteiras basta, pois as áreas intermediárias ficam entre as vizinhas.

Tome $f(x)=1/x^p$ com $p>0$. Para $p=1$, a área até $T$ vale $\ln T$ e cresce sem limite. Para $p\ne1$, uma primitiva é $x^{1-p}/(1-p)$. A regra para expoentes reais segue de $x^r=\exp(r\ln x)$ e da regra da cadeia para $x>0$, que dá $x^r r/x=rx^{r-1}$. Logo a área é $(T^{1-p}-1)/(1-p)$. Se $p>1$, a potência de $T$ tende a zero e obtemos $1/(p-1)$. Para $0<p<1$, a área não tem limite finito. Para $p\le0$, as parcelas nem tendem a zero. Em suma, a série $\sum 1/n^p$ converge exatamente quando $p>1$. O número $1/(p-1)$ calculado acima é a área da comparação, não a soma da série.

:::tente
Use retângulos para limitar o erro ao substituir $\sum_{n=1}^{\infty}1/n^3$ pelos dez primeiros termos.
:::resposta
Cada altura $1/n^3$, com $n\ge11$, é menor ou igual à área sob $1/x^3$ em $[n-1,n]$. A cauda é limitada pela integral de 10 em diante. Uma primitiva é $-1/(2x^2)$, de modo que o limite da área é $1/(2\cdot10^2)=1/200$.
:::
