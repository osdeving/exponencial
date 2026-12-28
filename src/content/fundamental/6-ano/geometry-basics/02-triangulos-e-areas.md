---
id: geometry-triangles
topicId: geometry-basics
title: Triângulos e Áreas
difficulty: Médio
estimatedMinutes: 42
order: 2
summary: Apresenta a fórmula da área do triângulo e a ideia de base e altura.
status: ready
goals:
  - Calcular área de triângulos
  - Interpretar base e altura
prerequisites:
tags:
canonicalIds:
  - GEO.04.01
  - GEO.04.02
  - GEO.04.03
  - GEO.04.04
  - GEO.08.08
  - GEO.08.07
  - GEO.08.09
  - GEO.08.10
---
## Que altura acompanha cada base?

Trace um segmento de 8 cm e, acima dele, uma paralela a 3 cm de distância. Escolha um ponto qualquer da paralela e ligue-o às duas extremidades do segmento. Deslocar o ponto para a direita muda os lados inclinados. A altura continua sendo 3 cm.

A **altura relativa à base** é a distância perpendicular do vértice oposto à reta da base. Mesmo que a perpendicular caia no prolongamento do lado, a altura continua bem definida.

### Duas cópias do mesmo triângulo

Escolha uma das laterais e gire uma segunda cópia meia-volta em torno do ponto médio dela. As duas peças se encaixam num paralelogramo de base $b$ e altura $h$. O paralelogramo ocupa a área de um retângulo de mesmas dimensões. Em cada linha paralela à base, o trecho ocupado tem a mesma largura $b$ nas duas figuras.

Cada cópia ocupa metade do total. Logo $A=bh/2$. No primeiro desenho, $A=8\cdot3/2=12$ cm², qualquer que seja a posição do vértice sobre a paralela.

Se escolher outra base, meça a altura correspondente. Por exemplo, um triângulo retângulo com catetos 3 e 4 tem área $3\cdot4/2=6$. Tomando a hipotenusa de medida 5 como base, a altura precisa satisfazer $5h/2=6$. Logo $h=12/5$.

### Quando três segmentos fecham a figura

Três comprimentos positivos formam um triângulo de área positiva se a soma dos dois menores superar o maior. Fixe o maior lado. Os outros dois precisam alcançar um mesmo ponto fora da reta da base. As circunferências com centros nos extremos e raios iguais aos dois lados menores se cruzam fora dessa reta exatamente nessa condição. Com medidas $2,3,5$, só se tocam na própria base.

Quanto aos lados, o triângulo é **equilátero** se os três são iguais, **isósceles** se ao menos dois são iguais e **escaleno** se todos diferem. Nesta convenção o equilátero é um caso de isósceles.

Quanto aos ângulos, ele é **acutângulo** se todos são agudos, **retângulo** se há um reto e **obtusângulo** se há um obtuso. Trace por um vértice uma paralela ao lado oposto. Os ângulos da base reaparecem junto ao do vértice por alternância interna. Os três formam meia-volta, $180^\circ$. Por isso, em um triângulo não cabem dois ângulos retos ou obtusos.

## A mesma área depois de um recorte

A diagonal de um paralelogramo forma dois triângulos. Escolha como base de cada triângulo um dos lados paralelos de comprimento $b$. Ambos têm altura $h$, a distância perpendicular entre as retas das bases. A soma é $bh/2+bh/2=bh$. Uma base de $8$ cm e uma altura de $3$ cm dão $24\,\text{cm}^2$, ainda que o lado inclinado meça $5$ cm.

No trapézio, os lados paralelos podem ter comprimentos diferentes, $B$ e $b$. Uma diagonal volta a produzir dois triângulos de mesma altura $h$, mas um usa a base maior e o outro a menor. Logo

$$
A=\frac{Bh}2+\frac{bh}2=\frac{(B+b)h}2.
$$

Com bases $10$ e $6$ e altura $4$, a soma das áreas é $20+12=32$ unidades quadradas.

As diagonais de um losango se cruzam em ângulo reto. De fato, os dois vértices de uma diagonal ficam à mesma distância das extremidades da outra, porque os quatro lados são iguais. A reta que os liga é a mediatriz da outra diagonal, isto é, a perpendicular pelo ponto médio.

Tome a diagonal de comprimento $D$ como base dos dois triângulos. Suas alturas, somadas, formam a outra diagonal $d$. A área é $Dd/2$. Com diagonais $12$ e $5$, por exemplo, obtemos $30$. Um paralelogramo qualquer pode ter diagonais oblíquas. Nesse caso, a soma das alturas já não é a outra diagonal.

### Onde fica a altura se o pé estiver fora?

Marque $A=(0,0)$, $B=(4,0)$ e $C=(6,3)$. A perpendicular de $C$ à reta da base encontra $(6,0)$, que chamaremos de $H$. Embora $H$ fique à direita de $B$, a altura em relação a $AB$ continua sendo 3.

