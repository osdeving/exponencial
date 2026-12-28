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
# Transformações matriciais

Uma matriz de duas linhas e duas colunas transforma $(x,y)$ na soma de $x$ vezes a primeira coluna e $y$ vezes a segunda. Isso decorre da multiplicação de cada linha pelo vetor coluna. Em particular, as imagens de $(1,0)$ e $(0,1)$ determinam a transformação inteira.

A regra preserva somas e multiplicações por escalares pela distributividade. Chama-se linear uma transformação com essas duas propriedades.

## Exemplo resolvido

Para $T(x,y)=(2x+y,y)$, as colunas são $(2,0)$ e $(1,1)$. Em $(3,-1)$, temos $3(2,0)-(1,1)=(5,-1)$. Para desfazer $(u,v)=T(x,y)$, recupere primeiro $y=v$, depois $x=(u-v)/2$.

A translação $(x,y)\mapsto(x+1,y)$ leva a origem a $(1,0)$. Nenhuma multiplicação por uma matriz de duas por duas pode fazer isso, pois a combinação com ambos os coeficientes nulos dá zero.
