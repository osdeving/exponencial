---
id: age-03-circunferencia-age-03-07
topicId: age-03-circunferencia
title: Problemas de tangência
difficulty: Médio
estimatedMinutes: 12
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
