---
id: exponential-function
topicId: exponential-logarithmic
title: Função Exponencial
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Potências de base positiva, crescimento e comparação de expoentes.
status: ready
goals:
  - Ler potência com variável no expoente
  - Comparar crescimento
  - Interpretar gráficos exponenciais
prerequisites:
tags:
canonicalIds:
  - FUN.05.01
  - FUN.05.02
  - FUN.05.03
  - FUN.05.04
  - FUN.05.05
  - FUN.05.06
---
Para $x=-1,0,1,2$, as saídas de $2^x$ são $1/2,1,2,4$. Cada passo à direita multiplica por dois. Em geral, uma função exponencial $f(x)=a^x$ tem base fixa $a>0$, $a\ne1$. A variável é o expoente.

Nos racionais, $a^{p/q}=\sqrt[q]{a^p}$ para $q$ inteiro positivo. Para expoentes reais usamos a extensão contínua dessas potências por aproximações racionais. A existência dessa extensão é um resultado da análise real. As leis das potências se conservam ao passar aos limites.

Se $a>1$ e $h>0$, temos $a^h>1$. De fato, para expoentes racionais positivos isso decorre da definição de raiz. Para $h$ real, tome um racional $r$ entre $0$ e $h$ e aproxime $h$ por racionais maiores que $r$. O limite é pelo menos $a^r>1$. Assim $a^{x+h}=a^xa^h>a^x$. Se $0<a<1$, use $a^x=(1/a)^{-x}$ para concluir que a função decresce.

## O que muda quando a base é menor que um

Resolva $(1/2)^{2x-1}>1/8$. Escreva $1/8=(1/2)^3$. Como a base está entre zero e um, a maior saída vem do menor expoente. Assim $2x-1<3$, ou $x<2$. A igualdade ocorre em $x=2$.

Ambos os gráficos passam por $(0,1)$, têm domínio real e imagem $(0,+\infty)$. Para base maior que um, as potências inteiras crescem sem limite, pois $(1+t)^n\ge1+nt$ para $t>0$ e $n$ natural. Seus inversos tendem a zero. Pela continuidade, todo valor positivo é atingido entre duas potências. Para base menor que um, trocam-se os sentidos.

A base $1$ produziria uma constante. A base $-2$ impediria, por exemplo, calcular o valor real na entrada $1/2$.

## Resolver uma equação com duas potências

Em $4^x-5\cdot2^x+4=0$, igualar expoentes diretamente não é possível. Primeiro observe que $4^x=(2^2)^x=(2^x)^2$. A quantidade $2^x$ aparece uma vez ao quadrado e outra vez no primeiro grau.

Chamando $2^x$ de $t$, resolvemos $t^2-5t+4=0$. A fatoração $(t-1)(t-4)=0$ indica $2^x=1$ ou $2^x=4$. Como $1=2^0$ e $4=2^2$, as soluções são $0$ e $2$. O crescimento estrito assegura que cada uma das duas igualdades forneça uma única entrada.

O cuidado na volta muda a resposta em $4^x-2^x-2=0$. Agora a fatoração é $(t-2)(t+1)=0$. A resposta $t=-1$ resolve a quadrática auxiliar, mas nenhuma potência de base positiva assume esse valor. Só resta $2^x=2$, isto é, $x=1$.

## Ler um gráfico deslocado

Em $g(x)=2^x-3$, descontamos três unidades de todas as alturas. O gráfico cruza o eixo vertical em $(0,-2)$ e, à esquerda, aproxima-se da reta $y=-3$ sem alcançá-la. A imagem passa a ser $(-3,+\infty)$.

## Reconstruir o modelo exponencial

Suponha que $F(x)=Ca^x$, com $C>0$ e $a>0$, e que $F(1)=6$ e $F(3)=24$. Dividir o segundo dado pelo primeiro elimina $C$. Assim $24/6=a^{3-1}$. Como a base é positiva, $a=2$ e a primeira igualdade fornece $C=3$. Verificamos que $F(x)=3\cdot2^x$ satisfaz as duas condições. A cada passo de uma unidade, o quociente de duas saídas consecutivas permanece constante. No modelo afim, a grandeza que se mantém constante é a diferença.

:::tente
Determine o zero de $g(x)=2^x-3$ entre dois inteiros consecutivos sem calcular logaritmos.
:::resposta
Como $2^1=2<3<4=2^2$, o zero está entre $1$ e $2$. A continuidade garante a passagem por zero e o crescimento estrito impede uma segunda passagem.
:::
