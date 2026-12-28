---
id: pythagoras-theorem
topicId: geometry-similarity
title: Teorema de Pitágoras
difficulty: Médio
estimatedMinutes: 52
order: 2
summary: Demonstrar a relação entre os quadrados dos catetos e o da hipotenusa.
status: ready
goals:
  - Demonstrar a relação entre os quadrados dos catetos e o da hipotenusa
prerequisites:
tags:
canonicalIds:
  - GEO.04.14
  - GEO.04.17
---
## Teorema de Pitágoras

Recorte quatro cópias de um triângulo retângulo de catetos $a,b$ e hipotenusa $c$. Disponha uma em cada canto de um quadrado de lado $a+b$, com o cateto $a$ seguido de $b$ ao percorrer cada lado externo.

Sobra no centro uma figura de quatro lados iguais a $c$. Em cada vértice, os dois ângulos agudos dos recortes somam $90^\circ$, logo sobra um ângulo reto. A figura central é um quadrado.

Subtraia as quatro áreas triangulares da área externa. Resulta $c^2=(a+b)^2-4ab/2=a^2+b^2$. O cancelamento do termo $2ab$ é a razão de somarmos os quadrados.

### Qual lado está faltando?

Uma escada de $10$ m vai do chão à parede, com o pé a $6$ m dela. A parede faz ângulo reto com o chão. A escada é a hipotenusa. Portanto $h^2=10^2-6^2=64$ e $h=8$ m.

Se os lados conhecidos são os dois catetos, somamos seus quadrados. Se um deles é a hipotenusa, subtraímos para isolar o cateto ausente.

## Quando só se conhecem os três lados

Um triângulo de lados $5,5,6$ admite uma altura sobre a base de comprimento $6$ que divide essa base ao meio. Por Pitágoras, a altura mede $\sqrt{5^2-3^2}=4$. A área é $6\cdot4/2=12$.

A **fórmula de Heron** permite fazer a conta para um triângulo qualquer de lados $a,b,c$ e semiperímetro $s=(a+b+c)/2$.

$$
A=\sqrt{s(s-a)(s-b)(s-c)}.
$$

Para obter a fórmula, coloque a base de comprimento $a$ no eixo horizontal, entre as posições $0$ e $a$. O terceiro vértice tem coordenadas $(x,h)$ com $h>0$. Suas distâncias aos extremos esquerdo e direito medem $c$ e $b$. Por Pitágoras,

$$
c^2=x^2+h^2,\qquad b^2=(a-x)^2+h^2.
$$

Subtraindo, obtemos $2ax=a^2+c^2-b^2$. Como $A=ah/2$, substitua $h^2=c^2-x^2$ e use a diferença de quadrados duas vezes.

$$
\begin{aligned}
16A^2&=4a^2c^2-(a^2+c^2-b^2)^2\\
&=[(a+c)^2-b^2][b^2-(a-c)^2]\\
&=(a+c+b)(a+c-b)\\
&\quad\cdot(b+a-c)(b-a+c).
\end{aligned}
$$

Cada fator é o dobro de um dentre $s,s-a,s-b,s-c$. Divida por $16$ e extraia a raiz positiva. Para $5,5,6$, temos $s=8$ e a área vale $\sqrt{8\cdot3\cdot3\cdot2}=12$.

Antes de usar a fórmula, confira se o lado maior mede menos que a soma dos outros dois. Na igualdade, os três pontos ficam alinhados e a área é zero.

### Como verificar um ângulo sem transferidor

Ao montar uma moldura, um marceneiro mede $60$ cm a partir do canto numa das ripas e $80$ cm na outra. A distância entre as marcas é de $100$ cm. A soma $60^2+80^2=10\,000=100^2$ permite concluir que as ripas formam ângulo reto?

Na demonstração por recortes, partimos de um ângulo que já sabíamos ser reto. Aqui precisamos da **recíproca** do teorema. Desenhe separadamente dois segmentos perpendiculares de comprimentos $60$ e $80$ com origem comum. Pelo teorema já provado, a distância entre as pontas livres vale $100$. O triângulo desenhado e o da moldura têm os três lados correspondentes iguais. São congruentes pelo caso lado, lado, lado. Ao lado de comprimento $100$ se opõe, nos dois desenhos, um ângulo reto.

