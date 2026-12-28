---
id: set-03-relacoes-e-correspondencias-set-03-03
topicId: set-03-relacoes-e-correspondencias
title: Domínio, contradomínio e imagem
difficulty: Médio
estimatedMinutes: 17
order: 3
summary: Distinguir os valores de saída admitidos dos efetivamente atingidos.
status: ready
goals:
  - Distinguir os valores de saída admitidos dos efetivamente atingidos
prerequisites:
tags:
  - set-03-03
  - ponte
canonicalIds:
  - SET.03.03
---
# Domínio, contradomínio e imagem

Uma função $f:A\to B$ atribui a cada entrada do domínio $A$ exatamente uma saída no contradomínio $B$. A imagem $f(A)$ é o conjunto das saídas obtidas. Necessariamente $f(A)\subseteq B$.

A função é sobrejetora se essa inclusão é igualdade e injetora se entradas distintas sempre têm saídas distintas.

## Exemplo resolvido

Para $f:\{-2,-1,0,1,2\}\to\{0,1,2,3,4\}$ com $f(x)=x^2$, obtemos na ordem $4,1,0,1,4$. A imagem é $\{0,1,4\}$. O 3 é saída admitida, mas nunca produzida.

Restringir o contradomínio à imagem torna a função sobrejetora. Continuam, porém, as coincidências de $-2$ com 2 e de $-1$ com 1.

## O que se perde ao guardar só a saída

Se o programa devolveu 4 no exemplo dos quadrados, podemos reconstruir o valor enviado? A lista dos candidatos é $\{-2,2\}$. Chamamos essa lista, como conjunto, de **pré-imagem** de $\{4\}$. A pré-imagem de $\{0\}$ é $\{0\}$ e a de $\{3\}$ é vazia.

Para ter uma função inversa em todo o contradomínio precisamos que cada saída admitida tenha uma única entrada de origem. A existência dessa entrada é a sobrejetividade. A unicidade é garantida pela injetividade. Quando ambas valem, a função é **bijetora**. No exemplo, escolhendo domínio $\{0,1,2\}$ e contradomínio $\{0,1,4\}$, o quadrado passa a ter inversa. Basta ler a tabela de trás para a frente.

## Encontrar o domínio de uma expressão

Considere $g(x)=1/(x-2)$ com valores reais. Se nenhuma outra restrição foi imposta, procuramos o maior domínio real em que o cálculo faz sentido. O denominador se anula só em $x=2$. Excluímos exatamente esse valor.

A saída zero é impossível, pois $1/(x-2)=0$ implicaria $1=0$ ao multiplicar os lados por $x-2$. Para qualquer $y\ne0$, resolvemos $y=1/(x-2)$ e obtemos $x=2+1/y$. Essa entrada nunca é 2 e a substituição devolve $y$. Provamos que a imagem é o conjunto de todos os reais exceto zero.

:::tente
Qual é o maior domínio real de $h(x)=\sqrt{x-2}$? Encontre também a imagem e, para cada saída admitida, uma entrada que a produza.
:::resposta
Exigimos $x-2\ge0$, portanto $x\in[2,\infty)$. A raiz quadrada é não negativa. Para $y\ge0$, tome $x=y^2+2$. Essa entrada pertence ao domínio e $\sqrt{y^2}=y$ nesse caso. Assim a imagem é $[0,\infty)$.
:::
