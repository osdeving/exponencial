---
id: probability-combinatorics
topicId: combinatorics-probability
title: Probabilidade com Espaço Amostral Finito
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Escolher resultados elementares equiprováveis.
status: ready
goals:
  - Escolher resultados elementares equiprováveis
prerequisites:
tags:
canonicalIds:
  - DAT.04.07
  - DAT.04.08
  - DAT.04.10
  - DAT.03.09
  - DAT.04.01
  - DAT.04.02
  - DAT.04.03
  - DAT.04.04
  - DAT.04.05
  - DAT.04.06
  - DAT.04.09
---
## Escolher um espaço de resultados

Uma urna contém duas fichas azuis e uma branca. Se anotarmos apenas a cor após sortear uma ficha, temos dois resultados possíveis. Seria precipitado atribuir metade da chance a cada cor. Supondo que todas as fichas sejam igualmente prováveis, numere as azuis como $A_1$ e $A_2$ e chame a branca de $B$. Entre as três fichas, duas atendem ao pedido “sair azul”. A probabilidade é $2/3$.

Um espaço amostral finito $\Omega$ lista os resultados elementares. Um evento é um subconjunto. As probabilidades elementares são não negativas e somam 1. Se todas são iguais, cada uma vale $1/\lvert\Omega\rvert$ e um evento $A$ tem probabilidade $\lvert A\rvert/\lvert\Omega\rvert$.

Somar probabilidades de eventos disjuntos funciona porque as listas de resultados não se sobrepõem. Para o complemento, $P(A^c)=1-P(A)$.

## Exemplo resolvido

Lance dois dados comuns, honestos e independentes. Distinga o primeiro do segundo. Cada um dos 36 pares tem a mesma chance. Para somar 5 servem $(1,4),(2,3),(3,2),(4,1)$. A probabilidade é $4/36=1/9$.

Os valores das somas de 2 a 12 não são equiprováveis. O 2 só aparece em $(1,1)$. Já 7 aparece de seis maneiras.

## A união de dois eventos

Num único dado honesto, considere $A$, sair par, e $B$, sair mais que 4. Somar $3/6$ e $2/6$ contaria o 6 duas vezes. Desconte uma ocorrência para obter $P(A\cup B)=3/6+2/6-1/6=4/6$. Em geral,

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Essa correção vale mesmo para resultados com chances diferentes. Cada resultado comum apareceu duas vezes com a sua própria probabilidade. Subtrair a probabilidade da interseção deixa uma cópia de cada um.

## Condicionar e testar independência

Uma informação pode reduzir o espaço de resultados. Se $P(B)>0$, a probabilidade de $A$ dado $B$ é $P(A\mid B)=P(A\cap B)/P(B)$. Contamos apenas a parte de $A$ que permanece dentro de $B$ e dividimos pela massa total que permaneceu.

Num dado honesto, a chance de sair 6 é $1/6$. Se já sabemos que saiu par, restam 2, 4 e 6, com chances iguais. A probabilidade passa a $1/3$. Portanto sair 6 e sair par são eventos dependentes.

Dois eventos são independentes quando $P(A\cap B)=P(A)P(B)$. Para $P(B)>0$ isso equivale a $P(A\mid B)=P(A)$. Eventos disjuntos com probabilidades positivas são dependentes. Sabendo que um ocorreu, o outro se torna impossível.

## O número de sucessos

Uma distribuição discreta indica os valores possíveis de uma variável e a probabilidade de cada um. Tome $n$ tentativas independentes, com a mesma probabilidade $p$ de sucesso por tentativa. O número $X$ de sucessos tem distribuição binomial. Para $0<p<1$, cada sequência com $k$ sucessos tem probabilidade $p^k(1-p)^{n-k}$ pela independência. Há $\binom nk$ escolhas das posições vitoriosas, mutuamente exclusivas. Logo

$$
P(X=k)=\binom nk p^k(1-p)^{n-k},\quad 0\le k\le n.
$$

