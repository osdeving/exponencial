---
id: geometry-perimeter
topicId: geometry-basics
title: Perímetros e Polígonos
difficulty: Fácil
estimatedMinutes: 20
order: 1
summary: Distingue contorno e área com figuras simples.
status: ready
goals:
  - Somar lados de figuras
  - Distinguir área de perímetro
prerequisites:
tags:
canonicalIds:
  - GEO.03.01
  - GEO.03.03
  - GEO.03.08
  - GEO.08.05
  - GEO.08.06
---
## Quanto barbante fecha o contorno?

Faça um quadrado com quatro palitos de 4 cm. Passe um barbante ao redor, sem sobrepor as pontas. Ao esticá-lo, você terá $4+4+4+4=16$ cm.

O **perímetro** de um polígono é o comprimento de seu contorno. Escolha um vértice de partida e percorra a borda até voltar ao início. Cada lado entra uma vez na soma. Uma diagonal liga vértices não consecutivos e fica de fora dessa conta.

Se um retângulo mede $a$ por $b$, a volta passa pelos lados na ordem $a,b,a,b$. A soma é $a+b+a+b=2(a+b)$. No quadrado, os quatro comprimentos são iguais e a expressão se reduz a $4a$.

### O mesmo barbante, duas áreas

Reorganize os 16 cm de barbante num retângulo de 6 cm por 2 cm. A volta continua medindo $6+2+6+2=16$ cm.

Para medir a **área**, cubra a região interna com quadradinhos de 1 cm de lado. No quadrado original cabiam quatro filas de quatro, ou 16 cm². No retângulo há duas filas de seis, ou 12 cm². A diferença de 4 cm² mostra por que só o comprimento da cerca não determina o tamanho do terreno.

### Uma borda recortada

Recorte do canto de uma folha de 8 cm por 5 cm um quadradinho de 2 cm de lado. A área perde 4 cm². E a volta? Saem dois trechos de 2 cm da borda antiga, mas entram dois de 2 cm na nova. O perímetro permanece $2(8+5)=26$ cm. Se o recorte fosse no meio de um lado, a conta mudaria.

## A unidade de área

Um piso retangular mede $5$ m por $3$ m. Se cada ladrilho mede $1$ m de lado, temos três fileiras de cinco ladrilhos. A região ocupa $15$ quadrados de um metro de lado, isto é, $15\,\text{m}^2$. O contorno mede $2(5+3)=16$ m.

A contagem também explica o produto para lados fracionários. Num retângulo de $2{,}5$ m por $1{,}5$ m cabem cinco colunas e três fileiras de quadrados de meio metro. Cada um ocupa a quarta parte do metro quadrado. A área é $15/4=3{,}75\,\text{m}^2$, o mesmo que $2{,}5\cdot1{,}5$.

Em geral, se os lados medem $b$ e $h$ na mesma unidade, a área é $bh$. Pode-se usar uma malha tão fina quanto necessário para aproximar as medidas. No quadrado os dois lados medem $s$, portanto a área é $s^2$. Duplicar o lado duplica tanto a quantidade de fileiras como a de colunas. A área quadruplica.

### O portão que falta na conta

Um jardim retangular tem 8 m de largura. A cerca de 50 m cobre toda a borda, exceto uma abertura de 2 m para o portão. O perímetro geométrico inclui a abertura. Portanto é de $50+2=52$ m. As duas larguras consomem $2\cdot8=16$ m. Sobram 36 m para os dois comprimentos iguais, cada um com 18 m.

O caminho de volta confere a interpretação. O contorno mede $18+8+18+8=52$ m. Retirando o espaço do portão, são usados os 50 m de cerca disponíveis.

:::tente
Se um dos lados de 18 m já for ocupado por um muro completo e o portão ficar no lado oposto, quanta cerca é necessária?
:::resposta
Restam $52-18-2=32$ m. Também podemos somar só o que será cercado, obtendo $8+16+8=32$ m.
:::
