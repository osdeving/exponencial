---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-05
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Simetria central
difficulty: Médio
estimatedMinutes: 16
order: 5
summary: Determinar o centro de uma meia-volta e testar a simetria de uma figura.
status: ready
goals:
  - Determinar o centro de uma meia-volta e testar a simetria de uma figura
prerequisites:
tags:
  - geo-07-05
canonicalIds:
  - GEO.07.05
---
## Simetria central

Prenda o centro de um cartão retangular e dê meia-volta. Cada canto ocupa a posição do canto oposto. Para que a figura tenha **simetria central**, a imagem de todo ponto do cartão também deve pertencer ao cartão.

Na meia-volta de centro $O$, o ponto $P$ e sua imagem $P'$ estão alinhados com $O$ e em lados opostos, à mesma distância. Logo $O$ é o ponto médio de $PP'$.

### Recuperar o centro

Se $(1,5)$ vai a $(7,-1)$, o centro tem coordenadas $((1+7)/2,(5-1)/2)=(4,2)$. Agora tome $(3,2)$, uma unidade à esquerda do centro. Sua imagem é $(5,2)$.

Uma figura pode admitir uma meia-volta sem admitir nenhuma reflexão. Um paralelogramo oblíquo de lados desiguais tem essa propriedade.

### Uma fórmula para testar todos os pares

Se o centro é $O=(h,k)$ e o ponto de partida é $P=(x,y)$, as coordenadas do centro são as médias das coordenadas de $P$ e $P'$. Assim $x+x'=2h$ e $y+y'=2k$. Isolando as coordenadas procuradas obtemos

$P'=(2h-x,\,2k-y).$

Por exemplo, no cartão com centro $(4,2)$, o ponto $(6,7)$ teria de ir a $(2,-3)$. É possível conferir sem médias. Do centro ao primeiro ponto andamos duas casas para a direita e cinco para cima. Do centro ao segundo damos os mesmos passos nos sentidos contrários.

### O teste de um quadrilátero

Considere os vértices $A=(0,0)$, $B=(4,0)$, $C=(6,2)$ e $D=(2,2)$, nessa ordem. A diagonal $AC$ tem ponto médio $(3,1)$. A diagonal $BD$ tem exatamente o mesmo ponto médio. A meia-volta em torno dele troca $A$ por $C$ e $B$ por $D$. Por consequência, também troca os lados opostos. A figura coincide com sua imagem.

Se movermos apenas $C$ para $(7,2)$, as diagonais passam a ter pontos médios diferentes. Nenhuma meia-volta pode trocar simultaneamente os dois pares de cantos opostos nesse novo quadrilátero convexo.

### Duas meias-voltas

Dê meia-volta primeiro em torno de $(0,0)$ e depois em torno de $(3,1)$. O ponto $(x,y)$ vai a $(-x,-y)$ e daí a $(6+x,2+y)$. A figura inteira acaba deslocada por $(6,2)$. Essa translação tem o dobro do deslocamento que leva o primeiro centro ao segundo. Se invertermos a ordem, o resultado será a translação oposta.

:::tente
É possível dar meia-volta num triângulo de área positiva e fazê-lo coincidir consigo mesmo?
:::resposta
Não. Os vértices teriam de trocar de lugar aos pares. Sobraria um vértice fixo, necessariamente o centro da meia-volta. Ele seria também o ponto médio dos outros dois, o que alinharia os três.
:::
