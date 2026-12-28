---
id: quadratic-function-concept
topicId: function-quadratic
title: Forma geral e concavidade da parábola
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Termo quadrático, concavidade e simetria da parábola.
status: ready
goals:
  - Reconhecer função quadrática
  - Interpretar coeficiente a
  - Comparar gráficos
prerequisites:
tags:
canonicalIds:
  - FUN.03.01
  - FUN.03.02
  - FUN.03.03
---
As saídas de $x^2$ nas entradas $-2,-1,0,1,2$ são $4,1,0,1,4$. A simetria vem de $(-x)^2=x^2$. O gráfico é uma parábola.

Toda função $f(x)=ax^2+bx+c$ com $a\ne0$ pode ser escrita como $a(x-h)^2+k$. Basta expandir e comparar os termos. Devem valer $-2ah=b$ e $ah^2+k=c$. Desse modo, $h=-b/(2a)$ e $k=f(h)$. O gráfico resulta de deslocar e reescalar o de $x^2$.

## Como ler os deslocamentos

Em $f(x)=-2(x-1)^2+3$, o eixo de simetria é $x=1$. Entradas $1-t$ e $1+t$ produzem igualmente $3-2t^2$. Por exemplo, $f(0)=f(2)=1$. À medida que a distância ao eixo aumenta, a saída diminui. A concavidade é para baixo.

O sinal de $a$ determina a concavidade, não o sinal de todas as saídas. Em $x^2-4$, a concavidade é para cima e $f(0)=-4$.

## Recuperar o eixo a partir da expressão desenvolvida

Considere $2x^2-8x+5$. Primeiro, tire o coeficiente $2$ dos termos que contêm $x$. Obtemos $2(x^2-4x)+5$. O início do quadrado $(x-2)^2$ já está entre parênteses. Falta o termo $4$. Ao acrescentá-lo dentro dos parênteses, aumentamos o valor total em $2\cdot4=8$. Descontamos essas oito unidades fora deles.

$$
2(x^2-4x+4)+5-8=2(x-2)^2-3.
$$

O eixo é $x=2$, e o ponto mais baixo tem coordenadas $(2,-3)$. As entradas $1$ e $3$ produzem $-1$. As entradas $0$ e $4$ produzem $5$. Temos cinco pontos para esboçar a parábola, embora só tenhamos calculado três alturas.

## O que muda de um passo para o seguinte

Nas entradas $0,1,2,3,4$, as variações sucessivas da altura são $-6,-2,2,6$. Cada variação supera a anterior em $4$. Para uma quadrática qualquer,

$$
f(x+1)-f(x)=a(2x+1)+b.
$$

Aqui usamos $(x+1)^2-x^2=2x+1$. Ao substituir $x$ por $x+1$, essa diferença aumenta de $2a$, valor constante. Isso explica outra maneira de reconhecer o efeito do coeficiente $a$ em uma tabela.

:::tente
Quais valores de $x$ fazem $2(x-2)^2-3$ valer $-2$?
:::resposta
Somando $3$ e dividindo por $2$, obtemos $(x-2)^2=1/2$. Logo $x=2\pm\sqrt{1/2}$. Uma entrada está de cada lado do eixo e ambas ficam à mesma distância dele.
:::
