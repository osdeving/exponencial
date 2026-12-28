---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-01
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Paralelogramo
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Deduzir a igualdade de lados opostos a partir do paralelismo.
status: ready
goals:
  - Deduzir a igualdade de lados opostos a partir do paralelismo
prerequisites:
tags:
  - geo-05-01
canonicalIds:
  - GEO.05.01
---
## Paralelogramo

Num **paralelogramo** $ABCD$, os pares $AB,CD$ e $AD,BC$ são paralelos. Trace $AC$. Os ângulos que essa diagonal faz com $AB$ e $CD$ são iguais, pois são alternos internos. O mesmo vale para $AD$ e $BC$.

Os dois triângulos têm o lado $AC$ comum entre ângulos correspondentes iguais. São congruentes pelo caso ângulo, lado, ângulo. Daí $AB=CD$ e $BC=AD$.

### Uma lateral escondida

O perímetro é $34$ e $AB=11$. Como $CD=11$, sobram $34-22=12$ para as outras duas laterais. Sendo iguais, cada uma mede $6$.

A altura é a distância perpendicular entre as bases. Num paralelogramo inclinado, usar a lateral como altura superestima a área.

### A área de uma peça inclinada

Desenhe a base $AB$ de 11 cm e, a 4 cm acima dela, uma reta paralela. Sobre essa reta marque $D$, duas unidades à direita da vertical de $A$, e depois $C$, 11 cm à direita de $D$. O lado inclinado avança 2 cm enquanto sobe 4 cm.

Baixe de $D$ a perpendicular à base. Recorte o pequeno triângulo que fica à esquerda e desloque-o 11 cm para a direita. O lado inclinado do recorte coincide com $BC$, pois os dois lados inclinados têm o mesmo avanço e a mesma subida. A borda que sobra forma um retângulo de largura 11 e altura 4. Como o recorte só mudou de posição, a área do paralelogramo é $11\cdot4=44$ centímetros quadrados.

Ao deslizarmos a base de cima, mantendo a distância à de baixo, as inclinações mudam. A largura de cada corte paralelo à base permanece 11. Em particular, um retângulo com a mesma base e altura ocupa exatamente a mesma área.

### Quando duas medidas já bastam

Em um quadrilátero convexo, confirme que dois lados opostos $AB$ e $CD$ são paralelos e têm a mesma medida. A diagonal $AC$ divide a figura em dois triângulos. Os ângulos $BAC$ e $DCA$ são alternos internos e o lado $AC$ é comum. Pelo caso lado, ângulo, lado, os triângulos são congruentes. Assim, $AD=BC$ e os ângulos $DAC$ e $BCA$ são iguais. O último par de alternos internos garante $AD$ paralelo a $BC$.

Há outro teste útil para quem só dispõe de uma trena. Se ambos os pares de lados opostos forem iguais, a mesma diagonal forma triângulos congruentes pelo caso lado, lado, lado. Dessa vez os dois pares de ângulos alternos resultam da congruência e obtemos ambos os paralelismos.

:::tente
Uma placa em forma de paralelogramo tem área de 60 centímetros quadrados e lado de 12 cm. Qual é a altura relativa a esse lado? É possível descobrir o comprimento do lado vizinho?
:::resposta
A altura é $60/12=5$ cm. O lado vizinho pode medir 5 cm se for perpendicular à base ou mais de 5 se estiver inclinado. Faltam dados para determinar a inclinação.
:::

### Um critério só com os ângulos

Num quadrilátero convexo $ABCD$, admita que os ângulos opostos sejam iguais dois a dois. Chamando suas medidas consecutivas de $a,b,a,b$, a soma é $2a+2b=360^\circ$. Portanto $a+b=180^\circ$.

Os ângulos em $A$ e $B$ são internos do mesmo lado da transversal $AB$ às retas $AD$ e $BC$. Como somam dois ângulos retos, essas retas são paralelas. Para ver o motivo, prolongue $AB$ além de $B$. O ângulo adjacente ao de medida $b$ mede $180^\circ-b=a$ e passa a ser correspondente ao de $A$. O mesmo argumento com a transversal $BC$ dá $AB\parallel CD$. Temos os dois paralelismos que definem o paralelogramo.

A recíproca usa os mesmos pares de paralelas. Os ângulos em $A$ e $C$ são ambos suplementares ao de $B$, logo são iguais. Os ângulos em $B$ e $D$ são ambos suplementares ao de $A$. Assim, exigir ângulos opostos iguais dois a dois equivale a exigir os lados opostos paralelos.
