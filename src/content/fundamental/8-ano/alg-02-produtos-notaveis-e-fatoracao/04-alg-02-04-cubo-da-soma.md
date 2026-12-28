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
Um bloco cúbico de aresta 10 ganha uma camada de espessura 1 em cada uma de três faces que se encontram num vértice. Se usássemos só três placas de $10\times10\times1$, ficariam vazios ao longo de três arestas. Precisamos também de três barras de $10\times1\times1$ e, por fim, de um cubinho de aresta 1 para fechar o canto. O volume acrescentado é $300+30+1$. É essa divisão do sólido que explica os coeficientes do cubo da soma para comprimentos positivos.

## As escolhas ao multiplicar

Ao formar $(a+b)^3$, escolhemos uma parcela de cada um dos três fatores. Para obter $a^2b$, a única escolha de $b$ pode vir do primeiro, do segundo ou do terceiro fator. Há três escolhas também para $ab^2$. Para $a^3$ e $b^3$ há uma só escolha em cada caso.

$$
(a+b)^3=a^3+3a^2b+3ab^2+b^3.
$$

## Um cubo de lado onze

Em $(10+1)^3$, o cubo inicial vale $1000$. Seguem-se $3\cdot100\cdot1=300$, $3\cdot10\cdot1^2=30$ e $1$. Logo $11^3=1331$.

Somar apenas os dois cubos daria $1001$. A diferença entre as expressões é $3a^2b+3ab^2=3ab(a+b)$. Em particular, se $a=-b$, as expressões coincidem por acaso.

## Desenvolver sem decorar

Se esquecer os coeficientes, multiplique o quadrado já conhecido pela soma. Para $(2x+3)^3$, o quadrado é $4x^2+12x+9$. Primeiro multiplique cada parcela por $2x$. Depois multiplique as mesmas parcelas por 3.

$$
\begin{aligned}
2x(4x^2+12x+9)&=8x^3+24x^2+18x,\\
3(4x^2+12x+9)&=12x^2+36x+27.
\end{aligned}
$$

As duas linhas somadas dão $8x^3+36x^2+54x+27$. Observe a origem do 36. Numa linha aparecem 24 cópias de $x^2$. A outra acrescenta 12. Aplicando a expressão geral, obteríamos de uma vez $3(2x)^2\cdot3=36x^2$. O primeiro 3 conta as escolhas de posição. O último 3 é a parcela constante do binômio.

## Fatorar uma soma de cubos

Para obter uma fórmula para $a^3+b^3$, retire do cubo da soma as duas parcelas mistas. Já vimos que elas somam $3ab(a+b)$. Os termos restantes permitem pôr $a+b$ em evidência.

$$
\begin{aligned}
a^3+b^3&=(a+b)^3-3ab(a+b)\\
&=(a+b)\big[(a+b)^2-3ab\big]\\
&=(a+b)(a^2-ab+b^2).
\end{aligned}
$$

O sinal negativo no parêntese maior vem de $2ab-3ab=-ab$. Por exemplo, $8x^3+27=(2x)^3+3^3$, logo sua fatoração é $(2x+3)(4x^2-6x+9)$. Para conferir, multiplique os fatores. Os termos em $x^2$ se cancelam e o mesmo ocorre com os termos em $x$.

:::tente
Se $a+b=5$ e $ab=4$, descubra $a^3+b^3$ sem antes calcular $a$ e $b$.
:::resposta
No cubo da soma, as duas parcelas mistas juntas valem $3ab(a+b)=3\cdot4\cdot5=60$. Tirando esse valor de $5^3=125$, restam 65 para a soma dos cubos.
:::
