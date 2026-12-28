---
id: determinants-intro
topicId: matrices-systems
title: Determinantes de Ordem 2 e 3
difficulty: Difícil
estimatedMinutes: 20
order: 2
summary: Cálculo de determinantes e efeito das operações de linha.
status: ready
goals:
  - Calcular determinantes
  - Usar regra de Sarrus
  - Comparar resultados
prerequisites:
tags:
canonicalIds:
  - ALG.09.07
  - ALG.09.08
---
O determinante da matriz com linhas $(a,b)$ e $(c,d)$ é $ad-bc$. Ele mede a área orientada do paralelogramo formado pelos dois vetores. De fato, se $(a,b)\ne(0,0)$, o vetor perpendicular unitário $(-b,a)/\sqrt{a^2+b^2}$ projeta o segundo lado numa altura com sinal. Multiplique essa altura pelo comprimento da base e sobra $ad-bc$. Com base nula, ambos os valores são zero.

Em ordem três, tome as linhas $(a,b,c),(d,e,f),(g,h,i)$. A expansão pelos menores da primeira linha dá

$$

a(ei-fh)-b(di-fg)+c(dh-eg).

$$

Ao distribuir, os termos positivos são $aei,bfg,cdh$ e os negativos $ceg,bdi,afh$. A regra de Sarrus dispõe esses seis produtos em diagonais repetindo as duas primeiras colunas à direita.

## A regra de Sarrus em ordem três

Para $A=\begin{pmatrix}1&2&0\\3&1&4\\0&2&1\end{pmatrix}$, o último elemento da primeira linha é zero. A expansão reduz-se a $1(1-8)-2(3-0)=-7-6=-13$.

Cada produto contém uma entrada de cada linha. Multiplicar uma linha por $k$ multiplica o determinante por $k$. Trocar duas linhas inverte o sinal, como se verifica emparelhando os seis produtos. Linhas iguais dão, assim, determinante nulo.

Somar a uma linha um múltiplo de outra preserva o determinante. Pela distributividade, a contribuição extra contém duas linhas proporcionais e vale zero. A regra de Sarrus é própria da ordem três. Repetir diagonais na ordem quatro deixaria de fora termos da expansão.
