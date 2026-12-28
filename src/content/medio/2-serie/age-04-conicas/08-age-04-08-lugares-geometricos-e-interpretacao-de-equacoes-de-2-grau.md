---
id: age-04-conicas-age-04-08
topicId: age-04-conicas
title: Lugares geométricos e interpretação de equações de 2º grau
difficulty: Médio
estimatedMinutes: 15
order: 8
summary: Traduzir uma condição geométrica em equação e verificar a recíproca.
status: ready
goals:
  - Traduzir uma condição geométrica em equação e verificar a recíproca
prerequisites:
tags:
  - age-04-08
canonicalIds:
  - AGE.04.08
---
## Lugares geométricos e interpretação de equações de 2º grau

Uma equação em $x,y$ define o conjunto dos pares reais que a satisfazem. Para obter o lugar geométrico de uma condição, cada transformação deve preservar as soluções. Se uma passagem puder introduzir pontos, teste-os na condição inicial.

No caso de duas distâncias, a igualdade $d_1=kd_2$ com $k>0$ equivale a $d_1^2=k^2d_2^2$, pois ambos os lados da condição inicial são não negativos.

### Duas vezes mais longe

Procure os pontos cuja distância a $(0,0)$ é o dobro da distância a $(3,0)$. A equação é $x^2+y^2=4((x-3)^2+y^2)$. Expanda e divida por $3$ para obter $x^2-8x+y^2+12=0$. Completando o quadrado, $(x-4)^2+y^2=4$. Toda essa circunferência serve pela equivalência anterior.

Se a razão for $1$, os termos quadráticos se cancelam. O lugar passa a ser a reta $x=3/2$, mediatriz do segmento entre os pontos.

### Quando elevar ao quadrado aumenta a figura

Procure os pontos $P=(x,y)$ cuja distância à origem seja igual ao dobro da abscissa. A condição é $\sqrt{x^2+y^2}=2x$. A distância é sempre não negativa. Portanto, antes de tirar a raiz da equação, já sabemos que $x\ge0$.

Elevando ao quadrado, obtemos $x^2+y^2=4x^2$, isto é, $y^2=3x^2$. A diferença de quadrados dá $(y-\sqrt3x)(y+\sqrt3x)=0$. Vista isoladamente, essa última condição descreve duas retas inteiras que se cruzam na origem.

Escolha um ponto da metade esquerda, por exemplo $(-1,\sqrt3)$. A distância à origem vale $2$, enquanto o dobro da abscissa vale $-2$. Os quadrados coincidem, mas a igualdade pedida falha. Ao recolocar a restrição $x\ge0$, ficam duas semirretas com origem comum.

É preciso verificar também que todos os pontos conservados servem. Neles, $\sqrt{x^2+y^2}=\sqrt{4x^2}=2\lvert x\rvert$. Como $x\ge0$, isso vale exatamente $2x$. A prova de que encontramos o lugar geométrico termina quando justificamos esse retorno à condição original.

:::tente
E se a distância à origem tivesse de ser o dobro da distância ao eixo $y$?
:::resposta
A distância ao eixo é $\lvert x\rvert$. Com $\sqrt{x^2+y^2}=2\lvert x\rvert$, os dois membros são não negativos. As duas retas inteiras satisfazem a nova condição.
:::
