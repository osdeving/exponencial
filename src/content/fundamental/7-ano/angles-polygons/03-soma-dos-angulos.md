---
id: triangles-angles
topicId: angles-polygons
title: Soma dos Ângulos e Triângulos
difficulty: Médio
estimatedMinutes: 49
order: 3
summary: Relaciona soma dos ângulos internos, ângulos externos e classificação de triângulos.
status: ready
goals:
  - Aplicar soma dos ângulos internos
  - Classificar triângulos
  - Resolver problemas geométricos
prerequisites:
tags:
canonicalIds:
  - GEO.02.05
  - GEO.02.06
  - GEO.03.04
  - GEO.03.05
  - GEO.04.05
  - GEO.04.07
  - GEO.04.08
  - GEO.04.09
  - GEO.04.10
---
# Soma dos Ângulos e Triângulos

Recorte um triângulo de papel, destaque as três pontas e coloque os vértices num mesmo ponto, com os ângulos lado a lado. As bordas livres parecem formar uma reta. A construção com paralelas permite conferir se os três ângulos internos somam exatamente $180^\circ$, mesmo que o recorte tenha ficado imperfeito.

Desenhe o triângulo $ABC$ com $BC$ na horizontal e $A$ acima dessa base. Por $A$, passe uma reta paralela a $BC$. Abaixo da nova reta, os dois lados que saem de $A$ recortam um ângulo raso em três partes consecutivas.

A parte do meio é o ângulo interno em $A$. A parte junto a $AB$ tem a mesma medida que o ângulo em $B$, pois são alternos internos determinados pela transversal $AB$. Pela mesma razão, a parte junto a $AC$ mede o ângulo em $C$. As três juntas completam a meia-volta. Podemos mover os vértices como quisermos no plano, desde que não fiquem alinhados, e repetir a construção.

## Usando a soma dos ângulos

Se dois ângulos de um triângulo medem $50^\circ$ e $70^\circ$, o terceiro mede:

$$
180^\circ - 50^\circ - 70^\circ = 60^\circ
$$

Então o terceiro ângulo é $60^\circ$.

## Triângulo equilátero

Um triângulo equilátero tem os três lados iguais. Por consequência, os três ângulos também são iguais.

Como a soma é $180^\circ$:

$$
\frac{180^\circ}{3}=60^\circ
$$

Todo triângulo equilátero tem três ângulos de $60^\circ$.

## Classificação quanto aos lados

| Tipo | Característica |
| --- | --- |
| equilátero | 3 lados iguais |
| isósceles | pelo menos 2 lados iguais |
| escaleno | 3 lados diferentes |

Usaremos “isósceles” no sentido de ter pelo menos dois lados iguais. No triângulo com $AB=AC$, a reta que passa por $A$ e pelo meio de $BC$ divide a figura em dois triângulos com os três lados correspondentes iguais. Eles se sobrepõem por uma dobra nessa reta. Assim os ângulos junto a $B$ e $C$ são iguais. Aplicando o argumento a dois pares de lados de um equilátero, justificamos a igualdade dos seus três ângulos.

Exemplo:

Um triângulo isósceles tem ângulo do vértice medindo $40^\circ$. Os outros dois são iguais.

$$
180^\circ - 40^\circ = 140^\circ
$$

Dividindo entre os dois ângulos da base:

$$
\frac{140^\circ}{2}=70^\circ
$$

Logo, os ângulos são $40^\circ$, $70^\circ$ e $70^\circ$.

## Classificação quanto aos ângulos

| Tipo | Característica |
| --- | --- |
| acutângulo | 3 ângulos agudos |
| retângulo | 1 ângulo reto |
| obtusângulo | 1 ângulo obtuso |

Um triângulo não pode ter dois ângulos retos, porque dois ângulos de $90^\circ$ já somariam $180^\circ$ e não sobraria medida para o terceiro.

## Soma dos ângulos internos de polígonos

