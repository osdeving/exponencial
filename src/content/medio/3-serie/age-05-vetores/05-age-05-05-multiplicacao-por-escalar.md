---
id: age-05-vetores-age-05-05
topicId: age-05-vetores
title: Multiplicação por escalar
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Prever o efeito de um fator real no comprimento e no sentido de uma seta.
status: ready
goals:
  - Prever o efeito de um fator real no comprimento e no sentido de uma seta
prerequisites:
tags:
  - age-05-05
canonicalIds:
  - AGE.05.05
---
## Multiplicação por escalar

Se $v=(a,b)$ e $k$ é um número real, definimos $kv=(ka,kb)$. Para $k$ inteiro positivo, a regra coincide com somar $v$ a si mesmo $k$ vezes. Para $k=1/2$, fornece o deslocamento até o ponto médio.

Pelo cálculo do comprimento, $\lVert kv\rVert=\sqrt{k^2(a^2+b^2)}=\lvert k\rvert\lVert v\rVert$. Com $v\ne0$, um fator positivo conserva o sentido, um negativo o inverte e o fator zero anula a seta.

### Um ponto no segmento

Se $A=(2,4)$ e $B=(10,0)$, o deslocamento total é $(8,-4)$. Para avançar três quartos do caminho, multiplique por $3/4$, obtendo $(6,-3)$. Somando a origem, chegamos a $(8,1)$.

O vetor $(6,-3)$ indicava quanto andar. Só seria o ponto de chegada se a caminhada começasse na origem das coordenadas.