Podemos justificar a fórmula pelo recorte. O triângulo $AHC$ tem área $6\cdot3/2=9$. O triângulo $BHC$ tem área $2\cdot3/2=3$. O que sobra ao retirar o segundo do primeiro é o triângulo $ABC$, de área 6. Foi o que obteríamos com $4\cdot3/2$.

:::tente
Desloque $C$ para $(-2,3)$ sem mover a base. Qual é a nova área?
:::resposta
A perpendicular passa agora pela esquerda de $A$. A distância à reta da base ainda é 3 e a base ainda mede 4. A área permanece em 6 unidades quadradas.
:::

## Do triângulo ao polígono regular

Um piso tem a forma de um hexágono regular de lado $4$ m. O instalador quer a medida da borda para o rodapé e a medida da região interna para o revestimento. A primeira conta é $6\cdot4=24$ m. Para aproveitar esse mesmo dado na segunda, ligue o centro aos seis vértices.

Os seis triângulos se sobrepõem por rotações de um sexto de volta. Cada um tem dois raios iguais e um ângulo central de $360^\circ/6=60^\circ$. Os dois ângulos restantes medem $60^\circ$ cada um, portanto os triângulos são equiláteros. Do centro ao meio de um lado, trace uma perpendicular. Ela divide o triângulo em duas metades, cada uma com hipotenusa $4$ e um cateto $2$. Pelo teorema de Pitágoras, o outro cateto mede $\sqrt{16-4}=2\sqrt3$ m.

Essa última distância chama-se **apótema**. Como ela é a altura comum aos seis triângulos, a soma das áreas vale $6\cdot4\cdot2\sqrt3/2=24\sqrt3$ m². O mesmo raciocínio serve para qualquer polígono regular convexo. Somamos todas as bases para obter o perímetro $P$ e multiplicamos pela metade da altura comum $a$. Logo $A=Pa/2$.

:::tente
Uma praça tem a forma de um octógono regular de lado $5$ m. Do centro ao meio de um lado mediram aproximadamente $6{,}04$ m. Estime a área e explique o que mudaria se a medida fosse do centro a um vértice.
:::resposta
O perímetro é $8\cdot5=40$ m. A altura de cada triângulo mede aproximadamente $6{,}04$ m, de modo que a área é cerca de $40\cdot6{,}04/2=120{,}8$ m². Se a medida até um vértice fosse $R$, essa seria a hipotenusa. A altura seria $\sqrt{R^2-2{,}5^2}$, pois a metade do lado mede $2{,}5$ m.
:::

## Uma fatia circular com a mesma borda curva

Imagine agora um canteiro circular de raio $6$ m. Dois raios delimitam uma fatia de $120^\circ$, chamada **setor circular**. Três cópias dessa fatia, giradas em torno do centro, reconstituem o disco. A área do setor é um terço da área do círculo. Seu arco também ocupa um terço da circunferência.

Para ver a ligação com a conta dos triângulos, imagine um polígono regular inscrito no círculo. Ao dobrar repetidamente o número de lados, seu perímetro se aproxima do comprimento da circunferência, $2\pi r$, e seu apótema se aproxima de $r$. De fato, a metade de um lado se torna cada vez menor e o quadrado do apótema é $r^2$ menos o quadrado dessa metade. A área $Pa/2$ aproxima então $\pi r^2$. Os polígonos regulares traçados com os lados tangentes ao círculo dão a mesma aproximação pelo lado de fora.

O setor ocupa assim $36\pi/3=12\pi$ m² e seu arco mede $12\pi/3=4\pi$ m. Para cercar o canteiro em forma de fatia, faltam ainda os dois trechos retos de $6$ m. A cerca inteira mede $4\pi+12$ m.

Com uma abertura de $\alpha$ graus, os dois fatores de proporção são $\alpha/360$. Para uma abertura inteira basta repartir a volta em $360$ partes iguais. Para frações de grau, subdividimos essas partes. Aberturas entre duas dessas marcações ficam entre as medidas correspondentes e podemos refinar a divisão quanto quisermos. Se $L$ representa o comprimento do arco, obtemos $L=(\alpha/360)2\pi r$ e $A=(\alpha/360)\pi r^2$. Eliminando a fração da volta, resulta $A=Lr/2$.

:::tente
Mantendo os mesmos $4\pi$ m de arco, faça um setor de raio $8$ m. Qual a nova abertura e a nova área?
:::resposta
A volta inteira mede $16\pi$ m. O arco ocupa $4\pi/(16\pi)=1/4$ da volta, portanto a abertura é $90^\circ$. A área vale $4\pi\cdot8/2=16\pi$ m². Manter o arco e aumentar o raio fez a área crescer.
:::
