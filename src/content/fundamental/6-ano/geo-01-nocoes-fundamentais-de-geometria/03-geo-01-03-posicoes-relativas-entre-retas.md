---
id: geo-01-nocoes-fundamentais-de-geometria-geo-01-03
topicId: geo-01-nocoes-fundamentais-de-geometria
title: Posições relativas entre retas
difficulty: Médio
estimatedMinutes: 23
order: 3
summary: Classificar retas pela direção e pelos pontos em comum.
status: ready
goals:
  - Classificar retas pela direção e pelos pontos em comum
prerequisites:
tags:
  - geo-01-03
canonicalIds:
  - GEO.01.03
---
## Posições relativas entre retas

No plano, duas retas distintas se cruzam em um ponto ou são paralelas. Se tivessem dois pontos em comum seriam a mesma reta, pois dois pontos distintos determinam uma só reta.

Retas que se encontram são **concorrentes**. Se um dos ângulos do encontro mede $90^\circ$, todos medem o mesmo e as retas são perpendiculares.

### Duas ruas no mapa

A rua $y=1$ contém todos os pontos de ordenada $1$. A rua $x=4$ exige abscissa $4$. As duas condições valem juntas apenas em $(4,1)$. Já $y=3$ nunca encontra $y=1$.

A hipótese de estarem no mesmo plano importa. Uma ponte e a rua que passa por baixo podem ter direções diferentes sem que suas linhas se encontrem no espaço.

### O que o desenho permite concluir

Dois traços de 5 centímetros que não se tocam podem estar sobre retas concorrentes. Marque na malha os pontos $(0,0)$ e $(1,1)$ para o primeiro traço. Para o outro, use $(0,4)$ e $(1,3)$. Prolongue ambos uma casa para a direita, conservando suas direções. O primeiro sobe mais uma casa e o segundo desce uma. Ambos atingem $(2,2)$.

Para confirmar sem prolongar o desenho, observe que na primeira reta a altura coincide com a abscissa. Na segunda, a soma das coordenadas vale 4. Uma posição que pertença às duas deve satisfazer $x+x=4$. Logo $x=2$ e a altura é 2. O cálculo dá o mesmo encontro.

### O ângulo vizinho

Quando duas retas se cruzam, dois ângulos consecutivos compõem uma meia-volta. Se o primeiro mede $70^\circ$, o seguinte mede $180^\circ-70^\circ=110^\circ$. Aplicar a mesma subtração ao terceiro devolve $70^\circ$. Isso explica a igualdade dos ângulos opostos pelo vértice.

:::tente
Dois ângulos consecutivos no encontro de duas retas têm a mesma medida. As retas são perpendiculares?
:::resposta
Sim. Dividimos os $180^\circ$ da meia-volta em duas partes iguais. Cada uma mede $90^\circ$. A igualdade entre ângulos **opostos** não bastaria para essa conclusão.
:::

## Retas que se encontram duas a duas

As três arestas que partem de um canto de uma caixa encontram-se num só ponto e não cabem num único plano. Já os prolongamentos dos lados de um triângulo se encontram dois a dois, mas nenhum ponto pertence às três retas. São as duas possibilidades para uma família de retas distintas no espaço em que **cada par se encontra**. Elas podem até ocorrer juntas, como num feixe de retas desenhadas com a mesma origem numa folha.

Para demonstrar a afirmação, escolha duas retas $r,s$ da família. Elas se encontram em $O$ e determinam um plano $\alpha$. Se todas as outras passam por $O$, já obtivemos uma das possibilidades. Caso contrário, escolha uma reta $t$ que não passe por $O$. Seus encontros com $r$ e $s$ são distintos, pois o único ponto comum a $r$ e $s$ é $O$. Como esses dois encontros pertencem a $\alpha$, a reta $t$ inteira pertence a $\alpha$.

Agora vem a parte que permite tratar quantas retas houver. Toda reta da família que evita $O$ está em $\alpha$ pelo mesmo argumento. Se uma quarta reta passa por $O$, também tem de encontrar $t$. O encontro é outro ponto de $\alpha$, pois $O$ não pertence a $t$. A quarta reta, tendo dois pontos no plano, está contida nele. Não ficou nenhum caso de fora.

:::tente
Quatro retas distintas encontram-se duas a duas. Em três delas já foram marcados três pontos de encontro diferentes. A quarta pode sair do plano das três? E se víssemos apenas um ponto de encontro entre as três primeiras?
:::resposta
Com três encontros, as primeiras formam um triângulo. A quarta deve estar no mesmo plano, pois precisa encontrar os três lados prolongados e um único ponto não pertence a todos. Se as três primeiras passam pelo mesmo ponto e estão num plano, uma quarta reta que atravesse o plano apenas nesse ponto encontra todas. Os dados do segundo caso permitem essa saída.
:::
