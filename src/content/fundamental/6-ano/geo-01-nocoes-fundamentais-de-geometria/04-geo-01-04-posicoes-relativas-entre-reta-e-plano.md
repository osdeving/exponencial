---
id: geo-01-nocoes-fundamentais-de-geometria-geo-01-04
topicId: geo-01-nocoes-fundamentais-de-geometria
title: Posições relativas entre reta e plano
difficulty: Médio
estimatedMinutes: 17
order: 4
summary: Decidir quando uma reta está contida num plano, o atravessa ou é paralela a ele.
status: ready
goals:
  - Decidir quando uma reta está contida num plano, o atravessa ou é paralela a ele
prerequisites:
tags:
  - geo-01-04
  - intermediario
canonicalIds:
  - GEO.01.04
---
## Posições relativas entre reta e plano

Imagine uma agulha e uma folha estendidas sem limite. Se dois pontos distintos da reta pertencem ao plano, a reta toda lhe pertence. Essa é uma propriedade básica do plano euclidiano.

Resta a possibilidade de um ponto em comum, quando a reta é **secante**, ou de nenhum, quando é paralela ao plano em sentido estrito.

### Altura em relação ao piso

Considere o piso $z=0$. Uma reta passa por $(0,0,2)$ e $(2,0,0)$. O segundo ponto está no piso, o primeiro não. Já sabemos que há um encontro. Outro encontro obrigaria a reta inteira a ficar no piso, o que é impossível.

A perpendicular é só um caso de secante. Uma rampa atravessa o nível do piso obliquamente.

### Prolongar uma barra inclinada

Marque $A=(0,0,5)$ e $B=(2,0,3)$. A terceira coordenada indica a altura sobre o piso. O trecho entre as marcas fica inteiramente no ar. Para classificar a reta que contém o trecho, precisamos descobrir o que ocorreria se prolongássemos a barra.

De $A$ até $B$ o avanço horizontal é 2 e a queda também é 2. Na mesma direção, a cada unidade de avanço perdemos uma unidade de altura. A partir de $A$, basta avançar 5 para chegar a $(5,0,0)$. Esse ponto pertence ao piso. O trecho não o alcança, mas a reta é secante.

Agora troque $B$ por $(2,0,5)$. O avanço continua sendo 2, mas a queda passa a zero. Qualquer prolongamento mantém a altura 5. A reta inteira fica no plano horizontal dessa altura, paralelo ao piso.

### Como reconhecer uma paralela ao plano

Uma reta $r$ tem um ponto fora do plano $\alpha$ e é paralela a uma reta $s$ desse plano. Para mostrar que $r$ é paralela ao plano inteiro, tome o plano $\beta$ que contém as duas paralelas. Os planos $\alpha$ e $\beta$ são distintos e têm em comum exatamente a reta $s$. Qualquer encontro de $r$ com $\alpha$ teria de pertencer também a $s$, o que contradiz o paralelismo.

A condição de que $r$ tenha um ponto fora do plano evita um engano. As linhas de uma folha pautada são paralelas entre si e estão todas contidas no plano da folha.

:::tente
Uma reta encontra o plano de uma mesa num ponto $H$ e ali faz ângulo reto com a borda. Podemos concluir que é perpendicular ao plano?
:::resposta
Não. Desenhe sobre a própria mesa uma reta perpendicular à borda, depois incline essa reta em torno da borda como se abrisse uma tampa. Durante o movimento ela permanece perpendicular à borda. Apenas na posição vertical fica perpendicular ao tampo horizontal.
:::
