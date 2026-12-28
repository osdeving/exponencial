---
id: polynomials-factorization
topicId: polynomials
title: Fatoração e Produtos Notáveis
difficulty: Difícil
estimatedMinutes: 20
order: 2
summary: Produtos notáveis, multiplicidade de raízes e fatoração conforme o conjunto de coeficientes.
status: ready
goals:
  - Reconhecer produtos notáveis
  - Fatorar expressões
  - Escolher estratégia algébrica
prerequisites:
tags:
canonicalIds:
  - ALG.07.09
  - ALG.07.10
  - ALG.07.12
---
Fatorar é escrever um polinômio como produto de polinômios. Em $x^3-4x$, retire $x$ de ambas as parcelas. Resta $x(x^2-4)$ e a diferença de quadrados fornece $x(x-2)(x+2)$. A propriedade do produto nulo dá as raízes $0,2,-2$.

Uma raiz $r$ tem multiplicidade $m$ se $P(x)=(x-r)^mQ(x)$ e $Q(r)\ne0$. Esta última condição garante que não resta outro fator $x-r$, pois ele anularia $Q(r)$.

## Uma raiz que se repete

Em $P(x)=x^4-2x^2+1$, faça $u=x^2$ e reconheça $u^2-2u+1=(u-1)^2$. Então $P(x)=(x^2-1)^2=(x-1)^2(x+1)^2$. Para $r=1$, o fator restante $(x+1)^2$ vale $4$. Para $r=-1$, o fator restante $(x-1)^2$ também vale $4$. Logo ambas as raízes são duplas.

Perto de uma raiz, o fator restante é contínuo e conserva seu sinal por ser não nulo nesse ponto. O sinal muda ao atravessar a raiz exatamente quando a potência de $x-r$ é ímpar.

A fatoração depende dos coeficientes permitidos. Em $\mathbb R$, $x^2+1$ não se decompõe em fatores lineares. Em $\mathbb C$, temos $x^2+1=(x-i)(x+i)$.

## Até onde a fatoração pode prosseguir

O **teorema fundamental da álgebra** afirma que todo polinômio de grau positivo com coeficientes complexos admite pelo menos uma raiz complexa. A existência dessa primeira raiz é a parte profunda do teorema. Aqui a utilizamos como resultado, sem supor que seja possível localizar a raiz por tentativas com inteiros.

Vejamos o que se deduz dessa existência. Se $r$ é raiz de $P$, então $P(x)-P(r)=P(x)$ tem o fator $x-r$. De fato, em cada potência de expoente positivo contida no polinômio aparece a diferença

$$
x^k-r^k=(x-r)(x^{k-1}+x^{k-2}r+\cdots+r^{k-1}).
$$

A identidade se verifica distribuindo, pois os termos intermediários se cancelam. Para $k=1$ o segundo fator é $1$.

Após retirar $x-r$, o grau cai uma unidade. Enquanto houver grau positivo, repetimos o argumento. Assim um polinômio de grau $n$ se escreve em $\mathbb C$ como um produto de $n$ fatores lineares e seu coeficiente líder. Há exatamente $n$ raízes **contadas com multiplicidade**. Isso explica também por que um polinômio não nulo de grau $n$ não pode se anular em $n+1$ pontos distintos.

## Quando basta comparar alguns valores

Suponha que $P$ e $Q$ sejam polinômios de grau no máximo três e coincidam em quatro entradas distintas. A diferença $P-Q$ se anula nas quatro. Se fosse um polinômio não nulo, teria grau no máximo três e, portanto, não poderia ter quatro raízes distintas. Assim $P-Q$ é o polinômio nulo.

Essa é uma situação em que uma bateria finita de testes pode provar uma identidade. A garantia depende de conhecermos um limite para o grau. Sem ele, qualquer lista finita de entradas $r_1,\ldots,r_m$ pode ser o conjunto de raízes de um polinômio não nulo, como $(x-r_1)\cdots(x-r_m)$.

:::tente
O gráfico de $(x-1)^3(x+2)^2$ atravessa o eixo horizontal em quais raízes?
:::resposta
Em $1$, porque a multiplicidade é ímpar e o fator $(x+2)^2$ é positivo perto dali. Em $-2$ o gráfico toca o eixo sem atravessar. O quadrado se anula nesse ponto e o fator cúbico permanece negativo nas proximidades.
:::
