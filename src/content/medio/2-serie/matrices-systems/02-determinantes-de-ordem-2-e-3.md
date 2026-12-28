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

## Usar zeros para encurtar a conta

Na matriz do exemplo, substitua a segunda linha pela segunda menos três vezes a primeira. Ela passa a $(0,-5,4)$. A primeira coluna agora é $(1,0,0)^T$. Na expansão, só sobrevivem os produtos que usam esse $1$. Sobra o determinante formado pelas duas últimas linhas e colunas, $(-5)\cdot1-4\cdot2=-13$. O resultado é o mesmo, mas a escolha do método reduziu a quantidade de operações.

## Quando uma transformação pode ser desfeita

Na ordem dois, escreva $D=ad-bc$ e observe o produto

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}
\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
=\begin{pmatrix}D&0\\0&D\end{pmatrix}.
$$

Os zeros vêm de $-ab+ba=0$ e $cd-dc=0$. Na ordem inversa obtemos a mesma matriz. Quando $D\ne0$, dividir a segunda matriz por $D$ dá a inversa da primeira.

Se $D=0$ e a primeira linha é não nula, a coluna $(b,-a)^T$ é diferente de zero e sua imagem é $(0,bc-ad)^T=(0,0)^T$. A coluna nula também tem essa imagem. Se apenas a segunda linha é não nula, use $(d,-c)^T$. Se ambas são nulas, toda coluna tem imagem nula. Em nenhum desses casos há inversa.

:::tente
Para quais valores de $t$ a matriz de linhas $(2,3)$ e $(4,t)$ perde a inversa?
:::resposta
O determinante $2t-12$ se anula apenas em $t=6$. Nesse caso a segunda linha é o dobro da primeira, e a segunda coordenada da saída não traz informação adicional.
:::
