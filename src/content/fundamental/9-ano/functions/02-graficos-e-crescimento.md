---
id: functions-graphs
topicId: functions
title: Gráficos e Crescimento
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Lê tendências e comportamento de uma função em gráfico simples.
status: ready
goals:
  - Ler pontos de um gráfico
  - Identificar crescimento e decrescimento
prerequisites:
tags:
canonicalIds:
  - FUN.01.04
  - FUN.01.05
  - FUN.01.06
  - FUN.01.07
  - FUN.01.08
  - FUN.01.12
  - FUN.01.15
---
Uma entrada $x$ e sua saída $f(x)$ determinam um ponto no plano. O primeiro número dá a posição no eixo horizontal, o segundo a altura. O gráfico reúne os pontos $(x,f(x))$ de todas as entradas do domínio.

Considere o gráfico de $f(x)=2-x$ para entradas reais. Três de seus pontos aparecem na tabela.

| $x$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $f(x)$ | $2$ | $1$ | $0$ |

O ponto $(0,2)$ marca a interseção com o eixo vertical. Ele existe porque o domínio inclui zero. A entrada $2$ é um **zero da função**, pois $f(2)=0$. O gráfico encontra o eixo horizontal em $(2,0)$.

## Comparar saídas

Uma função é estritamente crescente em um intervalo quando $u<v$ implica $f(u)<f(v)$ para quaisquer entradas do intervalo. Se $u<v$ implica $f(u)>f(v)$, é estritamente decrescente. Se todas as saídas são iguais, é constante, e o gráfico nesse intervalo é horizontal.

Para $f(x)=2-x$ e $u<v$, vale $f(v)-f(u)=u-v<0$. Isso prova o decrescimento para todas as entradas, algo que a tabela de três pontos sozinha não poderia provar.

## Duas regras no mesmo gráfico

Um estacionamento cobra um valor fixo pelas duas primeiras horas e depois uma unidade por hora adicional, inclusive frações proporcionais. Se o valor inicial é quatro, a cobrança para $t>0$ é

$$
C(t)=\begin{cases}
4,&0<t\le2,\\
4+(t-2),&t>2.
\end{cases}
$$

A saída é constante até duas horas. A partir daí cresce. Em $t=2$ aplica-se a primeira regra. Para $t=3{,}5$, a segunda dá $4+1{,}5=5{,}5$. As condições indicam sem ambiguidade qual expressão usar.

## Simetrias e repetição

Num domínio simétrico em relação a zero, $g$ é **par** quando $g(-x)=g(x)$, como ocorre com $x^2$. Os pontos correspondentes se refletem no eixo vertical. É **ímpar** quando $g(-x)=-g(x)$, como $x^3$. Nesse caso a reflexão é em relação à origem.

Uma função real é **periódica** se existe $T>0$ que, somado ou subtraído de qualquer entrada, preserva o domínio e a saída. Por exemplo, a posição do ponteiro dos minutos em um relógio ideal repete-se a cada $60$ minutos. Para um exemplo numérico em horas inteiras, o resto da divisão por $24$ repete-se porque acrescentar $24$ altera apenas o quociente.

## Mover o gráfico

Se $(u,v)$ pertence ao gráfico de $g$, então $(u+3,v)$ pertence ao de $g(x-3)$, pois $(u+3)-3=u$. O deslocamento é para a direita. Já em $g(x)+3$ o mesmo ponto passa a $(u,v+3)$, três unidades acima.

Em $-g(x)$ trocamos o sinal da altura e refletimos o gráfico no eixo horizontal. Em $g(-x)$ trocamos o sinal da entrada e refletimos no eixo vertical. O gráfico de $2g(x)$ dobra todas as alturas. Em $g(2x)$, por sua vez, a entrada $u/2$ produz a antiga saída $g(u)$, comprimindo as posições horizontais à metade.

## Em que intervalo a função cresce?

Uma mesma função pode descer num trecho e subir em outro. Para $g(x)=x^2$, compare duas entradas $u<v$. A diferença entre as alturas vale $v^2-u^2=(v-u)(v+u)$. O primeiro fator é positivo. Se $u<v\le0$, a soma é negativa, logo $g(v)<g(u)$. Se $0\le u<v$, a soma é positiva e $g(v)>g(u)$.

Ao escolher uma entrada de cada lado de zero, a soma pode ter qualquer sinal. Os pares $(-3,1)$, $(-2,2)$ e $(-1,3)$ dão, nessa ordem, queda, empate e aumento na altura. Por isso é preciso dizer em qual intervalo vale a afirmação de crescimento.

:::tente
Uma função estritamente crescente em toda a reta pode ter dois zeros distintos?
:::resposta
Se $u<v$ fossem dois zeros, teríamos simultaneamente $f(u)<f(v)$ e $f(u)=f(v)=0$. A contradição elimina essa possibilidade. A existência de um zero é outra questão.
:::
