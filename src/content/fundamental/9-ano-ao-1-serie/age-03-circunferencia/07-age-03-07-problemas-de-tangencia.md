---
id: age-03-circunferencia-age-03-07
topicId: age-03-circunferencia
title: Problemas de tangência
difficulty: Médio
estimatedMinutes: 15
order: 7
summary: Obter uma reta tangente sem dividir por um coeficiente angular.
status: ready
goals:
  - Obter uma reta tangente sem dividir por um coeficiente angular
prerequisites:
tags:
  - age-03-07
canonicalIds:
  - AGE.03.07
---
## Problemas de tangência

No ponto de contato $T=(u,v)$, a tangente é perpendicular ao raio que vem do centro $C=(a,b)$. Para um ponto $P=(x,y)$ dessa reta, Pitágoras dá $CP^2=CT^2+TP^2$.

Expanda $x-a=(x-u)+(u-a)$ e faça o mesmo em $y$. Os termos quadrados se cancelam e sobram os produtos cruzados. Divida por dois para obter $(u-a)(x-u)+(v-b)(y-v)=0$.

### Contato num ponto conhecido

Em $x^2+y^2=25$, o ponto $(3,4)$ pertence à borda, pois $9+16=25$. A reta procurada satisfaz $3(x-3)+4(y-4)=0$, isto é, $3x+4y=25$.

Confira primeiro se $T$ está na circunferência. Um ponto interior não pode ser ponto de tangência.

### Quando só conhecemos um ponto exterior

Da posição $P=(5,0)$, trace as tangentes à circunferência $x^2+y^2=9$. Agora o ponto de contato $T=(u,v)$ é a incógnita. Uma condição vem da própria borda, $u^2+v^2=9$. Outra vem da exigência de que $P$ pertença à tangente em $T$.

Usando a expressão deduzida acima, obtemos $u(5-u)+v(0-v)=0$. Agrupe os quadrados e observe que $5u=u^2+v^2=9$. Logo, $u=9/5$. A primeira condição dá $v^2=9-81/25=144/25$. Os dois sinais de $v$ fornecem os contatos $(9/5,12/5)$ e $(9/5,-12/5)$.

Para escrever as retas, basta usar $ux+vy=9$, forma que resulta de expandir a condição de perpendicularidade e substituir $u^2+v^2$ por $9$. Simplificando, encontramos $3x+4y=15$ e $3x-4y=15$. Ambas passam por $P$. A distância da origem a cada reta é $15/\sqrt{9+16}=3$, justamente o raio, o que confirma a tangência.

### A tangente vertical

Na mesma circunferência de raio $3$, escolha o contato $T=(3,0)$. A condição passa a ser $3(x-3)+0(y-0)=0$, o que dá $x=3$. Nessa reta, só o ponto com $y=0$ satisfaz $x^2+y^2=9$. A dedução pela perpendicularidade funciona até quando seria impossível escrever a tangente na forma $y=mx+n$.

A diferença entre os casos depende de onde partem as tangentes. Um ponto exterior admite duas. Um ponto da borda determina apenas a perpendicular ao próprio raio. Pelo interior, qualquer reta atravessa a circunferência de um lado e do outro, pois sua distância ao centro é menor que o raio.

:::tente
Quanto mede cada trecho que vai de $P$ até o respectivo contato?
:::resposta
O triângulo formado pelo centro, o contato e $P$ é retângulo no contato. Pelo teorema de Pitágoras, $PT^2=5^2-3^2=16$, logo ambos medem $4$.
:::
