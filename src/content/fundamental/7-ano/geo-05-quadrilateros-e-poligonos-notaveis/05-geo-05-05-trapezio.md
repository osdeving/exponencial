---
id: geo-05-quadrilateros-e-poligonos-notaveis-geo-05-05
topicId: geo-05-quadrilateros-e-poligonos-notaveis
title: Trapézio
difficulty: Médio
estimatedMinutes: 19
order: 5
summary: Deduzir a área do trapézio por duplicação.
status: ready
goals:
  - Deduzir a área do trapézio por duplicação
prerequisites:
tags:
  - geo-05-05
canonicalIds:
  - GEO.05.05
---
## Trapézio

Adotaremos a convenção de chamar **trapézio** ao quadrilátero convexo com pelo menos um par de lados paralelos. Esses lados são as bases, de comprimentos $B$ e $b$. A altura $h$ mede a distância perpendicular entre elas.

Faça uma cópia e dê meia-volta em torno do ponto médio de uma lateral. Juntando as duas peças pela lateral comum, surge um paralelogramo de base $B+b$ e altura $h$. Cada trapézio ocupa metade da área. Assim $A=(B+b)h/2$.

### Altura desconhecida

Uma peça de bases $11$ e $5$ ocupa $48$ unidades quadradas. Duas peças ocupam $96$. A base do paralelogramo é $16$, de modo que $h=96/16=6$.

Alguns livros exigem exatamente um par de lados paralelos. A fórmula continua válida se $B=b$, caso em que recuperamos a área de um paralelogramo.

### O segmento a meia altura

Desenhe $ABCD$ com bases $AB=11$ e $CD=5$. Marque os pontos médios $M$ de $AD$ e $N$ de $BC$. Trace a diagonal $AC$ e tome seu ponto médio $P$.

No triângulo $ADC$, a reta que liga dois pontos médios corta os lados na mesma proporção. O triângulo menor $AMP$ é uma redução à metade de $ADC$, com centro em $A$. Assim $MP$ é paralelo a $DC$ e mede $5/2$. No triângulo $CBA$, a redução à metade com centro em $C$ mostra que $PN$ é paralelo a $AB$ e mede $11/2$.

Os dois segmentos estão na mesma reta, pois passam por $P$ e são paralelos às bases. Juntando-os, obtemos $MN=5/2+11/2=8$. Encontramos a média das bases. Assim a expressão da área também pode ser lida como o produto do comprimento desse segmento pela altura.

### Um trapézio com laterais iguais

Uma janela tem formato de trapézio isósceles, com bases de $11$ e $5$ dm e duas laterais de $5$ dm. Baixe perpendiculares das pontas da base menor à reta da base maior. Os dois triângulos retângulos nas pontas têm a mesma altura e hipotenusas iguais. Assim, pelo teorema de Pitágoras, suas bases também são iguais.

Para acomodar a base menor, os avanços horizontais devem apontar para dentro. Se apontassem para o mesmo lado, a base superior teria o mesmo tamanho da inferior. Se ambos apontassem para fora, a de cima seria maior. As sobras da base maior medem juntas $11-5=6$ dm. Cabem $3$ dm em cada ponta, e a altura mede $\sqrt{5^2-3^2}=4$ dm. O eixo que une os pontos médios das bases divide a janela em duas partes espelhadas. Os ângulos de cada base são iguais entre si e as diagonais têm a mesma medida. Cada diagonal avança $3+5=8$ dm na horizontal e $4$ na vertical. Portanto mede $\sqrt{80}=4\sqrt5$ dm.

:::tente
A peça tem altura 7 cm, segmento médio 9 cm e base menor 4 cm. Calcule a área e a base maior, em qualquer ordem.
:::resposta
A área é $9\cdot7=63$ centímetros quadrados. A soma das bases é o dobro do segmento médio, ou seja, 18 cm. A base maior mede $18-4=14$ cm.
:::
