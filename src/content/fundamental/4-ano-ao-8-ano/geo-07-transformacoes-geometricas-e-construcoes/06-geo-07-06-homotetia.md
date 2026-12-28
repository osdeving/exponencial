---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-06
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Homotetia
difficulty: Médio
estimatedMinutes: 16
order: 6
summary: Distinguir o fator de escala dos comprimentos do fator das áreas.
status: ready
goals:
  - Distinguir o fator de escala dos comprimentos do fator das áreas
prerequisites:
tags:
  - geo-07-06
  - intermediario
canonicalIds:
  - GEO.07.06
---
## Homotetia

Um projetor em $O$ amplia uma imagem. Se um ponto fica ao dobro da distância na mesma direção, escrevemos $OP'=2OP$. Na **homotetia** de razão $k\ne0$, multiplicamos por $k$ os deslocamentos medidos a partir de $O$. Quando $k<0$, a imagem fica no lado oposto.

As diferenças de coordenadas entre quaisquer dois pontos também são multiplicadas por $k$. Assim cada comprimento fica multiplicado por $\lvert k\rvert$.

### Uma redução com inversão

Com centro na origem e $k=-1/2$, o ponto $(6,-4)$ vai a $(-3,2)$. Um retângulo de lados $6$ e $4$ passa a ter lados $3$ e $2$. Sua área cai de $24$ para $6$.

A área do retângulo recebe o fator $\lvert k\rvert$ duas vezes, uma em cada lado. O produto é $k^2$, mesmo quando $k$ é negativo.

### A ampliação depende do centro

Uma foto na malha tem um canto em $P=(5,3)$. Amplie-a com razão 2 mantendo fixo o ponto $O=(1,1)$. O caminho de $O$ a $P$ avança 4 unidades na horizontal e 2 na vertical. O caminho ampliado avança 8 e 4. Saindo de $O$, chegamos a $(9,5)$.

Multiplicar diretamente 5 e 3 por 2 teria dado $(10,6)$. Essa resposta é legítima para outro centro. Para evitar a confusão, escreva as operações na ordem em que foram realizadas. A abscissa da imagem será $h+k(x-h)$ se $h$ for a abscissa do centro. O termo $x-h$ mede o deslocamento a partir dele.

### O que acontece com os lados

Considere dois vértices. Ao subtrair as abscissas de suas imagens, a parcela fixa do centro desaparece. Sobra $k(x_2-x_1)$. O mesmo ocorre com a diferença vertical. A razão entre subida e avanço fica inalterada quando o avanço é diferente de zero. Lados verticais continuam verticais. Por isso um segmento e sua imagem são paralelos ou ficam na mesma reta.

Para desfazer a ampliação aplique a razão $1/k$ com o mesmo centro. Isso explica por que excluímos zero. Com razão zero o desenho inteiro cairia em $O$, sem deixar informação que permitisse recuperá-lo.

:::tente
Uma homotetia com centro na origem leva $(2,1)$ a $(-6,-3)$. Por quanto ela multiplica o perímetro e a área de um retângulo?
:::resposta
A razão é $-3$. Cada lado aumenta por um fator $3$, portanto o perímetro também. A área recebe o fator $3^2=9$.
:::