O argumento independe das medidas particulares. Dados três comprimentos positivos $a,b,c$ com $a^2+b^2=c^2$, construa o ângulo reto entre os lados $a$ e $b$. A congruência faz o resto. Na oficina, o grau de confiança no resultado ainda depende da precisão da trena.

:::tente
Uma moldura tem lados consecutivos de $9$ e $12$ cm. As pontas livres distam $16$ cm. Qual medida seria necessária para formar um ângulo reto?
:::resposta
A diagonal deveria medir $\sqrt{9^2+12^2}=\sqrt{225}=15$ cm. Com as medidas exatas dadas, o canto não é reto.
:::

## A altura que transforma um triângulo em três semelhantes

Considere um triângulo $ABC$ retângulo em $A$. Para que as letras coincidam com as do recorte inicial, escreva $AB=a$, $AC=b$ e $BC=c$. Marque $H$, pé da perpendicular de $A$ à hipotenusa. O recorte ao longo de $AH$ cria dois triângulos menores. Cada um tem um ângulo reto e conserva um dos ângulos agudos originais. Os dois são, portanto, semelhantes ao inicial pelo critério de dois ângulos.

No triângulo $ABH$, a hipotenusa é $AB$. O cateto junto ao ângulo em $B$ é $BH$. No triângulo grande, a hipotenusa é $BC$ e o cateto junto a esse mesmo ângulo é $AB$. A comparação fornece $BH/a=a/c$, ou seja, $a^2=c\cdot BH$. Junto ao vértice $C$, a comparação correspondente dá $b^2=c\cdot HC$. Assim,

$a^2+b^2=c(BH+HC)=c\cdot c=c^2$.

A igualdade nasceu da soma de duas partes de um segmento. Nessa demonstração, a semelhança garante que os quadrados dos catetos medem áreas de dois retângulos de altura comum $c$, com bases $BH$ e $HC$.

:::tente
O pé da altura divide a hipotenusa em trechos de $5$ e $20$ cm. Sem calcular os catetos separadamente, descubra a razão entre o maior e o menor.
:::resposta
Os quadrados dos catetos são o produto de $25$ por cada trecho. A razão deles é $(25\cdot20)/(25\cdot5)=4$. Como os comprimentos são positivos, a razão procurada é $\sqrt4=2$.
:::

## A prova de Garfield pelo trapézio

Ponha três pontos $P,Q,R$ nessa ordem numa reta horizontal, com $PQ=a$ e $QR=b$. Erga por $P$ um segmento vertical $PU=b$ e por $R$ outro, $RV=a$, no mesmo lado da reta. Ligue as pontas $U,V$ entre si e a $Q$. O contorno é um trapézio retângulo com as bases na vertical.

![Dois triângulos de catetos a e b ocupam as pontas de um trapézio. As hipotenusas de comprimento c se encontram em Q formando um ângulo reto.](/content-assets/geometria/garfield.svg)

Os triângulos das pontas têm os mesmos catetos, em ordem trocada. Em $Q$, um deles apresenta o ângulo agudo que fica junto ao cateto $a$, o outro apresenta o que fica junto ao cateto $b$. Esses dois ângulos somam $90^\circ$. Dos $180^\circ$ que tínhamos em $Q$, restam $90^\circ$ para o ângulo entre as duas hipotenusas.

A peça central é um triângulo retângulo de catetos $c,c$, portanto sua área vale $c^2/2$. As outras duas peças juntas ocupam $ab$. Pela fórmula do trapézio, a distância entre as bases é $a+b$ e a soma das bases também é $a+b$. Obtemos

$(a+b)^2/2=ab+c^2/2$.

O dobro da área, calculado pelas duas maneiras, dá $a^2+2ab+b^2=2ab+c^2$. Retirar $2ab$ de cada membro deixa exatamente o teorema.

:::tente
Se $a=5$ e $b=12$, qual é a área central? Recupere o valor de $c$ pelo desenho.
:::resposta
O trapézio ocupa $17^2/2=289/2$. As pontas juntas ocupam $5\cdot12=60$. Restam $169/2$ no centro. Como a peça central mede $c^2/2$, temos $c^2=169$ e $c=13$.
:::

## Os dois retângulos de Euclides

