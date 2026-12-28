---
id: fundamentos-aritmetica-04
topicId: fundamentos-aritmetica
title: Divisão, resto e divisibilidade
difficulty: Médio
estimatedMinutes: 28
order: 4
summary: Divisão e divisibilidade
status: ready
goals:
  - A divisão euclidiana
  - A divisão com dividendo negativo
  - Divisibilidade em ℤ
prerequisites:
  - fundamentos-aritmetica-03
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.02.04
  - NUM.03.01
  - NUM.04.05
---
## A divisão euclidiana

Consideremos os múltiplos naturais de 8. Os quatro primeiros são 0, 8, 16 e 24. O número 19, por exemplo, acha-se entre 16 e 24. Do menor desses dois múltiplos dista 3 unidades. Temos, pois,

$$
19=8\cdot2+3.
$$

É o que fazemos ao localizar o byte de endereço 19 numa memória dividida em blocos de oito bytes. Numerados os blocos e, em cada um deles, os bytes, a partir de zero, o byte procurado ocupa a posição 3 do bloco 2. A igualdade $19=8\cdot1+11$, embora verdadeira, não se presta a esse fim. As posições de um bloco vão de 0 a 7.

**Teorema 1.** Dados dois números naturais $n$ e $d$, com $d\ne0$, há um único par de naturais $q,r$ tal que

$$
n=dq+r,\qquad 0\le r<d.
$$

Chamam-se $n,d,q,r$, respectivamente, *dividendo*, *divisor*, *quociente* e *resto*. Lembremos que $0\in\mathbb N$.

*Demonstração da existência.* Se $n<d$, basta tomar $q=0$ e $r=n$. Se $n\ge d$, subtraiamos $d$ de $n$ tantas vezes quantas forem possíveis sem obter um número negativo. O processo termina, pois cada subtração diminui o número de pelo menos uma unidade.

Se fizemos $q$ subtrações e obtivemos por último o número $r$, então $r=n-dq$. Ora, $r\ge0$ e $r<d$, pois, se $r\ge d$, seria possível fazer mais uma subtração. Temos, assim, a decomposição procurada.

Para completar a demonstração, resta provar a unicidade do par $q,r$.

*Demonstração da unicidade.* Suponhamos que $n=dq+r=dq'+r'$, com $0\le r,r'<d$. Se $q<q'$, a diferença entre dois inteiros distintos em ordem crescente é pelo menos 1. Logo $q+1\le q'$. Como $d>0$,

$$
n=dq+r<dq+d=d(q+1)\le dq'\le dq'+r'=n.
$$

Teríamos $n<n$. Pela troca dos papéis de $q$ e $q'$, também é impossível $q'<q$. Portanto $q=q'$. Cancelando a parcela comum $dq$, obtemos $r=r'$.

A condição $r<d$ aparece justamente na primeira desigualdade estrita. Se admitíssemos $r=d$, as decomposições $24=8\cdot2+8$ e $24=8\cdot3+0$ passariam pelo teste.

## A divisão com dividendo negativo

Ao dividirmos 17 por 8, obtemos quociente 2 e resto 1. Mudando os sinais dos dois membros de $17=8\cdot2+1$, vem

$$
-17=8(-2)-1.
$$

O número $-1$ não satisfaz a condição imposta ao resto. Para obtermos um resto positivo, basta observar que $-1=-8+7$. Daí

$$
-17=8(-2)-8+7=8(-3)+7.
$$

**Proposição 1.** Para todo inteiro $n$ e todo inteiro positivo $d$, existem um único inteiro $q$ e um único natural $r$ tais que $n=dq+r$ e $0\le r<d$.

*Demonstração.* Só nos interessa o caso $n<0$. Como $-n$ é natural, podemos escrever $-n=dq+r$, com $0\le r<d$. Se $r=0$, temos $n=d(-q)$. Se $r>0$, temos

$$
n=d(-q)-r=d(-q-1)+(d-r).
$$

Mas $0<r<d$ acarreta $0<d-r<d$. Logo o quociente é $-q-1$ e o resto, $d-r$. Quanto à unicidade, a demonstração precedente independe dos sinais dos quocientes.

**Exemplo.** Num vetor circular de oito posições, a posição que precede a de índice 0 tem índice 7. Em JavaScript, porém, `-1n % 8n` dá `-1n`. O sufixo `n` indica o tipo inteiro `BigInt`. Para esse tipo, a divisão `/` trunca o quociente em direção a zero. Assim, `-17n / 8n` dá `-2n` e `-17n % 8n` dá `-1n`, de acordo com a primeira das duas decomposições de $-17$.