Em um polígono convexo, escolha um vértice e trace suas $n-3$ diagonais. Elas ficam dentro da figura e separam a região em $n-2$ triângulos. Cada diagonal acrescenta uma região à contagem, que começou em uma. Os ângulos dos triângulos recompõem exatamente os ângulos do polígono, sem sobras.

Num polígono simples côncavo, algumas diagonais podem passar pelo exterior. A fórmula continua válida, mas a triangulação pode precisar de diagonais partindo de vértices diferentes. Uma vez dividido o polígono por diagonais internas sem cruzamentos, se houver $d$ diagonais serão $d+1$ triângulos. Contando seus lados, temos $3(d+1)=n+2d$, pois cada diagonal conta duas vezes. Portanto $d=n-3$.

Por isso, a soma dos ângulos internos de um polígono de $n$ lados é:

$$
S = (n-2)\cdot 180^\circ
$$

Exemplo: quadrilátero.

$$
S = (4-2)\cdot 180^\circ = 360^\circ
$$

Exemplo: pentágono.

$$
S = (5-2)\cdot 180^\circ = 540^\circ
$$

## Ângulos externos

Em um polígono convexo, a soma dos ângulos externos, tomando um em cada vértice, é sempre:

$$
360^\circ
$$

De fato, cada ângulo externo forma com o interno correspondente uma soma de $180^\circ$. Somando os $n$ pares e subtraindo a soma interna, obtemos $n\cdot180^\circ-(n-2)\cdot180^\circ=360^\circ$. Em um hexágono regular, por exemplo, cada ângulo externo mede:

$$
\frac{360^\circ}{6}=60^\circ
$$

## Exemplo completo

Um pentágono tem quatro ângulos medindo $100^\circ$, $110^\circ$, $95^\circ$ e $120^\circ$. Qual é o quinto ângulo?

Primeiro, calcule a soma interna do pentágono:

$$
S = (5-2)\cdot180^\circ = 540^\circ
$$

Agora some os quatro conhecidos:

$$
100^\circ+110^\circ+95^\circ+120^\circ = 425^\circ
$$

Então o quinto ângulo é:

$$
540^\circ - 425^\circ = 115^\circ
$$

## Erros comuns

- usar $360^\circ$ como soma interna de qualquer polígono;
- esquecer que triângulo sempre soma $180^\circ$;
- confundir ângulo interno com externo;
- achar que todo triângulo isósceles é equilátero.

## Prática guiada

1. Um triângulo tem ângulos $30^\circ$ e $80^\circ$. Qual é o terceiro?
2. Um triângulo equilátero tem ângulos de quantos graus?
3. Um quadrilátero tem três ângulos de $90^\circ$. Quanto mede o quarto?
4. Qual é a soma interna de um hexágono?
5. Qual é cada ângulo externo de um octógono regular?

## Quando dois triângulos coincidem

Dois triângulos são congruentes se podem ser sobrepostos por deslocamentos, rotações ou reflexões. As medidas correspondentes de lados e ângulos ficam iguais. Eis três maneiras de decidir a congruência sem medir os seis elementos.

- **Lado, lado, lado (LLL).** Fixada uma base, o terceiro vértice deve ficar nas duas circunferências com centros nas extremidades da base e raios iguais aos outros lados. Se há duas posições, uma é o reflexo da outra.
- **Lado, ângulo, lado (LAL).** Fixados dois lados e o ângulo entre eles, colocamos os dois comprimentos sobre os raios do ângulo. Basta unir as pontas.
- **Ângulo, lado, ângulo (ALA).** Fixado um lado e os ângulos junto a suas extremidades, os dois raios se encontram no terceiro vértice. Escolher o outro lado da reta da base apenas reflete o desenho.

Em todos os casos supomos que os dados formem triângulos não degenerados. Conhecer os três ângulos não fixa o tamanho. Dois equiláteros com lados $2$ e $5$ têm os mesmos ângulos e não são congruentes.

