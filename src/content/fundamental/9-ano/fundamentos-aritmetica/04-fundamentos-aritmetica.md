---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 5b538fa7ae4cfa82a3e0e547e8a2c05c65719ae73ac5413d74da34feaa2107ae
id: fundamentos-aritmetica-04
topicId: fundamentos-aritmetica
title: Divisão, resto e divisibilidade
difficulty: Médio
estimatedMinutes: 25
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

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. II, pp. 31–79, e cap. III, pp. 101–117.

[Abrir o caderno de investigação da aula 04](https://osdeving.github.io/matematica-zero/#caderno/4)
