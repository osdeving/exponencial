---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-08
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Trinômio quadrado perfeito
difficulty: Médio
estimatedMinutes: 12
order: 8
summary: Como reconhecer o quadrado de um binômio pelo termo misto.
status: ready
goals:
  - Comparar o termo misto com o dobro do produto das bases
  - Completar o quadrado e determinar um mínimo
prerequisites:
tags:
  - alg-02-08
canonicalIds:
  - ALG.02.08
---
Em $9x^2-12x+4$, os extremos são os quadrados de $3x$ e $2$. Seu dobro produto é $12x$. Com o sinal negativo, reconhecemos $(3x-2)^2$ ao ler de trás para a frente a identidade do quadrado da diferença.

## O que falta para formar um quadrado

Tente escrever $x^2+10x+c=(x+t)^2$ para todo $x$. Expandir o segundo membro dá $x^2+2tx+t^2$. A igualdade dos coeficientes exige $2t=10$, logo $t=5$ e $c=25$. Isso também permite escrever $x^2+10x+7=(x+5)^2-18$.

Em $x^2+8x+9$ os extremos são quadrados, mas o dobro produto é $6x$. O trinômio não é o quadrado de um binômio real de primeiro grau.

## Identificar o termo central

Um trinômio tem três parcelas não nulas depois da redução de termos semelhantes. Para reconhecer um quadrado, podemos começar pela pergunta inversa. Se o primeiro e o último termos de $16x^2+bx+25$ vieram de um quadrado, quais poderiam ser as parcelas do binômio?

Como $16x^2=(4x)^2$ e $25=5^2$, só falta combinar os sinais. Os sinais iguais produzem $2\cdot4x\cdot5=40x$ no termo central. Os sinais contrários produzem $-40x$. Assim, $b$ só pode ser 40 ou $-40$. Tanto $(4x-5)^2$ como $(5-4x)^2$ servem para a segunda escolha.

## Usar o quadrado mesmo quando falta uma parcela

Queremos saber se $x^2-6x+11$ pode ser zero. Para formar o quadrado com os dois primeiros termos, metade do coeficiente de $x$ dá $-3$ e o quadrado dessa metade dá 9. Separemos 11 em $9+2$.

$$
x^2-6x+11=(x^2-6x+9)+2=(x-3)^2+2.
$$

O quadrado é não negativo para todo real. Portanto o valor da expressão é pelo menos 2, atingido em $x=3$. Se trocássemos a constante 11 por 8, obteríamos $(x-3)^2-1$. Agora o zero seria possível, pois $x-3$ pode valer 1 ou $-1$. As soluções seriam 4 e 2.

:::tente
Qual constante deve substituir $c$ para que $4x^2-20x+c$ seja o quadrado de um binômio? Por que não basta tomar a metade de 20 e elevá-la ao quadrado?
:::resposta
Escolhendo $2x$ como primeira parcela e $k$ como segunda, o dobro do produto precisa dar $-20x$. Logo $4kx=-20x$ para todo $x$, de onde $k=-5$ e $c=25$. A regra de tomar metade diretamente vale quando o coeficiente de $x^2$ já é 1.
:::
