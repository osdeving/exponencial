---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-07
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Teorema de Bolzano
difficulty: Médio
estimatedMinutes: 12
order: 7
summary: O que a troca de sinal garante sobre as raízes de uma função contínua.
status: ready
goals:
  - Usar continuidade e sinais opostos para localizar uma raiz
  - Estreitar um intervalo sem supor unicidade
prerequisites:
tags:
  - alg-08-07
canonicalIds:
  - ALG.08.07
---
Se uma função real $f$ é contínua no intervalo fechado $[a,b]$ e $f(a)f(b)<0$, existe pelo menos um $c$ entre $a$ e $b$ com $f(c)=0$. É o teorema de Bolzano. Todo polinômio é contínuo, pois se obtém de constantes e da função identidade por somas e produtos.

Uma justificativa usa a completude dos reais, segundo a qual intervalos fechados encaixados de comprimentos tendendo a zero têm um ponto comum. Divida o intervalo ao meio. Se o ponto médio não for raiz, conserve a metade cujas pontas têm sinais opostos. Repita. No ponto comum $c$, um valor estritamente positivo ou negativo manteria esse sinal numa vizinhança por continuidade. Isso é impossível, pois os extremos de sinais opostos se aproximam de $c$.

## Como cercar uma raiz

Para $f(x)=x^3-x-1$, temos $f(1)=-1$ e $f(2)=5$. O meio é $1{,}5$ e $f(1{,}5)=0{,}875$. Conservamos $[1,1{,}5]$. Como $f(1{,}25)=-0{,}296875$, a raiz procurada está entre $1{,}25$ e $1{,}5$.

A continuidade importa. A função $1/x$ tem sinais contrários em $-1$ e $1$, mas nem está definida em zero e não tem raiz. Tampouco a mudança de sinal garante unicidade.

## Existência, unicidade e precisão

No exemplo, podemos ainda provar que há uma única raiz entre $1$ e $2$. Para $1\le u<v\le2$, use a diferença de cubos.

$$
f(v)-f(u)=(v-u)(v^2+vu+u^2-1).
$$

O primeiro fator é positivo. No segundo, cada uma das três parcelas positivas vale pelo menos $1$. Logo a função é estritamente crescente nesse intervalo. Depois de passar por zero, já não pode voltar a ele.

O procedimento de dividir ao meio, conhecido como **bisseção**, permite controlar o erro. Partimos de um intervalo de comprimento $1$. Depois de dez divisões, se ainda não encontramos a raiz exata, o intervalo conservado mede $1/1024$. Seu ponto médio dista da raiz no máximo $1/2048$, pois a maior distância possível até um ponto do intervalo é metade do comprimento.

Se os sinais nos extremos coincidirem, o teste nada decide. Em $[-2,2]$ as funções $x^2+1$, $x^2$ e $x^2-1$ são positivas nos dois extremos e têm respectivamente zero, uma e duas raízes distintas no interior.

:::tente
O polinômio $p(x)=x(x-1)(x+1)$ muda de sinal entre $-2$ e $2$. Quantas raízes tem nesse intervalo?
:::resposta
São três, $-1$, $0$ e $1$, pela fatoração. Como $p(-2)=-6$ e $p(2)=6$, o teorema assegurava pelo menos uma. A contagem exigiu informação adicional.
:::
