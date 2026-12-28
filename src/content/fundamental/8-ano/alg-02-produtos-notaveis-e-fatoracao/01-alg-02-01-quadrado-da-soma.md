---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-01
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Quadrado da soma
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: As duas parcelas cruzadas na área de um quadrado.
status: ready
goals:
  - Contar as duas áreas de termos mistos
  - Obter a expansão pela distributividade
prerequisites:
tags:
  - alg-02-01
canonicalIds:
  - ALG.02.01
---
Um quadrado de lado $10$ passa a ter lado $13$. À direita do antigo quadrado cabe uma faixa de $10$ por $3$. Acima dele cabe outra faixa igual. Ainda falta o canto de $3$ por $3$. Assim, $13^2=100+30+30+9=169$.

Para números reais quaisquer, inclusive negativos, a distributividade fornece a mesma contagem. De $(a+b)(a+b)$ obtemos $a^2+ab+ba+b^2$. Os produtos do meio são iguais, donde

$$

(a+b)^2=a^2+2ab+b^2.

$$

## Quanto cresce a área

Se um lado mede $2x+3$, o primeiro quadrado é $(2x)^2=4x^2$. Cada faixa tem área $6x$ e o canto mede $9$. A soma dá $4x^2+12x+9$.

Escrever $a^2+b^2$ dá o valor certo somente se $2ab=0$, isto é, se uma das parcelas for nula. Por isso testar a regra apenas em $0+5$ não detecta o erro.