Por exemplo, com duas moedas justas independentes, 0, 1 e 2 caras têm probabilidades $1/4,1/2,1/4$. A soma é 1. Se $p=0$ todo o peso fica em zero, e se $p=1$ fica em $n$. Numa retirada sem reposição de uma urna pequena, a chance pode mudar após cada retirada. Nesse caso a hipótese binomial exige revisão.

:::tente
Na urna das três fichas, retiramos duas ao acaso, sem reposição. Qual é a probabilidade de sair exatamente uma azul? O que mudaria com reposição e novo sorteio independente?
:::resposta
Sem reposição há seis pares ordenados de fichas distintas, todos com a mesma chance. Quatro contêm a branca, pois ela pode vir antes ou depois de cada azul. A probabilidade é $4/6=2/3$. Com reposição são nove pares equiprováveis, inclusive os de fichas repetidas. Os quatro favoráveis continuam os mesmos e a probabilidade cai para $4/9$.
:::

## Quantos sucessos se esperam em média

Uma roleta tem três setores iguais. Um deles é azul. Giramos a roleta quatro vezes de maneira independente e chamamos de $X$ o número de vezes em que sai azul. Cada sequência de quatro setores tem probabilidade $1/81$. Para exatamente um azul, escolhemos sua posição de quatro maneiras e ainda temos duas opções para cada uma das outras três posições. São $4\cdot2^3=32$ sequências.

| Azuis $k$ | Sequências | $P(X=k)$ | $P(X\le k)$ |
| --- | --- | --- | --- |
| 0 | 16 | $16/81$ | $16/81$ |
| 1 | 32 | $32/81$ | $48/81$ |
| 2 | 24 | $24/81$ | $72/81$ |
| 3 | 8 | $8/81$ | $80/81$ |
| 4 | 1 | $1/81$ | $81/81$ |

Se listássemos as 81 sequências e contássemos os azuis em cada uma, a média seria

$$
\frac{0\cdot16+1\cdot32+2\cdot24+3\cdot8+4\cdot1}{81}=\frac43.
$$

Essa média ponderada pelas probabilidades é a **esperança**, ou valor esperado. Para qualquer variável aleatória com uma lista finita de valores, definimos $E(X)=\sum_k kP(X=k)$. Nenhum resultado individual precisa coincidir com a média.

Uma forma de calcular a soma é atribuir a cada giro uma variável $I_j$ que vale 1 se saiu azul e 0 se não saiu. Em geral, para $n$ ensaios com chance $p$ de sucesso, cada indicador tem esperança $1\cdot p+0\cdot(1-p)=p$. Como $X=I_1+\cdots+I_n$, temos

$$
E(X)=E(I_1)+\cdots+E(I_n)=np.
$$

A passagem usa a distributividade. Na lista de resultados elementares, multiplique a soma dos indicadores pela probabilidade de cada linha e some as linhas. Somar primeiro as contribuições de cada coluna dá exatamente o mesmo total. Essa propriedade da esperança vale mesmo sem independência.

## A variância do número de sucessos

Um resultado pode ficar acima ou abaixo da média. Para impedir que os desvios de sinais contrários se anulem, definimos a **variância** por $\operatorname{Var}(X)=E[(X-E(X))^2]$. Escrevendo $\mu=E(X)$ e expandindo o quadrado, obtemos

$$
E(X^2)-2\mu E(X)+\mu^2=E(X^2)-\mu^2.
$$

Para um indicador, $I_j^2=I_j$. Sua variância vale $p-p^2=p(1-p)$. No quadrado da soma dos indicadores aparecem ainda produtos entre giros diferentes. Para $i\ne j$, o produto $I_iI_j$ só vale 1 quando os dois giros dão sucesso. Sob independência, essa chance é $p^2$.

Na expansão de $X^2$, há $n$ quadrados e $n(n-1)$ produtos com índices diferentes, contando as duas ordens. Assim,

$$
\begin{aligned}
E(X^2)&=np+n(n-1)p^2,\\
\operatorname{Var}(X)&=np+n(n-1)p^2-(np)^2\\
&=np(1-p).
\end{aligned}
$$

