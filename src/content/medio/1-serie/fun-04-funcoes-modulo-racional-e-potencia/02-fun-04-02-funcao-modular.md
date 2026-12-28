---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-02
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Função modular
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Construção do gráfico modular por reflexão de trechos negativos.
status: ready
goals:
  - Localizar a troca de sinal da expressão interna
  - Refletir trechos do gráfico e encontrar o mínimo
prerequisites:
tags:
  - fun-04-02
canonicalIds:
  - FUN.04.02
---
Em $g(x)=|f(x)|$ cada saída negativa de $f$ troca de sinal. Uma ordenada $-3$ vira $3$, uma ordenada positiva fica onde estava. Portanto os trechos abaixo do eixo horizontal são refletidos nesse eixo. Os zeros permanecem os mesmos.

## Onde o gráfico muda de direção

Considere $g(x)=|2x-6|$. O sinal interno muda em $x=3$. À esquerda, $g(x)=6-2x$. A partir de $3$, $g(x)=2x-6$. Os ramos se encontram em $(3,0)$ e passam por $(2,2)$ e $(4,2)$.

Em $h(x)=|2x-6|-1$, subtrair uma unidade desloca todos os pontos para baixo. O mínimo agora vale $-1$.

O módulo da saída difere de aplicar o módulo à entrada. Para $f(x)=x-2$, em $x=-1$ temos $|f(-1)|=3$ e $f(|-1|)=-1$.

## Desenhar a partir das distâncias

Na expressão $|2x-6|=2|x-3|$, a saída mede o dobro da distância de $x$ a $3$. Para obter uma altura de seis unidades, basta ir três unidades para cada lado de $3$. Chegamos às entradas $0$ e $6$. Essa leitura fornece dois pontos do gráfico sem montar uma tabela.

O mesmo raciocínio descreve $y=a|x-h|+k$, com $a\ne0$. No ponto $(h,k)$ a distância se anula. A cada passo dado para longe de $h$, em qualquer dos sentidos, a altura varia $a$ unidades. Se $a$ for negativo, o ponto central será o mais alto do desenho.

## Quando há dois módulos

Considere $p(x)=|x-1|+|x-4|$. Uma pessoa situada entre $1$ e $4$ está a distâncias que somam $3$ desses dois pontos. Se estiver duas unidades à esquerda de $1$, estará também duas unidades mais longe de $4$. A soma das distâncias passa de $3$ a $7$.

Algebricamente, basta separar a reta nos pontos onde algum argumento muda de sinal.

$$
p(x)=\begin{cases}
5-2x,&x<1,\\
3,&1\le x\le4,\\
2x-5,&x>4.
\end{cases}
$$

O valor mínimo ocorre ao longo de um segmento inteiro.

:::tente
Quais são os zeros de $h(x)=|2x-6|-1$?
:::resposta
A distância de $x$ a $3$ precisa ser $1/2$, pois $2|x-3|=1$. As entradas são $5/2$ e $7/2$. Ambas ficam à mesma distância do eixo de simetria.
:::
