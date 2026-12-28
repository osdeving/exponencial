---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-03
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Equações e inequações modulares
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Equações e desigualdades que descrevem distâncias na reta.
status: ready
goals:
  - Decompor uma condição de distância em desigualdades
  - Distinguir o intervalo interior das duas regiões exteriores
prerequisites:
tags:
  - fun-04-03
canonicalIds:
  - FUN.04.03
---
Para $r>0$, a igualdade $|x-a|=r$ situa $x$ num dos extremos $a-r,a+r$. A desigualdade $|x-a|<r$ coloca $x$ entre ambos. Se $|x-a|>r$, fica à esquerda do primeiro ou à direita do segundo. Trocar a desigualdade estrita por uma não estrita inclui as extremidades.

## Entre dois extremos ou fora deles

Resolva $|2x-6|\le4$. A distância à origem é no máximo quatro, logo $-4\le2x-6\le4$. Some seis aos três termos e divida por dois. Chegamos a $1\le x\le5$.

A condição complementar $|2x-6|>4$ aceita $x<1$ ou $x>5$. Nenhum número satisfaz essas duas desigualdades exteriores ao mesmo tempo.

Antes de abrir os casos, olhe o segundo membro. Se for negativo, a igualdade é impossível. Para $|x-a|=0$, as duas extremidades coincidem em $a$.

## Quando o segundo membro também depende de $x$

Considere $|2x-1|=x-2$. Se alguém apenas trocar o sinal do primeiro membro de duas maneiras, encontrará candidatos que resolvem equações diferentes da proposta. O segundo membro deve ser não negativo, de modo que $x\ge2$. Em toda essa região, $2x-1$ é positivo. Resta resolver $2x-1=x-2$, o que dá $x=-1$, fora da região permitida. A equação não tem solução.

Troque a igualdade por $|2x-1|\le x+2$. Aqui procuramos entradas para as quais $2x-1$ fique entre $-(x+2)$ e $x+2$. Exigimos simultaneamente

$$
-x-2\le2x-1\quad\text{e}\quad 2x-1\le x+2.
$$

Da primeira condição vem $-1\le3x$. Da segunda, $x\le3$. A interseção é $[-1/3,3]$. Em todos esses pontos $x+2$ é de fato positivo. O teste das extremidades também confirma que a igualdade é atingida nos dois casos.

Se a desigualdade fosse $|2x-1|>x+2$, todo $x<-2$ serviria de imediato, porque qualquer módulo supera um número negativo.

Um caso limite ilustra a diferença. A condição $|x|\ge0$ vale para todo real, enquanto $|x|>0$ exclui exatamente a origem.

:::tente
Resolva $|x-4|=x$ pensando em distâncias.
:::resposta
Uma solução precisa ter $x\ge0$. Nesse caso $x$ é a distância à origem. O único ponto equidistante de $0$ e $4$ é o ponto médio $2$. De fato, $|2-4|=2$.
:::
