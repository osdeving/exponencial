---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-09
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Contraexemplos e verificação de validade
difficulty: Médio
estimatedMinutes: 16
order: 9
summary: Verificar se um exemplo atende à hipótese e contraria a conclusão.
status: ready
goals:
  - Verificar se um exemplo atende à hipótese e contraria a conclusão
prerequisites:
tags:
  - set-01-09
canonicalIds:
  - SET.01.09
---
# Contraexemplos e verificação de validade

Um contraexemplo a “todo $x$ com $P(x)$ satisfaz $Q(x)$” deve satisfazer $P$ e violar $Q$. Uma única entrada basta, pois a afirmação inclui essa entrada.

Testar casos favoráveis prova uma afirmação universal apenas se cobrir todo o domínio ou se um argumento reduzir a questão aos casos testados.

## Exemplo resolvido

Considere a conjectura de que $n^2+n+1$ é primo para todo natural positivo. Para 1 e 2 obtemos 3 e 7. Para 3 obtemos 13. Mas para 4 o resultado é $21=3\cdot7$. A afirmação cai no quarto teste.

Já para a paridade de $n^2+n$ há uma divisão exaustiva. Ou $n$ é par ou seu sucessor é par. O produto $n(n+1)$ é sempre par.

## Testar uma dedução pela tabela

Uma rotina deve devolver zero sempre que a entrada estiver vazia. Ela devolveu zero. Podemos concluir que a entrada estava vazia? Chame de $P$ a afirmação “a entrada estava vazia” e de $Q$ a afirmação “a saída foi zero”. As premissas são $P\Rightarrow Q$ e $Q$. A conclusão proposta é $P$.

| $P$ | $Q$ | $P\Rightarrow Q$ | As duas premissas valem? |
| --- | --- | --- | --- |
| V | V | V | Sim |
| V | F | F | Não |
| F | V | V | Sim |
| F | F | V | Não |

Só a primeira e a terceira linhas precisam de exame. Na terceira a conclusão é falsa. Basta pensar numa rotina que soma uma lista de inteiros. A lista $(3,-3)$ tem soma zero e contém dois elementos. O erro se chama **afirmação do consequente**.

Um argumento é válido quando em toda linha em que as premissas são verdadeiras a conclusão também é. Se em lugar de $Q$ soubéssemos $P$, as premissas $P\Rightarrow Q$ e $P$ deixariam apenas a primeira linha e poderíamos concluir $Q$. Esse raciocínio é o *modus ponens*.

## Condições que um contraexemplo precisa respeitar

Considere a afirmação “se $a$ e $b$ são positivos e $a<b$, então $a^2<b^2$”. Escolher $a=-3$ e $b=2$ inverte a conclusão, mas desrespeita a primeira hipótese. Sob as hipóteses dadas, os fatores de $(b-a)(b+a)$ são ambos positivos. Seu produto é $b^2-a^2$, logo a afirmação é verdadeira.

:::tente
Com a regra da rotina ainda em vigor, a saída foi 5. É possível concluir algo sobre a lista? Localize na tabela a única linha que permite a conclusão.
:::resposta
Agora $Q$ é falsa. Restam a segunda e a quarta linhas. A segunda violaria a regra, por isso só sobra a quarta. A lista não estava vazia. Essa dedução, de $P\Rightarrow Q$ e $\neg Q$ para $\neg P$, é o *modus tollens*.
:::
