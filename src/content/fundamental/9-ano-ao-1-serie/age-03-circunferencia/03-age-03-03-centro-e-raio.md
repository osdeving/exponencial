---
id: age-03-circunferencia-age-03-03
topicId: age-03-circunferencia
title: Centro e raio
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Completar quadrados para recuperar o centro e o raio.
status: ready
goals:
  - Completar quadrados para recuperar o centro e o raio
prerequisites:
tags:
  - age-03-03
canonicalIds:
  - AGE.03.03
---
## Centro e raio

A expansão de $(x+u)^2$ fornece $x^2+2ux+u^2$. Portanto, para transformar $x^2+Dx$ em quadrado, acrescente o quadrado da metade de $D$. É preciso acrescentar o mesmo valor ao outro membro.

Aplicando o processo também a $y$, a forma $x^2+y^2+Dx+Ey+F=0$ dá $r^2=(D^2+E^2)/4-F$. Esse número precisa ser positivo para termos uma circunferência não degenerada.

### Onde fica o centro?

Em $x^2-6x+y^2+2y=15$, some $9$ e $1$ a ambos os membros. Resulta $(x-3)^2+(y+1)^2=25$. O centro é $(3,-1)$ e o raio mede $5$.

Quando o segundo membro se reduz a zero, os dois quadrados devem ser nulos. Resta só o centro.

### Quanto a constante pode mudar?

Considere a família $x^2-6x+y^2+2y=k$. Os termos em $x$ e $y$ são sempre os mesmos. Depois de completar os quadrados, obtemos $(x-3)^2+(y+1)^2=k+10$. O lado esquerdo mede o quadrado da distância a um ponto fixo. Alterar $k$ muda a distância exigida.

Se $k=-6$, a soma vale $4$. O raio mede $2$, embora o número à direita na escrita inicial fosse negativo. Se $k=-11$, teríamos de somar dois quadrados reais e obter $-1$. O conjunto de soluções é vazio. A fronteira entre os dois casos está em $k=-10$, quando o único par possível é $(3,-1)$.

Podemos também escolher o tamanho da circunferência de antemão. Para um diâmetro de $12$, o raio deve ser $6$. Assim, $k+10=36$ e $k=26$. Uma verificação rápida consiste em caminhar seis unidades para a direita a partir do centro. Chegamos a $(9,-1)$ e, na equação original, $81-54+1-2=26$.

### Ler o raio sem confundi-lo com o diâmetro

Em uma tela quadriculada, um programa informa que a borda satisfaz $x^2-6x+y^2+2y=39$. Após a mudança de forma, a soma dos quadrados vale $49$. O raio corresponde a sete divisões da malha e o diâmetro a quatorze. A largura total do desenho, de $x=-4$ até $x=10$, permite detectar a troca entre essas duas medidas.

:::tente
Qual é o menor valor possível de $x^2-6x+y^2+2y$ para $x,y$ reais? Onde ele ocorre?
:::resposta
A expressão é a soma de dois quadrados menos $10$. Podemos anular os dois simultaneamente em $(3,-1)$, onde se atinge o mínimo $-10$.
:::
