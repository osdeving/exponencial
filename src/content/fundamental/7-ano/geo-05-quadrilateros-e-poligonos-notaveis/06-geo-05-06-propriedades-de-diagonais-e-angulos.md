---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-06
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Propriedades de diagonais e ângulos
difficulty: Médio
estimatedMinutes: 29
order: 6
summary: Reconhecer um paralelogramo pelo ponto médio de suas diagonais.
status: ready
goals:
  - Reconhecer um paralelogramo pelo ponto médio de suas diagonais
prerequisites:
tags:
  - geo-05-06
canonicalIds:
  - GEO.05.06
---
## Propriedades de diagonais e ângulos

Se as diagonais de um quadrilátero convexo se cortam em $O$ e $AO=OC$, $BO=OD$, uma meia-volta em torno de $O$ troca $A$ com $C$ e $B$ com $D$. O lado $AB$ vai ao lado paralelo $CD$, e o mesmo ocorre com o outro par. Temos um paralelogramo.

Reciprocamente, num paralelogramo, os triângulos $AOB$ e $COD$ têm lados $AB$ e $CD$ iguais e ângulos junto a eles iguais pelas paralelas. A congruência dá as duas igualdades de segmentos.

### Um teste pelas coordenadas

Para $A=(0,0)$ e $C=(6,4)$, o meio é $(3,2)$. Se $B=(5,0)$, o outro vértice deve estar duas unidades à esquerda e duas acima do centro. Logo $D=(1,4)$.

Se só uma diagonal divide a outra ao meio, o teste falha. Uma pipa pode ter essa propriedade sem ser paralelogramo.

### O que se descobre com uma segunda medida

Considere duas varetas de comprimentos 12 e 16. Prenda-as uma à outra pelos respectivos pontos médios. Ligue em ordem as quatro pontas, mantendo as varetas cruzadas. O teste anterior já garante um paralelogramo. Como as diagonais têm medidas diferentes, não pode ser retângulo.

Agora faça as varetas formarem ângulos retos. Cada lado do quadrilátero passa a ser a hipotenusa de um triângulo com catetos 6 e 8. Os quatro lados medem 10 e a figura é um losango. Essa conclusão usa a combinação de dois fatos, o corte ao meio e a perpendicularidade.

Imagine, ao contrário, que a vareta menor seja presa em seu meio, mas que a maior fique dividida em pedaços de 5 e 11. Com o cruzamento ainda perpendicular, duas hipotenusas têm quadrado $6^2+5^2=61$ e as outras duas têm quadrado $6^2+11^2=157$. A figura não tem mais os quatro lados iguais.

:::tente
Se as duas varetas forem iguais, cortadas uma pela outra ao meio e perpendiculares, qual figura se obtém?
:::resposta
O corte ao meio dá um paralelogramo. A igualdade das diagonais o torna retângulo, e a perpendicularidade o torna losango. Com quatro lados iguais e quatro ângulos retos, é um quadrado.
:::

## Quando o contorno de um quadrilátero se cruza

Considere quatro pontos distintos, sem três alinhados. Mesmo que os pontos sejam os cantos de um retângulo, a ordem em que os ligamos pode produzir outra figura. Comece no canto inferior esquerdo $A$, passe ao superior direito $B$, depois ao superior esquerdo $C$, desça ao inferior direito $D$ e volte a $A$. Os lados $AB$ e $CD$ se cruzam no centro $P$. Esse contorno chama-se **quadrilátero cruzado**.

![Os mesmos quatro cantos unidos em volta da borda ou na ordem de uma gravata-borboleta. No contorno cruzado os segmentos AB e CD são lados.](/content-assets/geometria/quadrilatero-cruzado.svg)

### O que classificar primeiro

Se os quatro pontos são cantos de uma envoltória convexa, há três percursos fechados diferentes, desprezando a escolha do início e o sentido da volta. Para contá-los, fixe a partida. Há três escolhas para o segundo ponto e duas para o terceiro. Dos seis percursos, cada um aparece também de trás para a frente. Um acompanha a borda e os outros dois usam as duas diagonais da envoltória como lados. Portanto um é convexo e dois são cruzados.

Se um dos pontos está dentro do triângulo formado pelos outros três, o percurso substitui um lado do triângulo por dois segmentos que passam pelo ponto interno. Eles ficam dentro do triângulo e não atravessam os outros lados. O resultado é simples e côncavo. Isso esgota os casos sem alinhamentos. Uma reentrância e um cruzamento são fenômenos diferentes.

### Um engano no teste dos lados opostos

Volte ao retângulo de largura $6$ e altura $2$. Na ordem cruzada temos $AB=CD=\sqrt{40}$ e $BC=DA=6$. Os dois pares de lados opostos são iguais, mas $AB$ e $CD$ se encontram. É um **antiparalelogramo**, nome dado ao quadrilátero cruzado de lados opostos iguais dois a dois. A hipótese de convexidade que usamos no teste de paralelogramo impedia essa situação.

Os ângulos pequenos nas quatro pontas pertencem a dois triângulos, $APD$ e $BPC$. Se os dois ângulos opostos pelo vértice em $P$ medem $\theta$, as quatro pontas somam $360^\circ-2\theta$. O cruzamento retira da contagem justamente os dois ângulos em $P$. Também para medir a área é preciso dizer o que se pretende contar. Cada lóbulo tem base $6$ e altura $1$, portanto área $3$. Somados, ocupam $6$ unidades quadradas. Num percurso orientado, um lóbulo é contornado em sentido contrário ao outro e as áreas com sinal se anulam.

:::tente
Uma figura de quatro lados tem uma ponta que avança para dentro. Ao percorrer a borda não passamos duas vezes por ponto algum, exceto na volta à partida. Podemos usar a soma de $360^\circ$? E se houver um cruzamento com os dois ângulos de $50^\circ$ voltados para os lóbulos?
:::resposta
No primeiro caso temos um quadrilátero simples côncavo. Uma diagonal interna o divide em dois triângulos, portanto os ângulos internos somam $360^\circ$, incluindo o ângulo da reentrância. No segundo há dois triângulos com um ângulo de $50^\circ$ cada um no cruzamento. As quatro pontas somam $2(180^\circ-50^\circ)=260^\circ$.
:::
