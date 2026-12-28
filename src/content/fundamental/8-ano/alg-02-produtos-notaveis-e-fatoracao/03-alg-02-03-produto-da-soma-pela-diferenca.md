---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-03
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Produto da soma pela diferença
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Produtos de dois números à mesma distância de um valor central.
status: ready
goals:
  - Identificar termos cruzados que se anulam
  - Calcular um produto usando a média dos fatores
prerequisites:
tags:
  - alg-02-03
canonicalIds:
  - ALG.02.03
---
Os fatores $47$ e $53$ diferem de $50$ em três unidades, para menos e para mais. Distribuindo em $(50-3)(50+3)$, os termos $150$ e $-150$ se anulam. Resta $2500-9=2491$.

Para quaisquer reais $a,b$, a comutatividade da multiplicação dá $ba=ab$. Assim,

$$
(a+b)(a-b)=a^2-ab+ba-b^2=a^2-b^2.
$$

## Multiplicar usando o ponto médio

Em $24\cdot36$, a média é $(24+36)/2=30$ e a distância de cada fator à média é $6$. Logo $24\cdot36=30^2-6^2=864$. O método vale inclusive quando a média é fracionária.

Em $(x+2)(x-3)$ os termos cruzados são $2x$ e $-3x$. Fica $x^2-x-6$. Ter sinais contrários não basta para que as parcelas se anulem.

## Como encontrar a soma e a diferença escondidas

Por que tomamos a média? Se dois fatores são $u=a+b$ e $v=a-b$, ao somá-los desaparece $b$ e obtemos $u+v=2a$. Ao subtraí-los desaparece $a$ e obtemos $u-v=2b$. Logo, basta escolher

$$
a=\frac{u+v}{2},\qquad b=\frac{u-v}{2}.
$$

Quando $u<v$, a segunda escolha é negativa. Isso só troca a posição dos fatores e preserva o produto. Para $u=41$ e $v=39$, a escolha $a=40$ e $b=1$ produz $1599$ por uma única subtração.

Se os fatores forem $(x+7)$ e $(x+3)$, ambos excedem $x$. Ainda assim, ficam a duas unidades da expressão $x+5$. Designando esse centro por $A$, temos

$$
(x+7)(x+3)=(A+2)(A-2)=A^2-4.
$$

Voltando a $x$ e abrindo o quadrado, resulta $x^2+10x+21$.

## Um uso com raízes

Multiplicar $\sqrt5+2$ por $\sqrt5-2$ dá $5-4=1$. Cada um desses números é, portanto, o inverso multiplicativo do outro. Para $\sqrt7+2$, o produto com $\sqrt7-2$ vale 3. Nesse caso o inverso é $(\sqrt7-2)/3$. O divisor 3 vem exatamente do valor do produto.

:::tente
Em $(3x+4)(4-3x)$, qual termo deve ser usado como $a$ na identidade $(a+b)(a-b)$? Confira no caso $x=0$.
:::resposta
A parcela que conserva o sinal é 4. Escreva $(4+3x)(4-3x)=16-9x^2$. Com $x=0$ isso dá 16, como o produto original. Tomar $3x$ como parcela fixa teria invertido o sinal da resposta.
:::
