---
id: algebra-like-terms
topicId: algebra-foundations
title: Termos Semelhantes e Simplificação
difficulty: Médio
estimatedMinutes: 17
order: 2
summary: Identifica coeficiente, parte literal e simplifica expressões juntando termos semelhantes.
status: ready
goals:
  - Identificar termos semelhantes
  - Simplificar expressões
  - Evitar erros de sinal
prerequisites:
tags:
canonicalIds:
  - ALG.01.02
  - ALG.01.03
  - ALG.01.06
---
Três caixas e mais cinco caixas do mesmo modelo, com $x$ parafusos em cada uma, reúnem $3x+5x$ parafusos. Contando as caixas antes de multiplicar, obtemos $8x$. A propriedade distributiva explica por que o cálculo funciona para qualquer valor de $x$.

$$
3x+5x=(3+5)x=8x.
$$

Se nas cinco caixas seguintes houver $y$ parafusos por caixa, o total será $3x+5y$. Nada garante que $x=y$. Com $x=10$ e $y=20$, por exemplo, temos $130$ parafusos. A conta $8x$ daria apenas $80$.

## Identificar os termos de uma soma

A expressão $4x-7y+3$ pode ser escrita como $4x+(-7y)+3$. Suas parcelas, também chamadas de termos, são $4x$, $-7y$ e $3$. Manter o sinal junto do termo permite mudar a ordem da soma sem alterar o resultado.

Em um monômio como $-3x^2y$, o fator numérico $-3$ é o **coeficiente**. O produto das potências das letras, $x^2y$, é a **parte literal**.

| Termo | Coeficiente | Parte literal |
| --- | --- | --- |
| $5x$ | $5$ | $x$ |
| $-2a$ | $-2$ | $a$ |
| $7m^2$ | $7$ | $m^2$ |
| $-xy$ | $-1$ | $xy$ |

Em $x$ e $-x$ deixamos de escrever os coeficientes $1$ e $-1$. Termos constantes, como $3$ e $-5$, podem ser somados diretamente.

## Quais parcelas podemos reunir?

Dois termos são **semelhantes** quando têm a mesma parte literal, com os mesmos expoentes. Assim, $-2a^2+5a^2=3a^2$. Também $7xy$ e $-4yx$ são semelhantes, pois na multiplicação dos reais $yx=xy$. A soma é $3xy$.

Compare $x+x=2x$ com $x\cdot x=x^2$. Para $x=2$ ambas as contas dão $4$, mas para $x=3$ temos $6$ e $9$. Esse exemplo mostra o perigo de verificar uma regra em uma única entrada.

Para reduzir $3a+5b-2a+4b$, trocamos a ordem das parcelas e aplicamos a distributiva a cada grupo.

$$
\begin{aligned}
3a+5b-2a+4b&=3a-2a+5b+4b\\
&=(3-2)a+(5+4)b\\
&=a+9b.
\end{aligned}
$$

## Antes de reunir os termos, abra os parênteses

Em $2(x+3)+4x$, o fator $2$ multiplica toda a soma. Temos $2x+6+4x=6x+6$. O mesmo princípio explica como retirar um parêntese precedido de sinal negativo. Escrever $8x-(3x-2)$ equivale a multiplicar o que está dentro dos parênteses por $-1$.

$$
8x-(3x-2)=8x-3x+2=5x+2.
$$

O último sinal mudou porque $(-1)(-2)=2$. Para conferir a conta, experimente $x=0$. A expressão original vale $0-(-2)=2$, assim como a forma reduzida.

:::tente
É possível reduzir $4x^2y-xy^2+3yx^2$ a um único monômio pela soma dos coeficientes?
:::resposta
Só o primeiro e o último termos têm os mesmos expoentes em cada letra. O resultado é $7x^2y-xy^2$. As duas parcelas têm grau total três, mas os expoentes de $x$ e de $y$ diferem.
:::

## Prática de redução

1. Simplifique $3x+9x$ e depois $4x+7x-2x$.
2. Reduza $7a-2a+5$.
3. Agrupe os termos semelhantes em $4x+3y-x+2y$.
4. Explique se $5m^2$ e $-2m$ são semelhantes.
5. Simplifique $3(x+2)+5x$ e confira o resultado substituindo $x=-2$.
