---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-04
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Cubo da soma
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: A origem dos coeficientes 1, 3, 3 e 1 no cubo de uma soma.
status: ready
goals:
  - Contar escolhas em três fatores
  - Usar os termos mistos para recuperar uma soma de cubos
prerequisites:
tags:
  - alg-02-04
  - opcional
canonicalIds:
  - ALG.02.04
---
Ao formar $(a+b)^3$, escolhemos uma parcela de cada um dos três fatores. Para obter $a^2b$, a única escolha de $b$ pode vir do primeiro, do segundo ou do terceiro fator. Há três escolhas também para $ab^2$. Para $a^3$ e $b^3$ há uma só escolha em cada caso.

$$

(a+b)^3=a^3+3a^2b+3ab^2+b^3.

$$

## Um cubo de lado onze

Em $(10+1)^3$, o cubo inicial vale $1000$. Seguem-se $3\cdot100\cdot1=300$, $3\cdot10\cdot1^2=30$ e $1$. Logo $11^3=1331$.

Somar apenas os dois cubos daria $1001$. A diferença entre as expressões é $3a^2b+3ab^2=3ab(a+b)$. Em particular, se $a=-b$, as expressões coincidem por acaso.
