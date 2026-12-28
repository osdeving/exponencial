---
id: geometry-units
topicId: geometry-basics
title: Medidas, Unidades e Conversões
difficulty: Médio
estimatedMinutes: 32
order: 3
summary: Organiza medidas de comprimento, área e capacidade em situações práticas.
status: ready
goals:
  - Converter unidades
  - Escolher unidade adequada
  - Resolver problemas com medidas
prerequisites:
  - Multiplicação e divisão por 10
  - Números decimais básicos
tags:
canonicalIds:
  - GEO.08.01
  - GEO.08.02
  - GEO.08.03
  - GEO.08.04
  - GEO.08.15
  - GEO.08.16
  - GEO.08.17
  - GEO.08.18
  - GEO.08.19
---
# Medidas, Unidades e Conversões

## Medir é comparar com uma unidade

Medir não é apenas colocar um número em alguma coisa. Medir é comparar uma grandeza com uma unidade combinada.

Quando dizemos que uma mesa tem $2$ metros, estamos dizendo:

> o comprimento da mesa equivale a duas vezes a unidade metro.

A unidade faz parte do significado. O número $2$ sozinho não diz se estamos falando de $2$ metros, $2$ centímetros, $2$ litros ou $2$ horas.

Isso lembra o sistema posicional: o símbolo precisa de contexto. No número $200$, o algarismo $2$ vale duzentos por causa da posição. Na medida $2$ km, o $2$ representa duas unidades de quilômetro por causa da unidade escolhida.

## Unidades de comprimento

No sistema métrico decimal, as unidades de comprimento seguem passos de $10$.

![Escada de conversão de unidades métricas](/content-assets/fundamental/metric-stairs.svg)

| Unidade | Símbolo | Relação com o metro |
|---|---|---:|
| quilômetro | km | $1\,000$ m |
| hectômetro | hm | $100$ m |
| decâmetro | dam | $10$ m |
| metro | m | $1$ m |
| decímetro | dm | $0,1$ m |
| centímetro | cm | $0,01$ m |
| milímetro | mm | $0,001$ m |

Indo para a direita na escada, multiplicamos por $10$. Indo para a esquerda, dividimos por $10$.

Exemplo:

$$
3,4\text{ m} = 34\text{ dm} = 340\text{ cm} = 3\,400\text{ mm}
$$

## Conversão por deslocamento decimal

Converter unidades de comprimento é parecido com deslocar casas no sistema decimal.

Exemplo: converter $2,75$ m para centímetros.

De metro para centímetro, andamos dois passos para a direita:

$$
\text{m} \rightarrow \text{dm} \rightarrow \text{cm}
$$

Cada passo multiplica por $10$. Dois passos multiplicam por $100$.

$$
2,75\cdot100 = 275
$$

Logo:

$$
2,75\text{ m} = 275\text{ cm}
$$

Agora o caminho inverso: converter $480$ cm para metros.

De centímetro para metro, andamos dois passos para a esquerda. Então dividimos por $100$:

$$
480\div100 = 4,8
$$

Logo:

$$
480\text{ cm} = 4,8\text{ m}
$$

## Área: cuidado, o passo muda

Comprimento mede uma dimensão. Área mede duas dimensões.

Por isso:

$$
1\text{ m} = 100\text{ cm}
$$

mas

$$
1\text{ m}^2 = 10\,000\text{ cm}^2
$$

Por quê?

Imagine um quadrado de $1$ m por $1$ m. Como $1$ m tem $100$ cm, esse quadrado mede $100$ cm por $100$ cm.

Então:

$$
100\cdot100 = 10\,000
$$

Logo:

$$
1\text{ m}^2 = 10\,000\text{ cm}^2
$$

Para área, cada passo entre unidades vale $100$, porque a unidade está ao quadrado.

## Capacidade e massa

Em situações comuns, também usamos:

