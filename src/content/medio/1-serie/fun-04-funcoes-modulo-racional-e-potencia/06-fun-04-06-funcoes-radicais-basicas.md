---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-06
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Funções radicais básicas
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: Raízes de índice par e ímpar, domínio e inversão de potências.
status: ready
goals:
  - Determinar domínio e imagem de uma função com raiz quadrada
  - Explicar por que a raiz cúbica admite entradas negativas
prerequisites:
tags:
  - fun-04-06
canonicalIds:
  - FUN.04.06
---
Tanto $3$ como $-3$ têm quadrado $9$. Para associar a $9$ uma única raiz quadrada real, convencionamos escolher a não negativa. Por isso $x\mapsto\sqrt{x}$ é a inversa do quadrado restrito a $x\ge0$.

A função cúbica, em contraste, percorre todos os reais sem repetição. Para $u>v$, a diferença $u^3-v^3=(u-v)(u^2+uv+v^2)$ é positiva, pois o segundo fator é $(u+v/2)^2+3v^2/4$ e não pode zerar nesse caso. Assim $\sqrt[3]{-8}=-2$ é a única raiz cúbica real de $-8$.

## Deslocamento da raiz quadrada

Em $g(x)=\sqrt{2x-6}+1$, exija $2x-6\ge0$, logo $x\ge3$. O menor valor é $1$, em $x=3$. Todo $y\ge1$ ocorre, pois $x=((y-1)^2+6)/2$ satisfaz $g(x)=y$.

Para encontrar a entrada de saída $5$, a raiz deve valer $4$. Então $2x-6=16$ e $x=11$.

A regra $\sqrt{u+v}=\sqrt u+\sqrt v$ já falha em $u=9,v=16$. Os resultados são $5$ e $7$.

## A raiz cresce sempre à mesma taxa?

Os intervalos de $0$ a $1$ e de $9$ a $10$ têm o mesmo comprimento. No primeiro, a raiz passa de $0$ a $1$. No segundo, passa de $3$ a $\sqrt{10}$. Para medir esse segundo aumento sem arredondar, observe que o produto de uma diferença pela soma correspondente é uma diferença de quadrados.

$$
(\sqrt{10}-3)(\sqrt{10}+3)=10-9=1.
$$

Logo o aumento foi de $1/(\sqrt{10}+3)$, menor que $1/6$. Para qualquer $x\ge0$, a mesma conta dá

$$
\sqrt{x+1}-\sqrt x=\frac{1}{\sqrt{x+1}+\sqrt x}.
$$

O denominador é positivo e aumenta com $x$. De fato, entre dois números não negativos o maior tem a maior raiz, pois elevar ao quadrado preserva a ordem nessa região. Assim, para passos unitários iguais, a função continua crescendo e os acréscimos vão ficando menores.

Se a raiz aparecer no denominador de uma fração, precisamos verificar também se ela se anula. Em $1/\sqrt{4-x}$, a entrada $4$ produziria divisão por zero. A condição é $4-x>0$, ou $x<4$.

## Escolher o ramo de uma inversa

Ao resolver $y=(x-2)^2+1$ para $x$, encontramos $x=2\pm\sqrt{y-1}$. Para $y=10$, por exemplo, servem $5$ e $-1$. Se o domínio inicial for $x\ge2$, só a escolha com o sinal positivo respeita essa condição. A inversa é então $y\mapsto2+\sqrt{y-1}$ para $y\ge1$. Restringindo o domínio original a $x\le2$, obtemos outra inversa, $y\mapsto2-\sqrt{y-1}$, com o mesmo domínio de saídas antigas. A escolha do sinal corresponde à escolha do ramo da parábola.

:::tente
A função $p(x)=\sqrt{9-x^2}$ admite quais entradas reais? Quais são suas saídas possíveis?
:::resposta
Precisamos de $x^2\le9$, isto é, $-3\le x\le3$. A raiz fica entre $0$ e $3$. Para cada $y$ nesse intervalo, a escolha $x=\sqrt{9-y^2}$ dá $p(x)=\sqrt{y^2}=y$. Logo a imagem é $[0,3]$.
:::
