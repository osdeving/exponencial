---
id: geo-06-circunferencia-e-circulo-geo-06-09
topicId: geo-06-circunferencia-e-circulo
title: Área do círculo
difficulty: Médio
estimatedMinutes: 15
order: 9
summary: Relacionar a área do disco ao raio e ao comprimento da borda.
status: ready
goals:
  - Relacionar a área do disco ao raio e ao comprimento da borda
prerequisites:
tags:
  - geo-06-09
canonicalIds:
  - GEO.06.09
---
## Área do círculo

Inscreva no círculo um polígono regular e ligue cada vértice ao centro. Os triângulos formados têm a mesma altura $h$, medida do centro até cada lado. Ao somar as áreas, as bases somam o perímetro $p$. Logo a área do polígono é $ph/2$.

Aumentando indefinidamente o número de lados, o perímetro se aproxima de $2\pi r$ e a altura se aproxima de $r$. Os polígonos regulares circunscritos dão o mesmo limite por fora. Essa passagem ao limite explica a fórmula $A=2\pi r\cdot r/2=\pi r^2$.

### De um contorno à área

Um jardim circular tem contorno $12\pi$ m. Divida por $2\pi$ para obter o raio $6$ m. A área é $\pi\cdot6^2=36\pi$ metros quadrados.

Uma volta tem unidade de comprimento. Uma área tem unidade ao quadrado. Multiplicar o contorno pelo raio sem dividir por dois contaria a área duas vezes.

### Duas estimativas para a mesma área

Considere o jardim de raio 6 m. Um quadrado que o envolva e toque o círculo nos quatro lados terá lado 12 m, portanto área 144 metros quadrados. Podemos ainda desenhar um quadrado dentro do jardim com os quatro vértices na borda. Sua diagonal é o diâmetro, 12 m. A área desse quadrado é $12^2/2=72$ metros quadrados.

A área do jardim precisa ficar entre 72 e 144. O valor $36\pi$, cerca de 113,1, passa no teste. Se tivéssemos usado o diâmetro como raio, obteríamos $144\pi$, que nem sequer cabe no quadrado de fora. A comparação detecta o erro sem calcular casas decimais de $\pi$.

Esses dois quadrados já mostram a ideia da aproximação por polígonos. Os lados do quadrado externo deixam pedaços sobrando nos cantos. Os do quadrado inscrito deixam pedaços do jardim de fora. Aumentar o número de lados permite apertar as duas estimativas.

:::tente
Um segundo jardim tem o dobro da área do primeiro. Seu raio é 12 m? Determine a medida exata.
:::resposta
Com 12 m de raio a área quadruplicaria. Precisamos de $\pi r^2=72\pi$. Divida por $\pi$ e extraia a raiz positiva. O novo raio é $\sqrt{72}=6\sqrt2$ m.
:::
