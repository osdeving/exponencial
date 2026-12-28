---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-02
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Retângulo
difficulty: Médio
estimatedMinutes: 14
order: 2
summary: Justificar a igualdade das diagonais de um retângulo.
status: ready
goals:
  - Justificar a igualdade das diagonais de um retângulo
prerequisites:
tags:
  - geo-05-02
canonicalIds:
  - GEO.05.02
---
## Retângulo

O **retângulo** é o quadrilátero com quatro ângulos retos. Retas perpendiculares à mesma reta do plano são paralelas, logo os lados opostos são paralelos e iguais.

Ao traçar uma diagonal, obtemos um triângulo retângulo de catetos $a$ e $b$, as dimensões da figura. A outra diagonal também é hipotenusa de um triângulo com esses catetos. Ambas medem $\sqrt{a^2+b^2}$, por Pitágoras.

### Recuperar a altura

Uma tela tem diagonal de $17$ e largura de $15$. A altura $h$ satisfaz $h^2+225=289$. Assim $h^2=64$ e $h=8$, porque uma medida de comprimento é positiva.

Diagonais iguais por si sós não caracterizam um retângulo. Um trapézio isósceles de bases desiguais também tem diagonais iguais por reflexão.

### Quando a igualdade das diagonais basta

Imagine uma moldura feita com quatro ripas articuladas. Os lados opostos têm o mesmo comprimento. Enquanto a moldura é convexa, isso garante um paralelogramo. Para ver a razão, trace uma diagonal. Os dois triângulos obtidos têm três lados correspondentes iguais. A igualdade dos ângulos alternos formados com a diagonal dá o paralelismo dos lados opostos.

Suponha agora que as diagonais $AC$ e $BD$ tenham o mesmo comprimento. Compare os triângulos $ABC$ e $BAD$. O lado $AB$ é comum, $BC=AD$ e $AC=BD$. Assim, os ângulos internos da moldura em $A$ e em $B$ são iguais. Como são vizinhos num paralelogramo, somam $180^\circ$. Cada um mede $90^\circ$. Os dois restantes também são retos.

É por isso que se medem as duas diagonais para conferir o esquadro de uma moldura cujos pares de ripas opostas já foram conferidos.

:::tente
Uma moldura convexa de lados consecutivos 5, 12, 5 e 12 tem as diagonais iguais. Qual é o comprimento delas?
:::resposta
As medidas opostas iguais garantem o paralelogramo, e as diagonais iguais garantem quatro ângulos retos. Agora podemos aplicar Pitágoras. Cada diagonal mede $\sqrt{5^2+12^2}=\sqrt{169}=13$.
:::
