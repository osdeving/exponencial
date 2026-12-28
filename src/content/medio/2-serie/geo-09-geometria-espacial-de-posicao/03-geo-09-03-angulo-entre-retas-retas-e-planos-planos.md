---
id: geo-09-geometria-espacial-de-posicao-geo-09-03
topicId: geo-09-geometria-espacial-de-posicao
title: Ângulo entre retas, retas e planos, planos
difficulty: Médio
estimatedMinutes: 16
order: 3
summary: Medir ângulos espaciais com cortes e projeções adequados.
status: ready
goals:
  - Medir ângulos espaciais com cortes e projeções adequados
prerequisites:
tags:
  - geo-09-03
canonicalIds:
  - GEO.09.03
---
## Ângulo entre retas, retas e planos, planos

Para medir o menor ângulo entre duas retas, transporte suas direções para um ponto comum. Isso funciona até com retas reversas. O ângulo entre uma reta oblíqua e um plano é o ângulo agudo entre a reta e sua projeção ortogonal sobre o plano.

Para dois planos secantes, faça um corte perpendicular à reta de interseção. O ângulo agudo ou reto entre os dois traços no corte mede a inclinação entre os planos. Um corte inclinado pode alterar a medida.

### A inclinação de uma escada

Uma escada de $6$ m vence uma altura de $3$ m. No corte vertical que contém a escada, a altura é o cateto oposto ao ângulo $\theta$ com o piso. Assim $\sin\theta=3/6=1/2$ e $\theta=30^\circ$. O ângulo com a vertical vale $60^\circ$.

A projeção de uma reta perpendicular ao plano se reduz a um ponto. Nesse caso a inclinação é definida como $90^\circ$. Para uma direção paralela ao plano, a inclinação é zero.

### A abertura de duas águas de um telhado

As duas metades de um telhado se encontram numa cumeeira horizontal. Numa seção vertical perpendicular à cumeeira, cada metade desce $3$ m para um avanço horizontal de $4$ m. Desenhe essa seção. Cada lado inclinado mede $\sqrt{3^2+4^2}=5$ m.

Se $\alpha$ é a inclinação de uma metade em relação à horizontal, temos $\tan\alpha=3/4$. Portanto $\alpha$ mede aproximadamente $36{,}87^\circ$. A seção inteira forma um triângulo isósceles com dois ângulos da base iguais a $\alpha$. O ângulo sob a cumeeira mede $180^\circ-2\alpha$, aproximadamente $106{,}26^\circ$.

Já o menor ângulo entre os planos das duas metades é o suplementar desse ângulo, cerca de $73{,}74^\circ$. Para construir uma peça de encaixe, importa especificar qual abertura se deseja reproduzir.

Podemos entender por que o corte perpendicular foi exigido. Ao caminhar obliquamente pela cobertura, parte do avanço segue a cumeeira e não altera a altura. Para descer os mesmos $3$ m, percorreríamos uma distância horizontal maior. A razão entre a descida e esse novo avanço seria menor, alterando a inclinação vista no corte.

:::tente
Se a descida e o avanço perpendicular medissem ambos $4$ m, qual seria o ângulo entre os planos?
:::resposta
Cada metade faria $45^\circ$ com a horizontal. O ângulo sob a cumeeira seria $90^\circ$ e coincidiria com seu suplementar.
:::
