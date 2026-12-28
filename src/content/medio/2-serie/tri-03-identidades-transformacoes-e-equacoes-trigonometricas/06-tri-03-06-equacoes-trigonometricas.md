---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-06
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Equações trigonométricas
difficulty: Médio
estimatedMinutes: 15
order: 6
summary: Encontrar todas as soluções de uma equação trigonométrica e filtrar por intervalo.
status: ready
goals:
  - Encontrar todas as soluções de uma equação trigonométrica e filtrar por intervalo
prerequisites:
tags:
  - tri-03-06
canonicalIds:
  - TRI.03.06
---
## Encontrar todas as direções possíveis

Considere uma roda de raio 1 centrada na origem. Pede-se um ponto cuja altura seja $1/2$. Um deles corresponde a $30^\circ$, mas outro ponto, à esquerda do eixo vertical, está à mesma altura. Refletindo a primeira posição nesse eixo chegamos a $180^\circ-30^\circ=150^\circ$. As demais maneiras de atingir essa altura dão voltas inteiras antes ou depois de alcançar uma dessas posições.

Resolver $\sin t=c$ equivale a cortar o círculo unitário pela horizontal de altura $c$. Fora de $[-1,1]$ não há encontro. Para $\alpha=\arcsin c$, as soluções são $t=\alpha+2k\pi$ ou $t=\pi-\alpha+2k\pi$, com $k$ inteiro. Nos extremos $c=\pm1$, as famílias coincidem.

Para $\cos t=c$, a reflexão horizontal dá $t=\pm\arccos c+2k\pi$. Para $\tan t=c$, uma inclinação se repete a cada meia-volta e $t=\arctan c+k\pi$.

### Duas voltas no argumento

Resolva $\sin(2x)=1/2$ com $0\le x<2\pi$. O argumento $2x$ percorre $[0,4\pi)$. Seus valores possíveis são $\pi/6,5\pi/6,13\pi/6,17\pi/6$. Divida cada um por dois. Obtemos $x=\pi/12,5\pi/12,13\pi/12,17\pi/12$.

Não divida uma equação por $\sin x$ sem separar o caso em que ele é zero. Na igualdade $\sin x\cos x=\sin x$, por exemplo, essa divisão perderia $x=\pi$.

### Uma etapa algébrica antes da leitura do círculo

Para resolver $2\cos^2x-\cos x=0$ em $[0,2\pi)$, trate $\cos x$ como um único número repetido em dois termos. Coloque-o em evidência.

$$
\cos x\,(2\cos x-1)=0.
$$

O produto de dois números reais só é zero se pelo menos um deles for zero. O primeiro fator pede os dois pontos do eixo vertical, com ângulos $\pi/2$ e $3\pi/2$. Para o segundo, de $2\cos x=1$ resulta $\cos x=1/2$. A vertical de abscissa $1/2$ corta o círculo nas direções $\pi/3$ e $5\pi/3$. Há quatro soluções.

A substituição na expressão original é simples. Quando o cosseno vale zero, os dois termos se anulam. Quando vale $1/2$, temos $2(1/2)^2-1/2=0$. A conferência mostra que as candidatas funcionam. O que garante que nenhuma ficou de fora foi a divisão em dois casos pelo produto nulo, seguida da leitura de todos os pontos do círculo em cada caso.

:::tente
Resolva $2\cos^2 x=1$ em $0\le x<2\pi$. O que se perderia ao tirar a raiz positiva dos dois lados sem o módulo?
:::resposta
Temos $|\cos x|=\sqrt2/2$. Para o sinal positivo obtemos $\pi/4$ e $7\pi/4$. Para o negativo, $3\pi/4$ e $5\pi/4$. Ignorar o módulo eliminaria estas duas últimas soluções.
:::
