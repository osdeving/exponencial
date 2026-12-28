---
id: geo-06-circunferencia-e-circulo-geo-06-03
topicId: geo-06-circunferencia-e-circulo
title: Ângulo central e ângulo inscrito
difficulty: Médio
estimatedMinutes: 17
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
