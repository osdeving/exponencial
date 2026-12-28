---
id: systems-problems
topicId: linear-systems
title: Problemas com Sistemas
difficulty: Difícil
estimatedMinutes: 20
order: 3
summary: Como extrair duas condições independentes e interpretar o resultado.
status: ready
goals:
  - Montar sistemas por texto
  - Interpretar solução
  - Comparar métodos
prerequisites:
tags:
canonicalIds:
  - ALG.05.07
---
Uma caixa contém 11 peças, umas de 2 g e outras de 5 g. O conteúdo pesa 37 g. Se $x$ e $y$ contam, respectivamente, as leves e as pesadas, as duas contagens dão $x+y=11$ e $2x+5y=37$. O primeiro total é de peças e o segundo, de gramas.

## Substituição ou eliminação

Por substituição, $x=11-y$ leva a $22-2y+5y=37$. Assim $3y=15$, $y=5$ e $x=6$.

Por eliminação, subtraia o dobro da primeira equação da segunda. Sobram os mesmos $3y=15$. Isso equivale a pesar as peças como se todas fossem leves e atribuir a cada pesada os $3$ g excedentes.

Se o peso fosse $38$ g, obteríamos $y=16/3$. O sistema ainda teria solução real, mas não existiria tal caixa de peças inteiras.

## Quando as incógnitas são preços

Uma papelaria cobrou 19 reais por dois cadernos e três canetas. Em outra compra, pelos mesmos preços unitários, três cadernos e duas canetas custaram 21 reais. Denote os preços de um caderno e de uma caneta por $c$ e $p$, em reais.

$$
\begin{aligned}
2c+3p&=19,\\
3c+2p&=21.
\end{aligned}
$$

Da primeira para a segunda compra, uma caneta foi substituída por um caderno. O aumento de 2 reais é exatamente a diferença entre os dois preços. Subtrair a primeira equação da segunda traduz essa observação em $c-p=2$.

Logo, $c=p+2$. Ao substituir na primeira igualdade, obtemos $2(p+2)+3p=19$, ou seja, $5p=15$. Cada caneta custa 3 reais e cada caderno custa 5. Na segunda compra, os cadernos custam 15 no total e as canetas 6. O total confere.

A interpretação das letras mudou de um problema para o outro. Preços podem ter centavos, enquanto uma contagem de peças não admite frações.

:::tente
Saber que quatro cadernos e seis canetas custam 38 reais acrescentaria informação à primeira compra?
:::resposta
Não. Essa compra é o dobro exato da primeira em quantidades e preço. Por exemplo, $c=2$ e $p=5$ também dariam 19 e 38 reais. A compra de 21 reais é que distingue as possibilidades.
:::
