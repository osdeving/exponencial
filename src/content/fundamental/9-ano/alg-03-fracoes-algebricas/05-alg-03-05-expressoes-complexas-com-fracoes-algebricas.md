---
id: alg-03-fracoes-algebricas-alg-03-05
topicId: alg-03-fracoes-algebricas
title: Expressões complexas com frações algébricas
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Como reduzir frações de frações sem perder as condições de existência.
status: ready
goals:
  - Localizar a divisão principal
  - Eliminar frações internas preservando o domínio
prerequisites:
tags:
  - alg-03-05
canonicalIds:
  - ALG.03.05
---
A barra principal divide uma expressão pela outra. Em $\frac{1+1/x}{1-1/x}$, é preciso $x\ne0$ para formar as duas expressões. A de baixo, $1-1/x$, também precisa ser diferente de zero. Isso exclui $x=1$.

## Limpando as frações internas

Multiplique os dois termos da fração principal por $x$. No domínio indicado, isso equivale a multiplicar por $x/x=1$. O numerador vira $x+1$ e o denominador vira $x-1$. Portanto

$$

\frac{1+1/x}{1-1/x}=\frac{x+1}{x-1},\quad x\notin\{0,1\}.

$$

Para $x=3$, a conta inicial é $(4/3)/(2/3)=2$, igual a $4/2$.

Ao digitar, preserve os parênteses. As expressões $(8/4)/2=1$ e $8/(4/2)=4$ usam os mesmos números e divisões, mas representam contas diferentes.