Construa para fora do triângulo $ABC$ os quadrados de lados $AB$ e $BC$. Chame de $U$ o vértice do primeiro ligado diretamente a $B$ pelo lado perpendicular a $AB$. Chame de $W$ o vértice correspondente do segundo, ligado a $B$ pelo lado perpendicular a $BC$. Prolongue a altura $AH$ até atravessar o quadrado da hipotenusa.

![O quadrado sobre AB tem a mesma área que a faixa sobre BH no quadrado da hipotenusa. Os segmentos auxiliares unem C a U e A a W.](/content-assets/geometria/euclides.svg)

O triângulo $CBU$ ocupa metade da área do quadrado de lado $AB$. De fato, a base $BU$ é um de seus lados, e $C$ está na reta que contém o lado oposto, pois $AC$ e $BU$ são perpendiculares a $AB$. Já o triângulo $ABW$ ocupa metade do retângulo de lados $BW$ e $BH$. Escolhendo $BW$ como base, a distância perpendicular de $A$ à reta $BW$ mede $BH$.

Essas duas metades são congruentes. Temos $CB=BW$, $BU=BA$ e os ângulos $CBU$ e $WBA$ medem ambos $90^\circ+\angle ABC$. Pelo caso lado, ângulo, lado, os triângulos têm a mesma área. Dobrando-a, concluímos que o quadrado sobre $AB$ equivale em área à faixa de largura $BH$. Repetindo o argumento no canto $C$, o quadrado sobre $AC$ equivale à faixa de largura $HC$. As duas faixas preenchem o quadrado inteiro de lado $BC$.

:::tente
Se o quadrado da hipotenusa tem área $100$ e uma das faixas tem largura $3{,}6$, quanto medem os catetos?
:::resposta
O lado do quadrado mede $10$. A faixa ocupa $10\cdot3{,}6=36$, logo o cateto correspondente mede $\sqrt{36}=6$. A outra faixa ocupa $100-36=64$ e seu cateto mede $8$.
:::

## O recorte de Perigal

Para conferir a soma das áreas usando só as peças dos dois quadrados menores, tome catetos $0<a<b$. Deixe inteiro o quadrado de lado $a$. No de lado $b$, faça dois cortes pelo centro, um paralelo a uma hipotenusa que avança $b$ e sobe $a$, outro perpendicular a ela.

![O quadrado maior dos catetos foi dividido em quatro peças. Deslocadas sem deformação, elas envolvem o quadrado do cateto menor e formam o quadrado sobre a hipotenusa.](/content-assets/geometria/perigal.svg)

Os cortes se dividem ao meio e formam quatro peças congruentes por quartos de volta. Cada metade de corte avança $b/2$ numa direção da malha e $a/2$ na outra. Assim mede $c/2$ por semelhança com o triângulo original. Não foi preciso usar Pitágoras para medir esse trecho.

Tome os ângulos retos do centro recortado como os quatro cantos de um novo quadrado de lado $c$. Em cada lado novo, duas metades de corte se encontram exatamente no meio. Resta verificar a medida da abertura central. Na borda do quadrado antigo, cada corte atingiu um lado a uma distância $a/2$ do seu ponto médio. Os dois trechos dessa borda medem, portanto, $(b-a)/2$ e $(b+a)/2$.

No meio de cada lado novo, uma peça apresenta o trecho curto e a vizinha, o comprido. Eles seguem na mesma direção para dentro da figura, como se vê acompanhando as linhas da malha no desenho. O trecho curto encaixa no começo do comprido, deixando exposta uma diferença de $(b+a)/2-(b-a)/2=a$. Repetimos esse encaixe por quatro quartos de volta. As quatro sobras delimitam um quadrado de lado $a$, justamente a peça que guardamos. O quadrado montado tem área $b^2+a^2$. No caso $a=b$, os cortes coincidem com as diagonais do quadrado original e os trechos curtos desaparecem.

:::tente
Repita o recorte para $b=8$ e $a=6$. Onde os cortes encontram cada lado? Como verificar a área da figura montada?
:::resposta
O meio do lado fica a $4$ de cada canto. Cada corte chega a $3$ desse meio, deixando trechos de $1$ e $7$. A diferença dá lado $6$ para a abertura central. As peças do quadrado maior ocupam $64$ e a peça central, $36$. A área total é $100$, logo o lado montado mede $10$.
:::