## Quatro pontos que se distinguem pela construção

No triângulo $ABC$, marque o ponto médio $M$ do lado $BC$. A **mediana** $AM$ divide o triângulo em dois de mesma área. As bases $BM$ e $MC$ são iguais e a altura a partir de $A$ é comum. As três medianas se encontram no **baricentro** $G$. A distância de $A$ a $G$ é o dobro da distância de $G$ a $M$. Por exemplo, se $AM=12$, então $AG=8$ e $GM=4$.

Para justificar a divisão, acompanhe uma coordenada de cada ponto no plano, horizontal ou vertical. Denote por $a,b,c$ os valores dessa coordenada nos vértices. No ponto médio $M$, ela vale $(b+c)/2$. A dois terços do caminho de $A$ a $M$, seu valor é

$$
a+\frac23\left(\frac{b+c}2-a\right)=\frac{a+b+c}{3}.
$$

A mesma conta vale para a outra coordenada. Como o resultado não muda ao escolher outro vértice inicial, as três construções chegam ao mesmo ponto.

Uma **bissetriz interna** divide um ângulo em duas partes iguais. Os pontos dessa semirreta ficam à mesma distância perpendicular das duas retas dos lados. De fato, traçando as duas perpendiculares, formam-se dois triângulos retângulos com a hipotenusa comum e os mesmos ângulos. Reciprocamente, para um ponto interior equidistante das retas, os dois triângulos têm hipotenusa e um cateto iguais e são congruentes.

No encontro de duas bissetrizes internas, as distâncias às três retas são iguais. Portanto a terceira bissetriz passa pelo mesmo ponto. Esse é o **incentro**, centro da circunferência inscrita, tangente aos três lados.

A **mediatriz** de um segmento é a perpendicular pelo seu ponto médio. Cada ponto dessa reta fica à mesma distância das extremidades, pois os dois triângulos retângulos construídos com a perpendicular são congruentes. Inversamente, um ponto equidistante das extremidades está nessa reta, pela simetria do triângulo isósceles que ele forma com o segmento. Assim o encontro de duas mediatrizes está igualmente distante dos três vértices e pertence à terceira. É o **circuncentro**, centro da circunferência que passa pelos vértices.

Uma **altura** parte de um vértice e é perpendicular à reta do lado oposto. As retas das três alturas encontram-se no **ortocentro**. Para ver por que, trace por cada vértice a paralela ao lado oposto. Surge um triângulo maior. Cada vértice do original é ponto médio de um lado do maior, pois os dois trechos adjacentes são lados opostos ao mesmo segmento em dois paralelogramos. Assim as alturas do triângulo original são mediatrizes do maior.

Num triângulo retângulo, os próprios catetos são duas alturas. O ortocentro fica no vértice do ângulo reto. Já o circuncentro fica no ponto médio da hipotenusa. Os centros, portanto, não precisam coincidir.

### Uma forma de descobrir o ângulo sem medir

Prolongue $BC$ além de $C$ num triângulo $ABC$. O ângulo externo em $C$ e o interno em $C$ somam $180^\circ$. Como a soma interna do triângulo também é $180^\circ$, retirar o ângulo em $C$ das duas somas mostra que o externo é a soma dos internos em $A$ e $B$.

Se $AC=BC$, os ângulos em $A$ e $B$ têm a mesma medida. Portanto um ângulo externo de $124^\circ$ no vértice $C$ força cada um deles a valer $62^\circ$. O ângulo interno em $C$ mede $56^\circ$. A soma $62+62+56=180$ confere.

:::tente
E se o ângulo externo em $C$ medisse $80^\circ$ e ainda tivéssemos $AC=BC$? Classifique o triângulo pelas medidas dos ângulos.
:::resposta
Os ângulos da base mediriam $40^\circ$ cada um e o ângulo em $C$ mediria $100^\circ$. O triângulo seria obtusângulo.
:::
