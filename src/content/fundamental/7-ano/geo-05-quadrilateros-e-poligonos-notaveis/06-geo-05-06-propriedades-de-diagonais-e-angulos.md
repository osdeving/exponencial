---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-06
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Propriedades de diagonais e ângulos
difficulty: Médio
estimatedMinutes: 15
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
