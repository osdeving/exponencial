---
id: geometric-progression
topicId: progressions
title: Progressão Geométrica
difficulty: Difícil
estimatedMinutes: 20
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
