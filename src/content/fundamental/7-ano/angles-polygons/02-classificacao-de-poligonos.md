---
id: polygons-properties
topicId: angles-polygons
title: Classificação de Polígonos
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Organiza polígonos por lados, ângulos, convexidade, diagonais e regularidade.
status: ready
goals:
  - Nomear polígonos
  - Comparar propriedades
  - Classificar figuras
prerequisites:
tags:
canonicalIds:
  - GEO.03.01
  - GEO.03.02
  - GEO.03.03
  - GEO.03.06
  - GEO.03.08
  - GEO.03.07
  - GEO.08.11
---
# Classificação de Polígonos

Um polígono é uma figura plana fechada formada por segmentos de reta.

A palavra importante aqui é **fechada**: os lados precisam formar um contorno completo, sem abertura.

## O que é e o que não é polígono

É polígono:

- triângulo;
- quadrado;
- pentágono;
- hexágono.

Não é polígono:

- círculo, porque tem curva;
- figura aberta, porque não fecha;
- desenho com lado curvo, porque não é formado só por segmentos de reta.

## Elementos de um polígono

Um polígono tem:

- lados;
- vértices;
- ângulos internos;
- diagonais.

Em um pentágono, por exemplo, há 5 lados e 5 vértices.

## Nome pelo número de lados

| Número de lados | Nome |
| --- | --- |
| 3 | triângulo |
| 4 | quadrilátero |
| 5 | pentágono |
| 6 | hexágono |
| 7 | heptágono |
| 8 | octógono |
| 9 | eneágono |
| 10 | decágono |

Essa classificação é a primeira leitura de um polígono.

## Convexo e côncavo

Um polígono é convexo quando não tem "entrada" para dentro. Em termos práticos, qualquer segmento ligando dois pontos dentro dele permanece dentro da figura.

Um polígono é côncavo quando tem uma reentrância.

Outra forma de lembrar:

- convexo: todos os ângulos internos são menores que $180^\circ$;
- côncavo: pelo menos um ângulo interno é maior que $180^\circ$.

## Polígono regular

Um polígono regular tem:

- todos os lados com a mesma medida;
- todos os ângulos internos com a mesma medida.

Exemplos:

- triângulo equilátero;
- quadrado;
- pentágono regular.

Um retângulo comum não é regular, porque os ângulos são iguais, mas os lados não são todos iguais.

## Diagonais

Diagonal é um segmento que liga dois vértices não consecutivos de um polígono.

Em um quadrilátero, há 2 diagonais. Em um pentágono, há 5 diagonais.

A fórmula para o número de diagonais de um polígono com $n$ lados é:

$$
D = \frac{n(n-3)}{2}
$$

Exemplo para um hexágono:

$$
D = \frac{6(6-3)}{2} = \frac{6\cdot3}{2}=9
$$

Um hexágono tem 9 diagonais.

## Classificação completa

Uma figura pode ser descrita com mais de uma característica.

Exemplo:

> "pentágono regular convexo"

Isso informa:

- tem 5 lados;
- todos os lados e ângulos são iguais;
- não tem reentrância.

## Erros comuns

- chamar círculo de polígono;
- achar que todo quadrilátero é quadrado;
- pensar que regular significa "bonito" ou "bem desenhado";
- confundir lado com diagonal.

## Prática guiada

1. Como se chama um polígono de 6 lados?
2. Um polígono com 4 lados sempre é quadrado?
3. Quantas diagonais tem um pentágono?
4. O que precisa acontecer para um polígono ser regular?
5. Um polígono com reentrância é convexo ou côncavo?

## Ideia para guardar

Classificar polígonos é observar propriedades: número de lados, forma dos ângulos, presença de reentrância, diagonais e regularidade.

## Do centro até cada lado

Num polígono regular convexo, unir o centro aos vértices forma tantos triângulos iguais quantos são os lados. Cada triângulo tem dois lados iguais aos raios da circunferência que passa pelos vértices. O ângulo no centro mede $360^\circ/n$, pois os $n$ ângulos completam uma volta e são iguais.

A perpendicular do centro ao lado do polígono divide esse lado ao meio. Os dois triângulos retângulos formados são imagens um do outro por reflexão. O segmento perpendicular chama-se **apótema**. É o raio da circunferência inscrita, tangente aos lados. Em contraste, o raio da circunferência circunscrita chega a um vértice.

Se o lado mede $s$ e o apótema mede $a$, cada triângulo de base $s$ tem área $sa/2$. Somando as $n$ parcelas e usando o perímetro $P=ns$, obtemos

$$
A=\frac{nsa}{2}=\frac{Pa}{2}.
$$

No quadrado de lado $8$, o apótema mede $4$, metade da distância entre lados opostos. O perímetro é $32$ e a área vale $32\cdot4/2=64$. Se um polígono não for regular, não se pode supor que todos os lados estejam à mesma distância de um centro.
