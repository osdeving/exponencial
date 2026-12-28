---
id: affine-concept
topicId: function-affine
title: Coeficientes da função afim
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Taxa de variação, valor inicial e distinção entre função afim e linear.
status: ready
goals:
  - Reconhecer forma afim
  - Ler coeficientes
  - Relacionar regra e gráfico
prerequisites:
tags:
canonicalIds:
  - FUN.02.01
  - FUN.02.02
  - FUN.02.06
---
Uma corrida custa $5$ unidades na partida e mais $2$ por quilômetro. Para $x$ quilômetros, o custo é $2x+5$. O valor fixo permanece o mesmo, qualquer que seja a distância.

Uma função afim tem a forma $f(x)=ax+b$, com $a,b$ constantes reais. O coeficiente linear $b$ é $f(0)$. O coeficiente angular $a$ mede a variação por unidade de entrada, pois, para $u\ne v$,

$$
\frac{f(v)-f(u)}{v-u}=\frac{a(v-u)}{v-u}=a.
$$

## Como recuperar a regra

Sabendo que uma função afim satisfaz $f(2)=11$ e $f(5)=23$, determine $a=(23-11)/(5-2)=4$. Substituir o primeiro par dá $11=8+b$, daí $b=3$. A regra é $f(x)=4x+3$.

Chamamos de linear a função com $b=0$. Nela, dobrar a entrada dobra a saída. Na corrida, $f(2)=9$ e $f(4)=13$ porque a partida se paga uma só vez. Admitimos aqui também funções afins constantes, com $a=0$.

## A taxa pode ser uma fração

Uma vela de $24$ centímetros mede $21$ centímetros após duas horas e $15$ após seis horas. Admitindo que queime a uma taxa constante, procure uma expressão para a altura $H(t)$ em centímetros, com $t$ em horas desde o início.

Das duas às seis horas a variação de altura foi $15-21=-6$ centímetros ao longo de $6-2=4$ horas. A taxa é $-6/4=-3/2$ centímetro por hora. O sinal negativo registra que a vela encurtou. Assim,

$$
H(t)=24-\frac{3}{2}t.
$$

A expressão confere com as duas medidas. Também permite prever quando a vela se esgotaria nesse modelo. Impor $H(t)=0$ dá $3t=48$ e $t=16$ horas. A expressão algébrica produz números negativos depois de $16$ horas, mas só o trecho $0\le t\le16$ descreve a altura da vela.

Se preferíssemos contar o tempo em minutos, cada minuto corresponderia a $1/60$ de hora. A taxa passaria a $-3/120=-1/40$ centímetro por minuto. A altura inicial continuaria igual a $24$. Ao interpretar um coeficiente, precisamos saber em que unidades se mediram as duas grandezas.

:::tente
Na função afim $f$, sabemos que $f(3)=8$ e $f(7)=8$. O que se pode afirmar sobre $f(100)$?
:::resposta
A taxa é $(8-8)/(7-3)=0$, de modo que $f(x)=8$ para todo $x$. Em particular, $f(100)=8$. Sem a hipótese de que $f$ seja afim, os dois dados não bastariam.
:::
