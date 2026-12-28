---
id: cal-04-outros-topicos-avancados-cal-04-03
topicId: cal-04-outros-topicos-avancados
title: Transformações matriciais
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Determinar a imagem de um vetor a partir das colunas de uma matriz.
status: ready
goals:
  - Determinar a imagem de um vetor a partir das colunas de uma matriz
prerequisites:
tags:
  - cal-04-03
  - ponte
canonicalIds:
  - CAL.04.03
---
## Uma transformação da malha quadriculada

Em uma tela quadriculada, mova o ponto $(1,0)$ para $(2,0)$ e o ponto $(0,1)$ para $(1,1)$. Queremos aplicar a mesma regra a cada passo horizontal e vertical, onde quer que comece o passo. Dois passos para a direita e um para cima passam a produzir um deslocamento de $2(2,0)+(1,1)=(5,1)$.

Se fixarmos a origem e permitirmos passos fracionários ou negativos, a mesma ideia dá um destino a cada ponto do plano. Guardamos os dois deslocamentos nas colunas de uma matriz,

$$
A=\begin{pmatrix}2&1\\0&1\end{pmatrix},
\qquad
A\begin{pmatrix}x\\y\end{pmatrix}
=\begin{pmatrix}2x+y\\y\end{pmatrix}.
$$

Uma matriz de duas linhas e duas colunas transforma $(x,y)$ na soma de $x$ vezes a primeira coluna e $y$ vezes a segunda. Isso decorre da multiplicação de cada linha pelo vetor coluna. Em particular, as imagens de $(1,0)$ e $(0,1)$ determinam a transformação inteira.

A regra preserva somas e multiplicações por escalares pela distributividade. Chama-se linear uma transformação com essas duas propriedades.

## Exemplo resolvido

Para $T(x,y)=(2x+y,y)$, as colunas são $(2,0)$ e $(1,1)$. Em $(3,-1)$, temos $3(2,0)-(1,1)=(5,-1)$. Para desfazer $(u,v)=T(x,y)$, recupere primeiro $y=v$, depois $x=(u-v)/2$.

A translação $(x,y)\mapsto(x+1,y)$ leva a origem a $(1,0)$. Nenhuma multiplicação por uma matriz de duas por duas pode fazer isso, pois a combinação com ambos os coeficientes nulos dá zero.

## Duas transformações em sequência

Seja $R(x,y)=(-y,x)$ a rotação de um quarto de volta no sentido anti-horário. O primeiro vetor da malha vai para $(0,1)$ e o segundo para $(-1,0)$. Esses são os vetores coluna da matriz de $R$.

Aplicando primeiro $T$ e depois $R$, chegamos a $R(2x+y,y)=(-y,2x+y)$. As colunas da composição são as imagens por $R$ das colunas de $A$. Por isso a matriz da última transformação aparece à esquerda no produto,

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}
\begin{pmatrix}2&1\\0&1\end{pmatrix}
=\begin{pmatrix}0&-1\\2&1\end{pmatrix}.
$$

Invertendo a ordem, $T(R(x,y))=T(-y,x)=(x-2y,x)$. O ponto $(1,0)$ vai para $(0,2)$ na primeira ordem e para $(1,1)$ na segunda.

## Quando se perde informação

Considere a projeção $P(x,y)=(x,0)$. Ela leva $(2,1)$ e $(2,9)$ ao mesmo ponto $(2,0)$. Nenhuma função aplicada a essa saída pode decidir qual das duas entradas recuperar. Na matriz, a segunda coluna é nula. Todo deslocamento vertical desaparece na multiplicação.

:::tente
Uma transformação linear leva $(1,0)$ a $(2,1)$ e $(0,1)$ a $(4,2)$. Ela admite inversa? Encontre duas entradas diferentes que justifiquem sua resposta.
:::resposta
O dobro do primeiro vetor deve ir ao dobro de sua imagem. Assim $(2,0)$ vai a $(4,2)$, o mesmo destino de $(0,1)$. Como a saída não determina a entrada, a transformação não admite inversa.
:::
