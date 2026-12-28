---
id: cal-03-integrais-cal-03-01
topicId: cal-03-integrais
title: Área sob curva como acumulação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Aproximar uma acumulação por faixas e controlar o erro.
status: ready
goals:
  - Aproximar uma acumulação por faixas e controlar o erro
prerequisites:
tags:
  - cal-03-01
canonicalIds:
  - CAL.03.01
---
## Quanto entrou no reservatório?

Uma bomba começa desligada e aumenta a vazão de modo que, após $t$ minutos, fornece $t$ litros por minuto. Não podemos multiplicar os dois minutos iniciais pela vazão final de 2 L/min. Isso daria 4 L, quantidade que exigiria a vazão máxima desde o início.

Do minuto zero ao primeiro, a vazão ficou entre 0 e 1 L/min. Nesse período entrou entre 0 e 1 litro. No segundo minuto, entrou entre 1 e 2 litros. Portanto, o volume total está entre 1 e 3 litros. Podemos estreitar a margem medindo a vazão a cada meio minuto.

| Duração de cada faixa (min) | Estimativa por baixo (L) | Estimativa por cima (L) |
| --- | --- | --- |
| 1 | 1 | 3 |
| $1/2$ | $1{,}5$ | $2{,}5$ |
| $1/4$ | $1{,}75$ | $2{,}25$ |

## A soma das áreas

Se uma taxa é constante, multiplicá-la pelo tempo dá o total. Quando varia, dividimos o tempo em intervalos pequenos e somamos produtos de taxa por duração. Para uma função contínua, essas somas se aproximam de uma integral definida quando o maior comprimento dos intervalos tende a zero.

Para uma função não negativa, a interpretação geométrica é a área entre o gráfico e o eixo horizontal.

## Exemplo resolvido

Para $f(x)=x$ em $[0,2]$, duas faixas de largura 1 dão soma inferior $0+1=1$ e superior $1+2=3$. Com $n$ faixas iguais, cada diferença de altura é $2/n$. A diferença entre as somas é $n(2/n)^2=4/n$ e tende a zero. A região é um triângulo de base 2 e altura 2, de área 2.

Somar só as alturas ignora a largura. Ao dobrar o número de faixas, a largura de cada uma cai pela metade.

## Uma região de borda curva

Agora a vazão é $f(t)=t^2$ no mesmo intervalo. Em $n$ faixas iguais, a largura é $2/n$ e o instante final da faixa de número $k$ é $2k/n$. Como a vazão cresce, escolhê-la no extremo direito fornece uma estimativa por cima,

$$
S_n=\sum_{k=1}^n\frac2n\left(\frac{2k}{n}\right)^2
=\frac{8}{n^3}\sum_{k=1}^n k^2.
$$

Para calcular a soma use $P(k)=k(k+1)(2k+1)/6$. Expandindo, obtemos $P(k)-P(k-1)=k^2$. Ao somar essas diferenças sobram apenas $P(n)-P(0)=P(n)$. Assim,

$$
S_n=\frac43\left(1+\frac1n\right)\left(2+\frac1n\right).
$$

Na estimativa por baixo aparecem as mesmas alturas interiores. Trocamos apenas a altura final, 4, pela inicial, zero. A diferença entre as estimativas é $4\cdot2/n=8/n$. Ambas convergem para $8/3$. Como o volume fica entre elas, entraram exatamente $8/3$ litros. Escrevemos esse resultado como $\int_0^2 t^2\,dt=8/3$. Os números 0 e 2 delimitam o período de acumulação.

:::tente
Para a vazão $t^2$ de 0 a 2 minutos, quantas faixas iguais garantem que as estimativas superior e inferior difiram por menos de $0{,}1$ litro?
:::resposta
A diferença é $8/n$. Queremos $8/n<0{,}1$, ou $n>80$. O mínimo é 81 faixas, pois com 80 a diferença seria exatamente um décimo de litro.
:::
