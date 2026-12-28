---
id: geo-01-nocoes-fundamentais-de-geometria-geo-01-02
topicId: geo-01-nocoes-fundamentais-de-geometria
title: Semirreta e segmento
difficulty: Médio
estimatedMinutes: 14
order: 2
summary: Distinguir a ordem dos extremos na descrição de um segmento e de uma semirreta.
status: ready
goals:
  - Distinguir a ordem dos extremos na descrição de um segmento e de uma semirreta
prerequisites:
tags:
  - geo-01-02
canonicalIds:
  - GEO.01.02
---
## Semirreta e segmento

Marque $A$ e $B$ distintos. O **segmento** $AB$ reúne os extremos e os pontos entre eles. A **semirreta** de origem $A$ que passa por $B$ continua além de $B$ sem limite. Ao trocar os nomes, o segmento permanece igual, mas muda a origem da semirreta.

Se $B$ fica entre $A$ e $C$, os trechos $AB$ e $BC$ cobrem $AC$ sem sobreposição de comprimento. Portanto $AB+BC=AC$.

### A ordem na régua

Marque $A$ em $2$, $B$ em $7$ e $C$ em $5$. O percurso direto de $A$ até $B$ passa por $C$. São $5-2=3$ unidades até $C$ e $7-5=2$ até $B$.

Somar $AB+BC=5+2$ para achar $AC$ contaria duas vezes o trecho entre $C$ e $B$.

### Uma distância e duas posições

Marque $A$ na posição 2 e $B$ na posição 7. Queremos localizar $P$ na mesma reta, sabendo apenas que $AP=3$. A partir de 2, podemos andar três unidades em qualquer dos dois sentidos. As posições possíveis são $2+3=5$ e $2-3=-1$.

Acrescente agora que $P$ pertence à semirreta de origem $A$ que passa por $B$. Essa informação elimina a posição $-1$. Se em lugar da semirreta tivéssemos indicado o segmento, a posição 5 ainda serviria. A diferença entre as duas condições aparece ao trocar a distância 3 por 8. A posição 10 está na semirreta, mas ultrapassa o extremo $B$.

### O meio de um trecho

O ponto médio divide o segmento em duas partes iguais. Como $AB=5$, cada parte mede $5/2$. Partindo de 2, atingimos $2+5/2=4{,}5$. É a média das coordenadas porque, para extremos de coordenadas $a<b$, andar metade do intervalo a partir de $a$ dá $a+(b-a)/2=(a+b)/2$.

:::tente
O meio do segmento de extremos $-7$ e $3$ fica na origem?
:::resposta
Não. O segmento mede 10 e a metade mede 5. Partindo de $-7$ e andando 5, chegamos a $-2$. A origem estaria a 7 de um extremo e a 3 do outro.
:::
