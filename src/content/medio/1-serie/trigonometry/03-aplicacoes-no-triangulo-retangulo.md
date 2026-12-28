---
id: trigonometry-applications
topicId: trigonometry
title: Aplicações no Triângulo Retângulo
difficulty: Difícil
estimatedMinutes: 12
order: 3
summary: Escolher razões trigonométricas e resolver triângulos oblíquos por projeção.
status: ready
goals:
  - Escolher razões trigonométricas e resolver triângulos oblíquos por projeção
prerequisites:
tags:
canonicalIds:
  - TRI.01.04
  - TRI.01.05
  - TRI.01.06
  - TRI.01.07
---
## Aplicações no Triângulo Retângulo

Uma rampa sobe $3$ m em $4$ m horizontais. A tangente da inclinação é $3/4$. Já o seno é $3/5$, pois o comprimento inclinado vem de $\sqrt{3^2+4^2}=5$. Antes de escolher a razão, indique no desenho quais distâncias foram dadas.

Num triângulo qualquer, sejam $a,b,c$ os lados opostos a $A,B,C$. Coloque $A$ na origem e $B=(c,0)$. O terceiro vértice é $(b\cos A,b\sin A)$, tomando-o acima da base. Por Pitágoras, $a^2=(c-b\cos A)^2+(b\sin A)^2$. Como $\cos^2 A+\sin^2 A=1$, vem a **lei dos cossenos**, $a^2=b^2+c^2-2bc\cos A$. Para ângulo obtuso o cosseno é negativo, pois a projeção fica atrás de $A$.

A altura sobre $AB$ é $b\sin A=a\sin B$. Dividindo pelos senos positivos, obtemos $a/\sin A=b/\sin B$. Repetindo por outra base, ambas as razões são iguais a $c/\sin C$. É a **lei dos senos**.

### Duas direções a partir do mesmo ponto

Duas trilhas retilíneas de comprimentos $5$ e $8$ partem de um ponto formando $60^\circ$. Pela lei dos cossenos, a distância $d$ entre os finais satisfaz $d^2=25+64-2\cdot5\cdot8\cdot(1/2)=49$. Portanto $d=7$.

Conhecer o seno de um ângulo pode deixar duas escolhas. Tanto $30^\circ$ como $150^\circ$ têm seno $1/2$. Confira se o ângulo procurado é agudo ou obtuso.