## Divisibilidade em ℤ

**Definição 1.** Dados os inteiros $d,n$, dizemos que $d$ *divide* $n$, ou que $n$ é *múltiplo* de $d$, se existe um inteiro $k$ tal que $n=dk$. Escreve-se $d\mid n$.

Por exemplo, $8\mid(-24)$, pois $-24=8(-3)$. Todo inteiro divide zero, uma vez que $0=d\cdot0$. Em particular, $0\mid0$. Não se conclua daí que se possa efetuar a divisão de zero por zero. A igualdade $0=0k$ verifica-se para qualquer inteiro $k$ e, portanto, não determina um quociente.

Para $d>0$, a condição $d\mid n$ equivale a ser nulo o resto da divisão de $n$ por $d$. Com efeito, a igualdade $n=dk+0$ fornece, pela unicidade, quociente $k$ e resto zero. Reciprocamente, se o resto é zero, basta tomar para $k$ o quociente.

**Proposição 2.** Se $d\mid a$ e $d\mid b$, então $d\mid(sa+tb)$, quaisquer que sejam os inteiros $s,t$.

*Demonstração.* Escrevendo $a=du$ e $b=dv$, vem $sa+tb=d(su+tv)$. Ora, $su+tv$ é inteiro.

Chamamos $sa+tb$ de *combinação inteira* de $a$ e $b$. Em particular, $d$ divide a soma e a diferença de dois de seus múltiplos. Pode, entretanto, dividir uma soma sem dividir parcela alguma, como sucede com 8 e a soma $3+5$.

:::tente
Um vetor circular tem oito posições. A partir da posição 2, um programa retrocede 21 casas. Que posição alcança? Como corrigir um resto negativo sem alterar a posição final?
:::resposta
O deslocamento leva ao índice bruto $2-21=-19$. A divisão truncada dá $-19=8(-2)-3$. Para tornar o resto não negativo, acrescente 8 a ele e diminua o quociente em uma unidade. Segue $-19=8(-3)+5$. O índice é 5. Para divisor positivo $d$, o resto truncado negativo está entre $-d$ e zero, de modo que somar $d$ uma vez já produz um resto em $[0,d)$.
:::

## Divisor negativo e convenções de resto

A igualdade $-19=(-8)\cdot2-3$ é exata. O problema de usá-la para numerar oito posições é que $-3$ fica fora de $0,\ldots,7$. Queremos que o intervalo permitido para o resto dependa do tamanho do divisor, e não do seu sinal. A convenção euclidiana para qualquer $d\ne0$ é

$$
n=dq+r,\qquad 0\le r<|d|.
$$

Se $d<0$, faça primeiro a divisão por $|d|$. De $n=|d|Q+r$ e $|d|=-d$ vem $n=d(-Q)+r$. Portanto, trocamos o sinal do quociente e conservamos o resto. Se houvesse outra solução, a troca inversa produziria duas soluções para o divisor positivo. A unicidade já demonstrada descarta essa possibilidade.

Para $-19$ e $-8$, de $-19=8(-3)+5$ obtemos $-19=(-8)3+5$. Observe a correção se partirmos da conta truncada. O resto aumentou de $-3$ para $5$ e o quociente passou de 2 para 3. A parcela $dq$ diminuiu em oito, compensando o aumento do resto.

A divisibilidade $d\mid n$ exige somente que exista inteiro $k$ com $n=dk$. Para $d\ne0$ isso equivale a obter resto zero. Na definição por existência, $0\mid0$ é verdadeira, pois $0=0k$. Ainda assim, uma divisão por zero nunca satisfaria $0\le r<|0|$. Confundir esses dois enunciados atribuiria um quociente a uma condição que trata apenas da existência de um múltiplo.

:::tente
Um programa devolveu $q=-2$ e $r=-1$ para certo dividendo e divisor $d=-5$, preservando a igualdade $n=dq+r$. Identifique o dividendo e corrija o resultado para a convenção euclidiana. Poderia ser a divisão usual com truncamento em direção a zero?
:::resposta
O dividendo é $(-5)(-2)-1=9$. Aumente o resto em 5 e o quociente em uma unidade. Obtemos $9=(-5)(-1)+4$. Truncar $9/(-5)=-1{,}8$ daria $-1$, por isso o par inicial não era o do truncamento em direção a zero.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. II, pp. 31–79, e cap. III, pp. 101–117.
