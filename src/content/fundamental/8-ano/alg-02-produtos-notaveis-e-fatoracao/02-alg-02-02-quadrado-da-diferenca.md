---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-02
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Quadrado da diferença
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: O sinal da parcela mista quando se eleva uma diferença ao quadrado.
status: ready
goals:
  - Justificar o sinal positivo do último termo
  - Reconhecer a diferença entre o quadrado de uma diferença e a diferença de quadrados
prerequisites:
tags:
  - alg-02-02
canonicalIds:
  - ALG.02.02
---
De um quadrado de lado $20$ retire uma faixa de largura $2$ de cada um de dois lados adjacentes. Se descontar $40+40$ da área, o canto comum de área $4$ terá sido subtraído duas vezes. A área restante é $400-80+4=324$.

Em geral, $(a-b)^2=(a-b)(a-b)$. A multiplicação dá $a^2-ab-ba+b^2$, pois $(-b)(-b)=b^2$. Logo $(a-b)^2=a^2-2ab+b^2$, independentemente da ordem entre $a$ e $b$.

## O canto retirado duas vezes

Para desenvolver $(5-3x)^2$, escreva o quadrado de $5$, subtraia duas vezes o produto de $5$ por $3x$ e some $(3x)^2$. O resultado é $25-30x+9x^2$.

Trocar a ordem da diferença troca o sinal da base, mas preserva seu quadrado. Já $5^2-7^2$ é negativo e não pode ser o quadrado real de $5-7$.

## Onde deve ficar o sinal negativo

Para calcular $98^2$, retire 2 de 100. A primeira aproximação, $100^2-2\cdot100\cdot2=9600$, ainda desconta o canto comum duas vezes. Devolvendo as quatro unidades de área, obtemos $9604$. Podemos conferir por um caminho diferente, pois $98\cdot100-98\cdot2=9800-196$.

Quando uma das parcelas já traz um sinal, escreva primeiro a base inteira. Se $a=4$ e $b=-3$, a diferença vale $4-(-3)=7$. Aplicando a identidade, o termo central fica positivo porque $-2\cdot4\cdot(-3)=24$. O resultado é $16+24+9=49$. Não há motivo para trocar o sinal do último termo.

## Qual é o maior produto?

Dois números reais têm soma 10. O par $(3,7)$ dá produto 21, o par $(4,6)$ dá 24 e o par $(5,5)$ dá 25. Podemos garantir que nenhum outro par dá mais?

Como o quadrado de um real é não negativo, $(a-b)^2\ge0$. A expansão dá $a^2+b^2\ge2ab$. Somando $2ab$ aos dois membros, obtemos $(a+b)^2\ge4ab$. Portanto, quando $a+b=10$, o produto $ab$ não ultrapassa $100/4=25$. A igualdade ocorre precisamente quando o quadrado de partida é zero, isto é, quando $a=b$.

:::tente
Uma folha quadrada perde 1 cm de lado e 15 cm² de área. Qual era a medida inicial do lado?
:::resposta
Se o lado media $a$ cm, a perda de área foi $a^2-(a-1)^2=2a-1$. De $2a-1=15$ segue $a=8$. De fato, o quadrado passou de 64 para 49 cm².
:::
