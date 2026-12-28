---
id: geo-01-nocoes-fundamentais-de-geometria-geo-01-01
topicId: geo-01-nocoes-fundamentais-de-geometria
title: Ponto, reta, plano e espaço
difficulty: Médio
estimatedMinutes: 26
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

## O que admitimos sobre pontos, retas e planos

Uma folha de papel só mostra um pedaço de um plano. Se duas marcas ficam na folha, podemos unir as marcas, mas logo o traço esbarra na borda. Ao usar a folha como modelo, precisamos decidir quais propriedades valem para a figura matemática mesmo fora do desenho. Chamamos de **axiomas** as afirmações que adotamos como ponto de partida. As conclusões que deduzimos delas são teoremas.

A palavra *incidência* diz respeito a quais objetos passam por quais outros. Para a geometria euclidiana do espaço usada aqui, tomamos os seguintes fatos.

- Por dois pontos distintos passa uma única reta. Em cada reta há pontos distintos e há pontos do espaço fora dela.

- Três pontos não colineares determinam um único plano. Em cada plano há pontos não colineares e há pontos do espaço fora dele.

- A reta determinada por dois pontos de um plano permanece inteira no plano. Dentro dele valem as regras da geometria plana euclidiana.

- Se dois planos distintos têm um ponto comum, têm pelo menos mais um.

A última afirmação parece modesta. No entanto, ela exclui dois planos que apenas se tocassem na ponta de um alfinete. Se os pontos comuns forem $A$ e $B$, ambos os planos contêm a reta $AB$. Um terceiro ponto comum fora dessa reta determinaria com $A$ e $B$ um único plano, contradizendo a hipótese de planos distintos. Portanto o encontro consiste em **exatamente uma reta**.

### Quatro marcas e uma questão de existência

Escolha dois pontos distintos $A,B$. Existe $C$ fora da reta $AB$, e os três determinam o plano $\alpha$. Existe agora $D$ fora de $\alpha$. Nenhum plano contém as quatro marcas. Um plano que as contivesse teria de ser $\alpha$, pois conteria $A,B,C$. Esse raciocínio garante que podemos montar um tetraedro de volume positivo. A existência de $D$ foi necessária. Trabalhando somente sobre a mesa, as quatro marcas teriam de ficar no plano do tampo.

:::tente
Quantos planos diferentes passam por trios das quatro marcas construídas acima? Por que nenhum desses trios está alinhado?
:::resposta
Os trios são $ABC$, $ABD$, $ACD$ e $BCD$. Os três primeiros pontos foram escolhidos fora de uma mesma reta. A reta que une quaisquer dois deles está em $\alpha$, logo não passa por $D$. Cada trio determina um plano. Se dois desses planos coincidissem, conteriam juntos as quatro marcas, o que já excluímos. Portanto há quatro planos.
:::