| Grandeza | Unidade principal | Exemplos |
|---|---|---|
| capacidade | litro (L) | água, leite, suco |
| massa | grama (g) ou quilograma (kg) | alimentos, objetos, corpo |

Conversões muito frequentes:

$$
1\text{ L} = 1\,000\text{ mL}
$$

$$
1\text{ kg} = 1\,000\text{ g}
$$

Exemplos:

- $2,5$ L = $2\,500$ mL;
- $750$ mL = $0,75$ L;
- $3,2$ kg = $3\,200$ g;
- $450$ g = $0,45$ kg.

## Escolhendo a unidade adequada

A unidade deve deixar a medida legível.

| Situação | Unidade mais natural | Motivo |
|---|---|---|
| distância entre cidades | km | evita números enormes em metros |
| tamanho de um lápis | cm | combina com objeto pequeno |
| espessura de uma moeda | mm | precisa de precisão |
| água em uma garrafa | mL ou L | mede capacidade |
| massa de uma pessoa | kg | evita muitos gramas |

Escolher unidade é escolher uma forma de representação. Como no sistema posicional, uma boa representação facilita a leitura.

## Exercícios sugeridos

1. Converta $5,6$ m para centímetros.
2. Converta $3\,200$ m para quilômetros.
3. Converta $0,75$ L para mililitros.
4. Converta $2,4$ kg para gramas.
5. Explique por que $1\text{ m}^2$ não é igual a $100\text{ cm}^2$.
6. Escolha a unidade mais adequada para medir: uma estrada, uma borracha, uma piscina e um pacote de arroz.

## Uma conversão que desloca o zero

À temperatura de $0\,^\circ\mathrm C$ corresponde $32\,^\circ\mathrm F$. A $100\,^\circ\mathrm C$ correspondem $212\,^\circ\mathrm F$. Como as duas escalas têm divisões uniformes, a uma variação de cem graus Celsius corresponde uma variação de $212-32=180$ graus Fahrenheit. Portanto cada grau de variação em Celsius representa $180/100=9/5$ de grau em Fahrenheit.

Para uma leitura $C$ em graus Celsius, a leitura $F$ em graus Fahrenheit satisfaz

$$
F=32+\frac95 C,\qquad C=\frac59(F-32).
$$

Por exemplo, $20\,^\circ\mathrm C$ correspondem a $32+36=68\,^\circ\mathrm F$. Uma **variação** de $20\,^\circ\mathrm C$ corresponde a apenas $36\,^\circ\mathrm F$, pois o deslocamento de $32$ aparece nas duas leituras e se cancela na diferença.

A escala Kelvin usa intervalos do mesmo tamanho da escala Celsius. O que muda é a origem. A temperatura em kelvin é dada por $T=C+273{,}15$. Assim, $0\,^\circ\mathrm C$ corresponde a $273{,}15\,\mathrm K$. Escreve-se o símbolo K sem o sinal de grau.

### Uma conferência por contagem

Um piso de $3$ m por $2{,}4$ m será coberto com placas quadradas de lado 30 cm. Despreze a espessura das juntas. Convertendo tudo a centímetros, cabem $300/30=10$ placas em uma direção e $240/30=8$ na outra. O piso tem oito fileiras de dez placas, 80 ao todo.

Calcule agora pelas áreas em metros quadrados. Cada placa ocupa $0{,}30\cdot0{,}30=0{,}09$ e o piso ocupa $3\cdot2{,}4=7{,}2$. A divisão $7{,}2/0{,}09$ volta a dar 80. A contagem pelas fileiras justifica, neste caso, que nenhuma placa precisa de corte.

:::tente
Em um piso de $1$ m por $1$ m, onze placas iguais às anteriores dariam conta da área?
:::resposta
Nem mesmo com cortes. Onze placas somam apenas $11\cdot0{,}09=0{,}99$ metro quadrado. Para decidir se doze bastam seria preciso considerar como aproveitar os recortes.
:::
