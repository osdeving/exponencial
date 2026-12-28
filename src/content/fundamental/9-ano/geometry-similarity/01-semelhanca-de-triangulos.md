---
id: similarity-concept
topicId: geometry-similarity
title: Semelhança de Triângulos
difficulty: Médio
estimatedMinutes: 26
order: 1
summary: Reconhecer triângulos semelhantes e deduzir as proporções de Tales.
status: ready
goals:
  - Reconhecer triângulos semelhantes e deduzir as proporções de Tales
prerequisites:
tags:
canonicalIds:
  - GEO.04.06
  - GEO.04.11
  - GEO.04.12
  - GEO.08.12
---
## Semelhança de Triângulos

Num triângulo $ABC$, marque $D$ em $AB$ e $E$ em $AC$ de modo que $DE$ seja paralelo a $BC$. Os ângulos de $ADE$ coincidem com os de $ABC$ por correspondência entre paralelas. Os triângulos têm a mesma forma.

Para justificar a proporção, compare as áreas de $BDE$ e $CDE$. A base $DE$ é comum e as alturas são iguais pelas paralelas. Divida a área de $ADE$ por cada uma dessas áreas iguais. Usando como bases os trechos de $AB$ e depois os de $AC$, obtemos $AD/DB=AE/EC$. É o teorema de Tales nesta configuração.

Somando uma unidade aos inversos das razões e invertendo de novo, obtemos $AD/AB=AE/AC$. Uma paralela a $AB$ por $E$ encontra $BC$ em $F$. Pelo mesmo argumento, $CF/CB=CE/CA$. Como $BF=DE$ pelo paralelogramo, segue $DE/BC=AE/AC$.

O caso de dois ângulos iguais se reduz a essa figura encaixando o triângulo menor no maior com um vértice comum. A igualdade dos ângulos garante o paralelismo.

### A qual lado corresponde o 8?

Se $AD=3$, $DB=2$ e $AC=8$, o comprimento total $AB$ vale $5$. Use trechos correspondentes. Como $AE/8=3/5$, segue $AE=24/5$. O resto é $8-24/5=16/5$.

Misturar $AD/DB$ com $AE/AC$ compara parte com parte à esquerda e parte com o todo à direita. É possível errar a montagem mesmo com toda a aritmética correta.

## Comparando áreas

Uma ampliação de razão $k>0$ multiplica tanto a base de um triângulo quanto a altura correspondente por $k$. A nova área é $(kb)(kh)/2=k^2bh/2$. Assim, para duas figuras semelhantes de lados na razão $3:2$, as áreas estão na razão $9:4$. O mesmo argumento vale para polígonos divididos em triângulos correspondentes.

Se os triângulos têm apenas a altura comum, sem supor semelhança, basta comparar as bases. A razão das áreas é então $b_1/b_2$. Essa segunda comparação permite estudar as bissetrizes.

## Bissetriz interna e externa

No triângulo $ABC$, seja $D$ o encontro da bissetriz interna de $A$ com $BC$. Os triângulos $ABD$ e $ACD$ têm a mesma altura a partir de $A$. Portanto a razão de suas áreas vale $BD/DC$.

Escolha agora as bases $AB$ e $AC$ nesses mesmos triângulos. Como $D$ pertence à bissetriz, suas distâncias perpendiculares às retas $AB$ e $AC$ são iguais. Dessa vez a razão das áreas vale $AB/AC$. Concluímos que

$$
\frac{BD}{DC}=\frac{AB}{AC}.
$$

Para $AB=6$, $AC=4$ e $BC=5$, a razão pedida é $3:2$. Os dois trechos somam $5$, logo $BD=3$ e $DC=2$.

Prolongue agora um dos lados que saem de $A$ e divida o ângulo externo em duas partes iguais. Se essa bissetriz externa encontra a reta $BC$ em $E$, o mesmo argumento das alturas, agora com distâncias positivas, dá $BE/CE=AB/AC$. Como $E$ fica fora do segmento, é a diferença entre as duas distâncias que vale $BC$.

No exemplo anterior, $BE/CE=3/2>1$, logo $E$ fica além de $C$. De $BE=3t$, $CE=2t$ e $BE-CE=5$, vem $t=5$, ou seja, $BE=15$ e $CE=10$. Se $AB=AC$, a bissetriz externa é paralela a $BC$ e não se obtém um ponto de divisão externo finito.

### Reconhecer a semelhança pelas medidas dos lados

Um triângulo tem lados $4$, $6$ e $8$. Outro tem lados $9$, $12$ e $6$, anotados à medida que alguém contornou a figura. Antes de dividir comprimentos, ponha os lados de cada um em ordem crescente. Uma ampliação conserva a ordem das medidas. As comparações corretas são $6/4=9/6=12/8=3/2$.

Isso basta para garantir que os ângulos correspondentes são iguais. Amplie o primeiro triângulo na razão $3/2$. A cópia tem agora os três lados do segundo. Fixada a base de comprimento $12$, o terceiro vértice deve ficar a distâncias $6$ e $9$ de suas extremidades. Os dois lugares possíveis para ele são imagens um do outro por reflexão na base. Assim, as duas construções têm os mesmos ângulos. Esse é o critério lado, lado, lado de semelhança.

Conhecer apenas dois pares de lados proporcionais ainda deixa livre o ângulo entre eles. Imagine abrir e fechar um compasso. As hastes conservam os comprimentos e as pontas se afastam ou se aproximam. Fixado também o ângulo compreendido, a abertura fica determinada e volta a valer a conclusão, agora pelo critério lado, ângulo, lado.

:::tente
Um triângulo tem lados $4,6,8$ e outro, $6,8,10$. Somamos $2$ a cada medida. Isso preservou a forma?
:::resposta
A razão entre os menores lados é $6/4=3/2$, mas entre os maiores é $10/8=5/4$. Uma única ampliação teria de produzir os dois pares.
:::
