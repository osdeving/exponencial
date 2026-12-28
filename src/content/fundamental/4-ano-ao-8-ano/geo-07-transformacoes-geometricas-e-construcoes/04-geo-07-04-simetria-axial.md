---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-04
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Simetria axial
difficulty: Médio
estimatedMinutes: 16
order: 4
summary: Verificar se uma reta é eixo de simetria de uma figura.
status: ready
goals:
  - Verificar se uma reta é eixo de simetria de uma figura
prerequisites:
tags:
  - geo-07-04
canonicalIds:
  - GEO.07.04
---
## Simetria axial

Reflita um quadrado sobre uma diagonal. Dois vértices ficam na dobra e os demais trocam de lugar. O conjunto ocupado pelo quadrado permanece igual. Nesse caso a diagonal é um **eixo de simetria**.

A exigência vale para a figura inteira. Num polígono basta conferir que os vértices e os lados entre eles correspondem, pois a reflexão leva segmentos em segmentos.

### Um retângulo de largura 6 e altura 2

Imagine os cantos $(0,0)$, $(6,0)$, $(6,2)$ e $(0,2)$. Dobrar em $x=3$ troca os cantos da esquerda pelos da direita. Dobrar em $y=1$ troca os de cima pelos de baixo.

A diagonal divide esse retângulo em dois triângulos congruentes. Mesmo assim não é eixo. Uma dobra na diagonal teria de sobrepor um lado de tamanho $6$ a outro de tamanho $2$.

### Como procurar todos os eixos

Uma maneira de testar uma dobra é escolher um vértice $A$ e decidir onde ele poderia cair. Se a imagem for outro vértice $B$, a dobra obrigatoriamente passará pelo meio de $AB$ e será perpendicular a esse segmento. Isso reduz muito o número de tentativas. Ainda é preciso verificar o restante do desenho.

Tome um triângulo com lados de comprimentos 5, 5 e 6. O vértice oposto ao lado 6 é o único em que chegam dois lados de comprimento 5. Uma reflexão que preserve a figura precisa mantê-lo no lugar. Os dois vértices da base devem trocar de posição, pois uma reta não pode conter os três vértices. O único eixo possível é, portanto, a mediatriz da base.

Esse eixo de fato serve. O vértice situado a 5 unidades de cada extremidade pertence à mediatriz. A dobra conserva esse vértice, troca as extremidades e faz um dos lados iguais coincidir com o outro.

### O efeito de uma marca

Faça um ponto de tinta em apenas um dos dois cantos da base. A silhueta continua tendo o mesmo eixo. O desenho com a marca já não o tem, porque a imagem da marca cairia num lugar sem tinta. É preciso dizer qual figura se está examinando.

:::tente
No mesmo triângulo de lados $5,5,6$, em que pontos do contorno poderíamos fazer uma única marca de tinta sem perder a simetria?
:::resposta
A marca precisa estar no próprio eixo. Ele encontra o contorno no vértice oposto à base e no ponto médio da base. Qualquer um desses dois pontos serve.
:::
