---
id: age-05-vetores-age-05-06
topicId: age-05-vetores
title: Coordenadas de vetor
difficulty: Médio
estimatedMinutes: 16
order: 6
summary: Representar deslocamentos em duas ou três dimensões numa base cartesiana.
status: ready
goals:
  - Representar deslocamentos em duas ou três dimensões numa base cartesiana
prerequisites:
tags:
  - age-05-06
canonicalIds:
  - AGE.05.06
---
## Coordenadas de vetor

Na malha do plano, $e_1=(1,0)$ e $e_2=(0,1)$ são deslocamentos unitários dos eixos. Escrever $v=(a,b)$ equivale a escrever $v=ae_1+be_2$. As componentes são únicas, pois a primeira parcela só altera a abscissa e a segunda só altera a ordenada.

No espaço, acrescente o terceiro eixo. A seta de $A=(x_A,y_A,z_A)$ a $B=(x_B,y_B,z_B)$ tem coordenadas $(x_B-x_A,y_B-y_A,z_B-z_A)$, pois somadas a $A$ devem produzir $B$.

### Um deslocamento no espaço

Entre $A=(-1,2,5)$ e $B=(2,6,-7)$ obtemos $(3,4,-12)$. As duas componentes horizontais dão comprimento $\sqrt{3^2+4^2}=5$. A diferença de altura dá o outro cateto, de medida $12$. O módulo total é $\sqrt{5^2+12^2}=13$.

As coordenadas dependem da base. Se a unidade do primeiro eixo passar a valer o dobro da antiga, a mesma componente física nesse eixo será representada pela metade do número original.

### Dois passos nas diagonais da malha

Troque os passos horizontal e vertical por $p=(1,1)$ e $q=(1,-1)$. Para produzir $(6,2)$, procure números $s,t$ com $sp+tq=(6,2)$. Na horizontal os passos somam $s+t=6$. Na vertical, $s-t=2$. Somando as igualdades, segue $2s=8$, logo $s=4$ e $t=2$. O mesmo vetor que tinha coordenadas $(6,2)$ na base usual tem coordenadas $(4,2)$ na base formada por $p,q$.

O método funciona para qualquer par $(x,y)$. Basta tomar $s=(x+y)/2$ e $t=(x-y)/2$. As duas equações impõem esses valores, o que garante tanto a existência quanto a unicidade da representação.

### O produto escalar nas coordenadas usuais

Nos eixos perpendiculares com a mesma unidade, definimos o produto escalar de $u=(a,b)$ e $v=(c,d)$ por $u\cdot v=ac+bd$. O resultado é um número. Sua interpretação geométrica aparece ao medir a distância entre as pontas das setas desenhadas a partir de uma origem comum.

Pelas coordenadas, $\lVert u-v\rVert^2=(a-c)^2+(b-d)^2$. Expandindo, obtemos $\lVert u\rVert^2+\lVert v\rVert^2-2(ac+bd)$. Pela lei dos cossenos, para vetores não nulos que formam um ângulo $\theta$, a última parcela deve ser $-2\lVert u\rVert\lVert v\rVert\cos\theta$. Assim, $u\cdot v=\lVert u\rVert\lVert v\rVert\cos\theta$. Para vetores paralelos, a mesma igualdade resulta da soma ou diferença dos comprimentos.

No exemplo, $p\cdot q=1-1=0$, portanto as duas diagonais são perpendiculares entre si. Cada uma mede $\sqrt2$. Por isso a conta do comprimento nas novas coordenadas precisa incluir esse fator. A soma $4^2+2^2=20$ precisa ser multiplicada por $2$ para dar o quadrado do módulo, que nas coordenadas usuais vale $6^2+2^2=40$.

:::tente
Que ângulo formam $u=(1,0)$ e $v=(-1,1)$?
:::resposta
O produto é $-1$ e os módulos são $1$ e $\sqrt2$. Logo $\cos\theta=-1/\sqrt2$. O ângulo entre as setas é $135^\circ$, coerente com o produto negativo.
:::
