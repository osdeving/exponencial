---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-04
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Quadrado
difficulty: Médio
estimatedMinutes: 14
order: 4
summary: Obter o lado ou a área do quadrado conhecendo uma diagonal.
status: ready
goals:
  - Obter o lado ou a área do quadrado conhecendo uma diagonal
prerequisites:
tags:
  - geo-05-04
canonicalIds:
  - GEO.05.04
---
## Quadrado

O **quadrado** reúne quatro lados iguais e quatro ângulos retos. É ao mesmo tempo um retângulo e um losango. Se o lado mede $a$, a diagonal $d$ corta a figura em dois triângulos retângulos de catetos iguais.

Pitágoras dá $d^2=a^2+a^2=2a^2$. Daí $d=a\sqrt2$. Como $a^2$ é a área, podemos escrevê-la diretamente como $d^2/2$.

### Uma placa vista pela diagonal

Se $d=10$, a área é $100/2=50$. Só precisamos extrair a raiz quando pedem o lado. Nesse caso, $a=\sqrt{50}=5\sqrt2$.

Dobrar a diagonal multiplica a área por quatro. A razão aparece ao calcular $(2d)^2/2$.

### Um quadrado inclinado dentro de outro

Desenhe um quadrado de lado 8 cm. Marque o ponto médio de cada lado e ligue as quatro marcas em ordem. Cada canto recortado é um triângulo retângulo com catetos de 4 cm. Por Pitágoras, cada lado da figura interna mede $\sqrt{4^2+4^2}=4\sqrt2$ cm.

Até aqui sabemos que os quatro lados são iguais. Para concluir que temos um quadrado, examine um dos pontos médios. Os dois triângulos vizinhos têm ângulos de $45^\circ$ junto a ele, pois seus catetos são iguais e os dois ângulos agudos somam $90^\circ$. Sobre a linha reta, o ângulo que resta entre eles mede $180^\circ-45^\circ-45^\circ=90^\circ$.

A área externa é 64. Cada canto ocupa $4\cdot4/2=8$ centímetros quadrados. Tirando os quatro, sobram $64-32=32$. Há uma verificação mais curta. As diagonais do quadrado inclinado ligam pontos médios opostos e medem 8 cm. Sua área é, de fato, $8^2/2=32$.

A construção independe da medida inicial. Para um lado $a$, o novo quadrado tem diagonal $a$, portanto sua área é $a^2/2$. Cada repetição ocupa metade do quadrado imediatamente anterior.

:::tente
Repita a construção dentro do quadrado inclinado. Qual é o lado do terceiro quadrado, contando o de fora como primeiro?
:::resposta
A nova diagonal mede $4\sqrt2$, valor do lado anterior. Dividindo por $\sqrt2$, encontramos lado 4 cm. A área passou de 64 para 32 e depois para 16 centímetros quadrados.
:::
