---
id: cal-01-limites-e-continuidade-cal-01-01
topicId: cal-01-limites-e-continuidade
title: Ideia intuitiva de limite
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Separar o comportamento perto de um ponto do valor nesse ponto.
status: ready
goals:
  - Separar o comportamento perto de um ponto do valor nesse ponto
prerequisites:
tags:
  - cal-01-01
canonicalIds:
  - CAL.01.01
---
## Até onde podemos aproximar a saída?

Uma máquina recebe $x$, calcula $x^2-1$ e divide o resultado por $x-1$. Para a entrada $1$ ela para na divisão $0/0$. Ainda assim, a tabela deixa uma suspeita sobre as entradas vizinhas.

| Entrada | Saída |
| --- | --- |
| $0{,}9$ | $1{,}9$ |
| $0{,}999$ | $1{,}999$ |
| $1{,}001$ | $2{,}001$ |
| $1{,}1$ | $2{,}1$ |

Parece que podemos fazer a saída ficar tão perto de 2 quanto quisermos. Uma tabela, por extensa que seja, só permite examinar alguns casos. Para cobrir todas as entradas próximas, precisamos de uma relação entre os dois erros.

Considere $f(x)=(x^2-1)/(x-1)$. Se $x\ne1$, a fatoração $x^2-1=(x-1)(x+1)$ permite cancelar o fator e obter $x+1$. A expressão original continua indefinida em 1.

O limite $\lim_{x\to a}f(x)=L$ descreve o que acontece com as saídas ao tomar entradas do domínio arbitrariamente próximas de $a$, diferentes de $a$. Supomos que tais entradas existam.

## Exemplo resolvido

Para $x=0{,}99$ e $1{,}01$, as saídas são $1{,}99$ e $2{,}01$. Mais precisamente, para $x\ne1$, $\lvert f(x)-2\rvert=\lvert x-1\rvert$. Para garantir erro menor que qualquer tolerância positiva, basta tomar a distância a 1 menor que essa tolerância. O limite é 2.

Em $x/\lvert x\rvert$ perto de zero, os valores à esquerda são $-1$ e à direita são 1. Não existe limite bilateral, pois não há uma única saída da qual ambos se aproximem.

Um limite pela esquerda usa apenas $x<a$ e se escreve $\lim_{x\to a^-}f(x)$. Pela direita, $x>a$ e escrevemos $\lim_{x\to a^+}f(x)$. Se existem entradas arbitrariamente próximas dos dois lados, o limite bilateral finito existe exatamente quando os dois laterais existem e coincidem. De fato, a mesma margem do limite bilateral serve para cada lado. No sentido inverso, dadas duas margens que garantem o erro pedido, usar a menor cobre ambos os lados.

## Quem escolhe a margem de erro?

Tome outra máquina, $g(x)=3x-1$. Perto de $x=2$ esperamos uma saída próxima de 5. Se precisamos de erro menor que um centésimo, até onde podemos variar a entrada? Da igualdade

$$
|g(x)-5|=|3x-6|=3|x-2|
$$

concluímos que basta impor $|x-2|<0{,}01/3$. Se a precisão pedida aumentar mil vezes, reduzimos a margem de entrada na mesma proporção.

Essa ordem das escolhas é a chave da definição. Para **cada** tolerância $\varepsilon>0$ na saída, deve existir uma margem $\delta>0$ tal que, para **todo** $x$ do domínio,

$$
0<|x-a|<\delta \ \Longrightarrow\ |f(x)-L|<\varepsilon.
$$

Na segunda máquina serve $\delta=\varepsilon/3$. A condição $0<|x-a|$ exclui apenas o próprio ponto, permitindo valores dos dois lados quando existirem.

:::tente
Se programarmos a primeira máquina para devolver 47 exatamente em $x=1$, quanto valerá o limite quando $x$ tender a 1?
:::resposta
Continuará valendo 2. Nenhuma das entradas usadas na condição $0<|x-1|<\delta$ mudou de saída. Já o valor da nova função em 1 será 47.
:::
