---
id: functions-intro
topicId: functions
title: O que é uma Função?
difficulty: Fácil
estimatedMinutes: 14
order: 1
summary: Relaciona entrada, saída, domínio e imagem em exemplos simples.
status: ready
goals:
  - Relacionar entrada e saída
  - Entender domínio e imagem
prerequisites:
tags:
canonicalIds:
  - FUN.01.01
  - FUN.01.02
  - FUN.01.03
  - FUN.01.09
  - FUN.01.10
  - FUN.01.11
  - FUN.01.13
  - FUN.01.14
---
A tabela indica para cada inteiro de $A=\{-2,-1,0,1,2\}$ o seu quadrado.

| Entrada $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| Saída $f(x)$ | $4$ | $1$ | $0$ | $1$ | $4$ |

Uma **relação** entre dois conjuntos $A$ e $B$ é uma coleção de pares $(x,y)$ em que $x$ pertence a $A$ e $y$ a $B$. Dizemos que essa relação é uma **função** de $A$ em $B$ quando cada elemento de $A$ figura como primeira coordenada de exatamente um par. Em um diagrama de setas, de cada elemento de $A$ sai uma única seta para $B$.

Na tabela, tanto $-2$ quanto $2$ dão $4$. Isso é permitido. Já acrescentar o par $(2,5)$ daria duas saídas à entrada $2$. E retirar o par $(0,0)$ deixaria a entrada $0$ sem resposta.

## Domínio, contradomínio e imagem

Escolha $B=\{0,1,2,3,4\}$ e escreva $f:A\to B$, $f(x)=x^2$. O **domínio** $A$ é o conjunto de entradas. O **contradomínio** $B$ é o conjunto indicado como destino. A **imagem** reúne as saídas que de fato ocorrem, neste caso $\{0,1,4\}$.

Escrever $f(2)=4$ indica o valor da função na entrada dois. Em programação, uma rotina que implementasse essa função teria de devolver uma resposta para cada entrada admitida e respeitar o conjunto de saídas. Uma assinatura de tipos sozinha não garante que ela termine em todas as entradas.

## Quando é possível voltar

Uma função é **injetora** quando entradas diferentes têm imagens diferentes. É **sobrejetora** quando a imagem coincide com o contradomínio. Quando reúne ambas as propriedades, dizemos que é **bijetora**.

A função da tabela falha na primeira condição por repetir $4$ e na segunda por não atingir $2$ nem $3$. Se reduzirmos o contradomínio para $\{0,1,4\}$, ela passa a ser sobrejetora. Se também restringirmos as entradas a $\{0,1,2\}$, ela se torna bijetora. Cada saída permitida passa a identificar uma única entrada. Invertendo as setas, obtemos a **função inversa**, aqui $f^{-1}(y)=\sqrt y$ no domínio $\{0,1,4\}$.

Se uma saída faltasse, a inversa não teria o que devolver nessa entrada. Se uma saída fosse repetida, haveria ambiguidade. Por isso uma função tem inversa do contradomínio inteiro para o domínio exatamente quando é bijetora.

## Composição

Dadas $u:A\to B$ e $v:B\to C$, a função composta $v\circ u$ aplica primeiro $u$ e depois $v$. Escrevemos $(v\circ u)(x)=v(u(x))$. Toda saída de $u$ pertence ao domínio de $v$.

Nos reais, tome $u(x)=2x+3$ e $v(x)=x^2$. Em $x=1$, aplicar $u$ e depois $v$ dá $5^2=25$. Trocar a ordem dá $u(1^2)=5$. A ordem das aplicações faz parte da regra.

Para inverter $u$, resolva $y=2x+3$ para $x$. O resultado é $u^{-1}(y)=(y-3)/2$. A composição $u^{-1}(u(x))=(2x+3-3)/2$ devolve $x$, e $u(u^{-1}(y))=2(y-3)/2+3$ devolve $y$. O símbolo de inversa aqui não indica o recíproco $1/u(y)$.

## Quando a fórmula só faz sentido em parte do domínio

Para aplicar $r(t)=\sqrt t$ depois de $s(x)=x-5$, a saída intermediária precisa ser não negativa. A composta fica $\sqrt{x-5}$ e exige $x\ge5$. Na ordem inversa obtemos $\sqrt x-5$, que exige somente $x\ge0$. Agora $x=4$ é uma entrada permitida e produz $-3$. A restrição da raiz se aplica à quantidade que fica sob o sinal de radical. A subtração feita depois dela pode produzir um valor negativo.

## Combinar duas funções ou compô-las

Para $u(x)=2x+3$ e $v(x)=x^2$, o produto $(uv)(x)=(2x+3)x^2$ usa a mesma entrada nas duas regras. Na composição $v(u(x))=(2x+3)^2$, a saída de uma torna-se a entrada da outra. A soma, a diferença e o produto exigem que as duas regras estejam definidas na entrada proposta. O quociente $u/v$ exige ainda $v(x)\ne0$. Aqui ele perde a entrada zero.

Também podemos decompor uma expressão. Para obter $\sqrt{1+x^2}$, uma escolha é elevar $x$ ao quadrado e aplicar em seguida $t\mapsto\sqrt{1+t}$. Outra é produzir primeiro $1+x^2$ e só depois extrair a raiz. As duas decomposições funcionam para todo real.

:::tente
Na tabela inicial, conserve o domínio e reduza o contradomínio à imagem. Agora existe inversa?
:::resposta
Ainda não. Ao inverter as setas, a entrada $1$ teria duas saídas, $-1$ e $1$. Reduzir o contradomínio resolve o problema das saídas ausentes, mas mantém as repetições.
:::
