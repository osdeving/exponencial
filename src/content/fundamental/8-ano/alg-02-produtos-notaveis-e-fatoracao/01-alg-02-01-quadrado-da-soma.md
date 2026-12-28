---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-01
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Quadrado da soma
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: As duas parcelas cruzadas na área de um quadrado.
status: ready
goals:
  - Contar as duas áreas de termos mistos
  - Obter a expansão pela distributividade
prerequisites:
tags:
  - alg-02-01
canonicalIds:
  - ALG.02.01
---
Um quadrado de lado $10$ passa a ter lado $13$. À direita do antigo quadrado cabe uma faixa de $10$ por $3$. Acima dele cabe outra faixa igual. Ainda falta o canto de $3$ por $3$. Assim, $13^2=100+30+30+9=169$.

Para números reais quaisquer, inclusive negativos, a distributividade fornece a mesma contagem. De $(a+b)(a+b)$ obtemos $a^2+ab+ba+b^2$. Os produtos do meio são iguais, donde

$$
(a+b)^2=a^2+2ab+b^2.
$$

## Quanto cresce a área

Se um lado mede $2x+3$, o primeiro quadrado é $(2x)^2=4x^2$. Cada faixa tem área $6x$ e o canto mede $9$. A soma dá $4x^2+12x+9$.

Escrever $a^2+b^2$ dá o valor certo somente se $2ab=0$, isto é, se uma das parcelas for nula. Por isso testar a regra apenas em $0+5$ não detecta o erro.

## A escolha das parcelas

Para calcular $37^2$, qualquer decomposição de 37 em duas parcelas serve. Escrever $37=19+18$ nos obrigaria a calcular $19^2$, $18^2$ e $19\cdot18$. A decomposição $30+7$ é mais útil porque multiplicar por 30 se reduz a multiplicar por 3 e por 10. Os dois produtos cruzados valem $30\cdot7=210$ cada. Temos, portanto,

$$
37^2=900+2\cdot210+49=1369.
$$
O mesmo cuidado com os parênteses evita um erro quando as parcelas são frações. Por exemplo,
$$
\left(x+\frac12\right)^2=x^2+2x\cdot\frac12+\frac14=x^2+x+\frac14.
$$

O coeficiente de $x$ é 1. Uma conferência rápida consiste em tomar $x=1$. A expressão original dá $(3/2)^2=9/4$ e o resultado desenvolvido dá $1+1+1/4=9/4$. Um teste desses pode denunciar um erro, mas a garantia de validade para qualquer $x$ vem da distributividade.

## Três parcelas

Podemos tratar $a+b$ como uma única parcela e escrever $(a+b+c)^2=(a+b)^2+2(a+b)c+c^2$. Abrindo os dois parênteses, chegamos a

$$
a^2+b^2+c^2+2ab+2ac+2bc.
$$

Cada par de parcelas diferentes contribui com dois produtos. Basta pensar de qual dos dois fatores se escolhe a primeira parcela do par.

:::tente
Posso obter $51^2$ somando 1 a $50^2$? Determine a diferença entre os dois quadrados antes de calculá-los.
:::resposta
O acréscimo é $2\cdot50\cdot1+1^2=101$. Assim, $51^2=2601$. O acréscimo de uma unidade ocorreu no lado, e as duas faixas contam para a área.
:::
