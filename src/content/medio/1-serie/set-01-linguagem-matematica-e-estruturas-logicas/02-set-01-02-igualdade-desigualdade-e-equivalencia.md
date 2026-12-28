---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-02
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Igualdade, desigualdade e equivalência
difficulty: Médio
estimatedMinutes: 14
order: 2
summary: Distinguir igualdade de números e equivalência de condições.
status: ready
goals:
  - Distinguir igualdade de números e equivalência de condições
prerequisites:
tags:
  - set-01-02
canonicalIds:
  - SET.01.02
---
# Igualdade, desigualdade e equivalência

Em $3+4=7$ comparamos valores. Já $x+2=7\iff x=5$ relaciona duas condições. São equivalentes se têm exatamente as mesmas soluções no domínio escolhido.

Uma operação reversível nos dois membros preserva a igualdade nas duas direções. Para desigualdades é preciso saber como a operação altera a ordem.

## Exemplo resolvido

De $-2x<6$ obtemos $0<6+2x$, somando $2x$ aos dois lados. Subtraindo 6, vem $-6<2x$. Dividir ambos por 2 conserva a ordem, logo $-3<x$. Isso explica a inversão do sinal ao dividir por $-2$ diretamente.

Elevar ao quadrado pode perder informação. $x=3$ implica $x^2=9$, mas $-3$ satisfaz só a segunda igualdade.

## Ler a conta de trás para a frente

Para resolver $3(x-2)=12$, dividimos os dois lados por 3 e somamos 2. Cada transformação tem uma operação que a desfaz. Podemos registrar isso com setas nos dois sentidos.

$$
3(x-2)=12\iff x-2=4\iff x=6.
$$

A flecha para a direita mostra que qualquer solução inicial tem de valer 6. A volta mostra que 6 realmente serve. Se escrevêssemos $3(x-2)=12=4=6$, teríamos afirmado, entre outras coisas, que 12 é igual a 4. A igualdade liga valores, mesmo quando usada dentro de uma resolução longa.

Uma propriedade útil é a transitividade. Se $a=b$ e $b=c$, a substituição de $b$ por $a$ na segunda igualdade dá $a=c$. Para condições, a ideia se repete. Se a primeira e a segunda têm as mesmas soluções, e a segunda e a terceira também, o conjunto de soluções da primeira coincide com o da terceira.

## Quando uma passagem elimina uma resposta

Em $x^2=3x$, dividir por $x$ parece dar $x=3$. No entanto, $x=0$ satisfaz a igualdade inicial e torna a divisão impossível. Separe os casos. Se $x=0$, a conta dá $0=0$. Se $x\ne0$, a divisão dá $x=3$. Assim, sobre os reais, a condição equivalente é “$x=0$ ou $x=3$”.

:::tente
Em que domínio a passagem de $x^2<9$ a $x<3$ vale nos dois sentidos? Compare todos os reais com os reais não negativos.
:::resposta
No domínio dos reais, $-4<3$ e $(-4)^2=16$. A volta falha. Entre dois números não negativos, o maior tem o maior quadrado, pois $b^2-a^2=(b-a)(b+a)>0$ quando $b>a\ge0$. Nesse domínio, as duas condições são equivalentes.
:::
