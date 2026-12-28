---
id: geo-01-nocoes-fundamentais-de-geometria-geo-01-01
topicId: geo-01-nocoes-fundamentais-de-geometria
title: Ponto, reta, plano e espaço
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Identificar os dados que determinam uma reta ou um plano.
status: ready
goals:
  - Identificar os dados que determinam uma reta ou um plano
prerequisites:
tags:
  - geo-01-01
canonicalIds:
  - GEO.01.01
---
## Ponto, reta, plano e espaço

O ponto registra uma posição, a reta se prolonga nos dois sentidos e o plano se estende em duas dimensões. Tomamos essas noções como primitivas. No espaço euclidiano, admitimos que dois pontos distintos determinam uma única reta e três pontos fora de uma mesma reta determinam um único plano.

Um livro aberto ajuda a perceber a segunda condição. Todas as páginas passam pela lombada. Marcando pontos apenas nela, nunca se escolhe uma página.

### O tripé

Os pés em $(0,0,0)$, $(2,0,0)$ e $(0,3,0)$ formam um triângulo. Os dois primeiros definem a reta horizontal do primeiro eixo, e o terceiro, fora dela, fixa o plano $z=0$.

Um quarto ponto pode escapar desse plano. É por isso que uma mesa de quatro pés rígidos pode balançar.

### Escolher o plano de uma prateleira

Na parede, marque dois furos distintos $A$ e $B$ à mesma altura. Imagine uma tábua presa a eles por uma dobradiça. Mesmo com os furos bem apertados, ainda podemos girar a tábua ao redor da reta $AB$. Fixe agora uma das pontas da borda dianteira num suporte $C$ fora da parede. A posição da tábua ficou determinada.

O exemplo permite substituir a condição dos três pontos por outra, equivalente. Dados uma reta $r$ e um ponto $C$ fora dela, escolha dois pontos distintos $A$ e $B$ de $r$. Como os três pontos não estão alinhados, existe um único plano que os contém. Esse plano contém toda a reta que passa por $A$ e $B$, portanto contém $r$. Qualquer outro plano que contivesse $r$ e $C$ teria os mesmos três pontos. Pela unicidade, coincidiria com o primeiro.

:::tente
Duas retas distintas que se cruzam determinam um único plano? Quais seriam os três pontos da construção?
:::resposta
Sim. Use o encontro $O$, um ponto $A$ da primeira reta diferente de $O$ e um ponto $B$ da segunda diferente de $O$. Se estivessem alinhados, as duas retas passariam pelos mesmos pontos e seriam coincidentes. O plano dos três contém ambas.
:::
