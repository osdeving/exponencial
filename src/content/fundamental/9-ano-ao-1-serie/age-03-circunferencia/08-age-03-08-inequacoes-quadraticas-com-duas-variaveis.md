---
id: age-03-circunferencia-age-03-08
topicId: age-03-circunferencia
title: Inequações quadráticas com duas variáveis
difficulty: Médio
estimatedMinutes: 15
order: 8
summary: Descrever regiões circulares por desigualdades e decidir quais bordas pertencem à solução.
status: ready
goals:
  - Descrever regiões circulares por desigualdades e decidir quais bordas pertencem à solução
prerequisites:
tags:
  - age-03-08
  - intermediario
  - avancado
canonicalIds:
  - AGE.03.08
---
## Inequações quadráticas com duas variáveis

A equação $x^2+y^2=9$ impõe distância $3$ à origem. Substituir a igualdade por $\le$ inclui o interior e preserva a borda. Com $>$ ficam só os pontos externos. A ordem se conserva ao comparar quadrados de distâncias, pois elas são não negativas.

Quando há termos lineares, complete os quadrados e aplique o mesmo raciocínio ao centro deslocado.

### Entre duas bordas

Resolva $1<x^2-4x+4+y^2\le16$. O termo central é $(x-2)^2+y^2$. A distância a $(2,0)$ deve ser maior que $1$ e no máximo $4$. A região é uma coroa sem a borda interna e com a externa.

Ao multiplicar por um número negativo, inverta a desigualdade. Por exemplo, $9-x^2-y^2>0$ descreve o interior, pois equivale a $x^2+y^2<9$.

### Ler uma região por cortes verticais

Para desenhar $x^2+y^2\le 4x$, passe $4x$ para a esquerda e acrescente $4$ aos dois membros. A condição fica $(x-2)^2+y^2\le4$. O disco tem centro $(2,0)$ e raio $2$. A origem pertence à sua borda.

Imagine agora um programa que percorre o desenho coluna por coluna. Em cada coluna o valor de $x$ fica fixo. Para $x=1$, a condição sobre a altura é $1+y^2\le4$, ou seja, $-\sqrt3\le y\le\sqrt3$. Em $x=2$, a coluna vai de $-2$ até $2$. Já em $x=4$ sobra um único ponto, pois $y^2\le0$ força $y=0$.

Em geral, $y^2\le4-(x-2)^2$ só admite solução quando o segundo membro é não negativo. Isso limita as colunas a $0\le x\le4$. Dentro desse intervalo, a raiz quadrada do segundo membro fornece o limite superior e seu oposto fornece o inferior. Escrever só $y\le\sqrt{4-(x-2)^2}$ incluiria pontos arbitrariamente baixos.

Uma inequação de segundo grau pode também descrever uma região ilimitada. Em $y\ge x^2$, a coluna $x=-2$ começa em $y=4$ e segue indefinidamente para cima. Cada coluna tem uma altura mínima, sem altura máxima. A fronteira aqui é uma parábola.

:::tente
Ao disco $x^2+y^2\le 4x$, acrescente a condição $y>x-2$. Que parte da coluna $x=2$ permanece?
:::resposta
O disco permite $-2\le y\le2$ e a nova condição exige $y>0$. Resta $0<y\le2$. O ponto da reta foi excluído e o da circunferência ficou.
:::