Na roleta, a variância é $4(1/3)(2/3)=8/9$. Pela tabela, $E(X^2)=(32+96+72+16)/81=8/3$. Tirando $(4/3)^2$ chegamos ao mesmo $8/9$. O desvio padrão é a raiz positiva ou nula da variância, aqui $2\sqrt2/3$.

:::tente
Uma moeda justa é lançada uma vez. Um programa repete o resultado na tela quatro vezes. Se $X$ conta as caras exibidas, quais são a esperança e a variância? Compare com quatro lançamentos independentes.
:::resposta
Na tela aparecem zero ou quatro caras, com chances iguais. Temos $E(X)=2$ e $E(X^2)=8$, logo a variância é $8-4=4$. Quatro lançamentos independentes têm a mesma esperança $4/2=2$ e variância $4(1/2)(1/2)=1$. O programa conserva as probabilidades de cada posição, mas mudou a probabilidade de sucessos conjuntos.
:::

## Da tabela acumulada a um cálculo exato

Chame de $F(k)$ a probabilidade de obter no máximo $k$ sucessos. A última coluna da tabela é a soma das linhas até $k$. Para pelo menos dois azuis, tire do total os casos com zero ou um. Obtemos $1-F(1)=33/81=11/27$. Usar $1-F(2)$ também eliminaria os casos com exatamente dois.

Para inteiros $r\le s$, vale $P(r\le X\le s)=F(s)-F(r-1)$. Adotamos $F(k)=0$ quando $k<0$ e $F(k)=1$ quando $k\ge n$.

É possível montar a tabela em um programa sem calcular fatoriais. Suponha $p=a/b$, com $a,b$ inteiros e $0\le a\le b$, $b>0$. Pense em cada ensaio como a escolha entre $b$ símbolos equiprováveis, dos quais $a$ significam sucesso. Chame de $C_j(k)$ a quantidade de sequências de comprimento $j$ que contêm $k$ sucessos. Separe-as pelo último símbolo.

$$
C_j(k)=(b-a)C_{j-1}(k)+aC_{j-1}(k-1).
$$

Uma falha final conserva o total anterior. Um sucesso final exige um sucesso a menos na parte inicial. A sequência vazia dá $C_0(0)=1$. Contagens fora do intervalo de zero a $j$ valem zero.

O código em JavaScript usa inteiros exatos para contagens e denominadores. As entradas $n,a,b$ são números inteiros representáveis sem arredondamento. Cada linha devolvida contém o índice, o numerador da chance pontual, o numerador da acumulada e o denominador comum.

```js
function binomial(n, a, b) {
  if (![n, a, b].every(Number.isSafeInteger) ||
      n < 0 || b <= 0 || a < 0 || a > b) {
    throw new RangeError("Parâmetros inválidos");
  }
  const sim = BigInt(a), nao = BigInt(b) - sim;
  let c = [1n], total = 1n;
  for (let j = 1; j <= n; j++) {
    const anterior = c;
    c = Array.from({ length: j + 1 }, (_, k) =>
      nao * (anterior[k] ?? 0n) +
      sim * (anterior[k - 1] ?? 0n)
    );
    total *= BigInt(b);
  }
  let soma = 0n;
  return c.map((valor, k) => {
    soma += valor;
    return [k, valor, soma, total];
  });
}
console.table(binomial(4, 1, 3));
```

A soma das contagens deve ser $b^n$. A cada rodada cada sequência antiga dá origem a $b$ novas sequências. A última probabilidade acumulada, portanto, precisa ser 1, inclusive para $p=0$ e $p=1$.

:::tente
Use a tabela da roleta para calcular a chance de obter entre um e três azuis, inclusive. Confira contando os casos descartados. Que valores aparecem na linha de índice 3 da tabela do programa?
:::resposta
A diferença $F(3)-F(0)=(80-16)/81=64/81$ inclui um, dois e três. Fora estão as 16 sequências sem azul e a única de quatro azuis, deixando $81-17=64$. Na linha 3 aparecem 3, 8, 80 e 81. O 8 conta exatamente três azuis. O 80 inclui também as contagens menores.
:::
