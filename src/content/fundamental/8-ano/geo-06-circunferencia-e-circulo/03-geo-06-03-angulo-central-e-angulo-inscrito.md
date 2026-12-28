---
id: geo-06-circunferencia-e-circulo-geo-06-03
topicId: geo-06-circunferencia-e-circulo
title: Ângulo central e ângulo inscrito
difficulty: Médio
estimatedMinutes: 29
order: 3
summary: Identificar o arco que determina um ângulo inscrito.
status: ready
goals:
  - Identificar o arco que determina um ângulo inscrito
prerequisites:
tags:
  - geo-06-03
canonicalIds:
  - GEO.06.03
---
## Ângulo central e ângulo inscrito

Num ângulo inscrito $APB$, os três pontos pertencem à circunferência. Sua medida é a metade da medida angular do arco $AB$ que não contém $P$. O ângulo central correspondente tem vértice no centro $O$ e percorre esse mesmo arco.

Trace o diâmetro $PD$. Se $A$ é diferente de $D$, no triângulo isósceles $POA$, os ângulos em $P$ e $A$ são iguais. O ângulo externo $AOD$ é a soma desses dois ângulos, portanto o dobro de $APD$. Se $B=D$, isso já resolve o problema. Se $A=D$, troque os nomes dos extremos. Nos demais casos, aplique também o argumento a $B$. Quando $PD$ fica entre os lados do ângulo, somam-se as duas aberturas e os dois arcos. Quando está fora, retira-se a abertura menor da maior e faz-se o mesmo com os arcos. Em ambas as contas a medida do arco é o dobro da abertura.

### Dois pontos de observação

Se o arco menor $AB$ mede $110^\circ$ e $P$ está no arco maior, o ângulo vale $55^\circ$. Ao passar $P$ para o arco menor, o arco visto passa a medir $360^\circ-110^\circ=250^\circ$. A nova medida é $125^\circ$.

Quando a corda é um diâmetro, qualquer um dos arcos mede $180^\circ$. Em ambos os casos o ângulo inscrito é reto.

### Uma propriedade dos quadriláteros inscritos

Escolha quatro pontos $A,B,C,D$ nessa ordem em uma circunferência. Ligue-os formando o quadrilátero. Observe agora os ângulos internos nos vértices opostos $A$ e $C$. Ambos têm lados que passam por $B$ e $D$, mas enxergam arcos diferentes.

O ângulo em $A$ corresponde ao arco que passa por $C$. O ângulo em $C$ corresponde ao arco que passa por $A$. Juntos, os arcos perfazem a volta inteira. Como cada ângulo vale a metade do seu arco, a soma dos ângulos opostos é $360^\circ/2=180^\circ$. A mesma justificativa vale para o outro par.

Um quadrilátero convexo com ângulos de $74^\circ$, $101^\circ$, $106^\circ$ e $79^\circ$, nessa ordem, passa nesse teste. Já um paralelogramo com um ângulo de $74^\circ$ tem outro de $74^\circ$ no canto oposto. Como $74+74=148$, seus quatro vértices não pertencem à mesma circunferência.

:::tente
Os quatro vértices de um retângulo ficam em uma circunferência. Onde está o centro? Justifique sem precisar da recíproca do teste acima.
:::resposta
No ponto de encontro das diagonais. Elas têm o mesmo comprimento e se cortam ao meio. As quatro metades são iguais, de modo que o encontro equidista de todos os vértices.
:::

## Quando quatro pontos pertencem a uma circunferência

Um quadrilátero convexo tem ângulos de $74^\circ$, $101^\circ$, $106^\circ$ e $79^\circ$ em ordem. Já verificamos que as medidas opostas são suplementares. Falta justificar a volta do argumento. A condição basta para desenhar uma circunferência passando pelos quatro vértices?

### O que uma corda e um ângulo determinam

Fixe dois pontos $A,C$. Um terceiro ponto $P$ fora da reta $AC$ determina com eles uma única circunferência. As mediatrizes de $AC$ e $AP$ se encontram em seu centro, pois não são paralelas e seus pontos comuns equidistam dos três vértices. Chame o centro de $O$ e o ponto médio de $AC$ de $M$.

Se $\angle APC=60^\circ$, o arco $AC$ que evita $P$ mede $120^\circ$. É o arco menor. O centro $O$ fica do mesmo lado da reta $AC$ que $P$, pois ambos estão do lado do arco maior. No triângulo isósceles $AOC$, a reta $OM$ divide o ângulo de $120^\circ$ ao meio. Assim o triângulo retângulo $AOM$ tem o cateto conhecido $AM$ e o ângulo $\angle AOM=60^\circ$. Esses dados determinam uma única distância $OM$.

Se um ponto $Q$ do outro lado de $AC$ vê o mesmo segmento sob $120^\circ$, o arco que evita $Q$ mede $240^\circ$. O arco menor continua medindo $120^\circ$, mas agora o centro fica do lado oposto a $Q$, portanto do lado de $P$. A distância até $M$ é a mesma. Os dois centros coincidem.

### Da conta particular à recíproca

Sejam $\beta$ e $180^\circ-\beta$ dois ângulos suplementares, com o menor denotado por $\beta$. Quando $\beta<90^\circ$, os arcos que evitam os respectivos vértices medem $2\beta$ e $360^\circ-2\beta$. O arco menor nas duas construções mede $2\beta$. As duas distâncias $OM$ são iguais pela congruência dos triângulos retângulos de cateto $AM$ e ângulo $\beta$ no centro. Os centros ficam no mesmo lado, o do vértice com ângulo agudo. Quando $\beta=90^\circ$, o arco mede meia-volta nas duas construções e o centro é o próprio $M$.

Em um quadrilátero convexo $ABCD$, os vértices opostos $B,D$ ficam em lados diferentes da diagonal $AC$. Se seus ângulos somam $180^\circ$, o argumento mostra que as circunferências de $ABC$ e $ADC$ têm o mesmo centro e o mesmo raio. São a mesma circunferência. Isso resolve também o exemplo inicial, já que $101^\circ+79^\circ=180^\circ$.

:::tente
Quais paralelogramos convexos admitem uma circunferência por seus quatro vértices? Mostre que sua resposta dá uma condição necessária e suficiente.
:::resposta
Num paralelogramo os ângulos opostos são iguais. Se a figura for inscrita, deverão também somar $180^\circ$. Cada um valerá $90^\circ$, logo a figura é um retângulo. Reciprocamente, em qualquer retângulo os ângulos opostos somam $180^\circ$. Pela recíproca demonstrada acima, todos os retângulos, inclusive os quadrados, admitem essa circunferência.
:::
