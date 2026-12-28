---
id: age-05-vetores-age-05-06
topicId: age-05-vetores
title: Coordenadas de vetor
difficulty: Médio
estimatedMinutes: 15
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
