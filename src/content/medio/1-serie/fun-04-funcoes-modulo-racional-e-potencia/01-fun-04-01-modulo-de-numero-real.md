---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-01
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Módulo de número real
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Distância à origem, distância entre dois reais e raiz de um quadrado.
status: ready
goals:
  - Interpretar o módulo como distância
  - Simplificar a raiz quadrada de um quadrado conforme o sinal da base
prerequisites:
tags:
  - fun-04-01
canonicalIds:
  - FUN.04.01
---
Os pontos $-4$ e $4$ estão à mesma distância da origem. Chamamos essa distância de módulo ou valor absoluto. Por definição, $|x|=x$ quando $x\ge0$ e $|x|=-x$ quando $x<0$. Em particular, $|-4|=-(-4)=4$.

Como $|x|$ é não negativo e seu quadrado é $x^2$, ele satisfaz exatamente a definição da raiz quadrada principal. Logo $\sqrt{x^2}=|x|$.

## Distância entre dois pontos

Para medir a distância de $-2$ a $5$, desloque ambos os pontos em duas unidades para a direita. A distância não muda e os pontos passam a $0$ e $7$. Em geral, transladar $a$ até a origem leva $b$ a $b-a$. A distância vale $|b-a|=|a-b|$.

A igualdade $|u+v|=|u|+|v|$ falha com $u=3$ e $v=-2$. O deslocamento final mede $1$ e o caminho percorrido mede $5$.

## A desigualdade triangular

Para ir do ponto $2$ ao ponto $7$ passando pelo $10$, andamos oito unidades na ida e três na volta. A distância direta é cinco. Sempre que voltamos sobre uma parte do trajeto, a distância entre os extremos fica menor que o caminho percorrido.

Escreva os dois deslocamentos, com seus sinais, como $u$ e $v$. Pela definição do módulo, cada número $u$ fica entre $-|u|$ e $|u|$. O mesmo vale para $v$. Somar as duas desigualdades membro a membro dá

$$
-(|u|+|v|)\le u+v\le |u|+|v|.
$$

Assim, a distância de $u+v$ até zero é no máximo $|u|+|v|$. Essa é a **desigualdade triangular**. Há igualdade quando os deslocamentos têm o mesmo sentido ou quando um deles é nulo.

Com a multiplicação temos sempre a igualdade $|uv|=|u||v|$. De fato, os dois membros são não negativos e seus quadrados valem $u^2v^2$. Logo ambos são a raiz quadrada principal desse mesmo número.

:::tente
Se $-5<x<0$, simplifique $|x|+|x+5|$ sem escolher um valor particular para $x$.
:::resposta
O primeiro argumento é negativo e o segundo é positivo. A soma fica $-x+(x+5)=5$. Na reta, $x$ reparte o segmento de $-5$ a zero em duas partes cuja soma é o comprimento inteiro.
:::
