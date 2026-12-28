---
id: spatial-solids
topicId: spatial-geometry
title: Sólidos Geométricos e Planificações
difficulty: Fácil
estimatedMinutes: 28
order: 1
summary: Relacionar a forma de um sólido às peças de sua planificação.
status: ready
goals:
  - Relacionar a forma de um sólido às peças de sua planificação
prerequisites:
tags:
canonicalIds:
  - GEO.10.01
  - GEO.10.03
  - GEO.10.04
  - GEO.10.05
  - GEO.10.07
  - GEO.10.08
  - GEO.10.10
  - GEO.10.15
  - GEO.10.02
  - GEO.10.13
---
## Sólidos Geométricos e Planificações

Uma caixa fechada aberta pelas arestas produz uma **planificação**. Ao dobrar, duas bordas do papel podem formar uma só aresta do sólido. Num poliedro convexo, as faces são polígonos e todo segmento entre dois pontos do sólido permanece nele.

Um prisma de base com $n$ lados tem duas bases congruentes e paralelas e $n$ paralelogramos laterais. Numa pirâmide há uma base e $n$ triângulos unidos num vértice. Os cinco poliedros regulares convexos são o tetraedro, o cubo, o octaedro, o dodecaedro e o icosaedro. Em cada um as faces são polígonos regulares congruentes e os vértices têm a mesma configuração.

Em um cilindro circular reto, a lateral se abre em retângulo e as bases são discos. A lateral de um cone circular reto se abre num setor de disco. A superfície esférica não pode ser achatada inteira sem deformação, como se percebe ao tentar alisar a casca de uma laranja.

### Contagem sem dobrar o papel

Um prisma triangular tem duas bases de três lados e três faces de quatro lados. Somando as bordas, obtemos $2\cdot3+3\cdot4=18$. Cada aresta pertence a duas faces. Logo o prisma tem $9$ arestas. São ainda $5$ faces e $6$ vértices.

Seis quadrados iguais não formam automaticamente uma planificação de cubo. Com os seis em uma única tira reta, após quatro dobras as faces começam a se sobrepor.

## A relação de Euler

Conte no cubo os vértices $V=8$, as arestas $E=12$ e as faces $F=6$. O resultado $8-12+6=2$ também vale na pirâmide de base quadrada, com $5-8+5=2$.

Para todo poliedro convexo, $V-E+F=2$. Imagine retirar uma face e estender o restante da superfície em um desenho plano sem cruzamentos. A região exterior representa a face retirada. Se uma aresta separa duas regiões distintas, apague-a. As regiões se fundem e tanto $E$ quanto $F$ diminuem de uma unidade. A diferença permanece a mesma.

Enquanto houver um ciclo fechado é possível continuar. Sobrará uma rede ligada sem ciclos, chamada árvore, com apenas a região exterior. Numa árvore com mais de um vértice, a extremidade de um caminho de comprimento máximo tem só uma aresta incidente. Retire essa ponta e sua aresta. Desta vez $V$ e $E$ diminuem juntos. Ao fim, há um vértice e uma região, resultando em $1-0+1=2$. A justificativa depende da forma da superfície. Não aplique essa contagem automaticamente a poliedros com túneis.

## Sólidos obtidos por rotação

Gire uma região retangular de lados $3$ e $5$ em torno do lado de comprimento $5$. Em cada altura, um segmento de comprimento $3$ varre um disco de raio $3$. Obtém-se um cilindro de altura $5$. Girar o mesmo retângulo em torno do outro lado produz um cilindro diferente.

Ao girar um triângulo retângulo em torno de um cateto, os raios dos discos diminuem até zero, formando um cone. Girar um semidisco em torno de seu diâmetro gera uma esfera maciça. A distinção entre a região e seu contorno importa. Girando apenas o arco semicircular, obtemos a superfície da esfera.

### Por que a lista de poliedros regulares é tão curta?

Três quadrados que se encontram num canto do cubo somam $270^\circ$. Um quarto quadrado completaria $360^\circ$ e os quatro ficariam planos. Em cada vértice de um poliedro convexo, a soma dos ângulos das faces deve ficar abaixo de uma volta. Precisamos ainda de pelo menos três faces para formar um canto.

Com triângulos equiláteros, cada um contribui com $60^\circ$. Cabem três, quatro ou cinco em torno de um vértice. São as configurações do tetraedro, do octaedro e do icosaedro. Com quadrados, só cabem três. Com pentágonos regulares, cada ângulo mede $108^\circ$ e três somam $324^\circ$. É o caso do dodecaedro. A partir do hexágono regular cada ângulo mede pelo menos $120^\circ$, o que elimina os polígonos restantes.

A contagem restringe as possibilidades. Podemos conferir uma delas por Euler. Com três pentágonos em cada vértice, contar pontas das faces dá $5F=3V$. Contar suas bordas dá $5F=2E$. Substituindo em $V-E+F=2$, resulta $5F/3-5F/2+F=2$, isto é, $F/6=2$. São doze faces.

### Contar as diagonais de um prisma

Um segmento entre dois vértices que não pertencem a uma mesma face é uma diagonal do sólido. Num prisma pentagonal, escolha um vértice da base inferior. Não podemos ligá-lo a nenhum outro da própria base para formar uma diagonal do sólido. Dos cinco vértices superiores, o que fica na mesma aresta lateral e os dois vizinhos desse vértice compartilham faces com o escolhido. Sobram dois.

Como há cinco escolhas para a ponta inferior, temos $5\cdot2=10$ diagonais do sólido. Cada uma foi contada uma única vez, sempre de baixo para cima. Para bases de $n$ lados obtemos $n(n-3)$. O prisma triangular, por exemplo, não tem diagonais do sólido, embora tenha diagonais nas faces laterais.

:::tente
Quantos vértices e arestas tem esse dodecaedro?
:::resposta
As doze faces dão $60$ ocorrências de pontas e $60$ de bordas. Cada vértice aparece três vezes e cada aresta, duas. Logo $V=20$ e $E=30$.
:::
