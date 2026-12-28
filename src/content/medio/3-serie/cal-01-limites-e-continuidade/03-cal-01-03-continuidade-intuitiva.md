---
id: cal-01-limites-e-continuidade-cal-01-03
topicId: cal-01-limites-e-continuidade
title: Continuidade intuitiva
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Verificar as condições de continuidade em um ponto.
status: ready
goals:
  - Verificar as condições de continuidade em um ponto
prerequisites:
tags:
  - cal-01-03
canonicalIds:
  - CAL.01.03
---
## Quando duas regras se encontram

Uma gráfica cobra 20 centavos por página nas primeiras 100 páginas e 15 centavos por página adicional. Ao encomendar 101 páginas, paga-se $20+0{,}15$ reais. Cobrar $101\cdot0{,}15$ reduziria o preço das primeiras 100 páginas também.

Imagine agora que o mesmo acordo vale para metros de papel, inclusive frações de metro. O preço em reais para $x$ metros é

$$
P(x)=\begin{cases}
0{,}20x,&0\le x\le100,\\
20+0{,}15(x-100),&x>100.
\end{cases}
$$

À esquerda de 100, o preço se aproxima de 20. À direita, a parcela adicional encolhe até ficar arbitrariamente pequena. No próprio ponto, pagam-se os mesmos 20 reais. A taxa por metro mudou, mas não houve salto na conta.

## Limite e valor no ponto

Para que $f$ seja contínua em um ponto interior $a$, é preciso que $f(a)$ esteja definida e que $\lim_{x\to a} f(x)=f(a)$. Isso exige que o limite exista. Nos extremos de um intervalo consideram-se os lados pertencentes ao domínio.

## Exemplo resolvido

Uma função vale $2x+1$ para $x\ne2$ e $k$ em 2. As saídas vizinhas distam de 5 exatamente $2\lvert x-2\rvert$. Logo o limite é 5 e há uma única escolha contínua, $k=5$.

Se a função vale 0 para $x<2$ e 1 para $x>2$, os limites laterais são distintos. Mudar apenas o valor em 2 não corrige o salto.

Um terceiro caso ocorre com $f(x)=1/(x-2)^2$. A um décimo de 2, a saída já é 100. A um centésimo, vale 10.000. Para superar qualquer número $M>0$, basta tomar $0<|x-2|<1/\sqrt M$. Dizemos que o limite é $+\infty$ e que a reta $x=2$ é uma assíntota vertical. Aqui não há valor real que preencha a descontinuidade.

## Um valor intermediário

Tomemos o preço de 21 reais. Sabemos que 100 metros custam 20 e 110 metros custam $21{,}50$. Como a cobrança é contínua, alguma quantidade entre essas duas custa exatamente 21. Basta resolver $0{,}15(x-100)=1$. Encontramos $x=100+20/3$ metros.

O **teorema do valor intermediário** generaliza essa observação para toda função contínua em um intervalo fechado. Cada valor entre os valores das extremidades é atingido. A ideia da prova também fornece um algoritmo para localizar a entrada.

Divida o intervalo ao meio. Se o ponto médio já tiver o valor procurado, termine. Caso contrário, conserve a metade cujas pontas ainda cercam o alvo. Após $n$ passos, o comprimento caiu para $1/2^n$ do inicial. Pela completude dos reais, esses intervalos fechados encaixados contêm um ponto comum. Suas extremidades convergem para ele. A continuidade obriga as saídas das duas pontas a convergir para o mesmo valor e, como o alvo sempre ficou entre elas, esse valor é o alvo.

Na gráfica que só admite páginas inteiras, a encomenda de $106$ páginas sai por $20{,}90$ e a de $107$ sai por $21{,}05$. A conta pula os 21 reais. Faltam ao domínio as quantidades intermediárias exigidas pelo teorema.

:::tente
Uma função vale $x^2$ para $x\le3$ e $2x+k$ para $x>3$. Qual valor de $k$ torna a função contínua em 3?
:::resposta
Pela esquerda e no ponto, obtemos 9. Pela direita, o limite é $6+k$. Igualando $6+k=9$ vem $k=3$. As duas expressões se encontram à mesma altura, embora tenham inclinações diferentes.
:::

## O limite de uma composição e o valor que ficou de fora

Considere $g(x)=x^2+1$ perto de 2. A saída se aproxima de 5. Se a segunda etapa for $f(u)=1/u$, esperamos $f(g(x))\to1/5$. Para provar, comece pela última etapa. Ela determina quão perto de 5 deve ficar a saída da primeira.

Para $\varepsilon>0$, a continuidade de $f$ em 5 fornece $\eta>0$ tal que $|u-5|<\eta$ implica $|f(u)-1/5|<\varepsilon$ para entradas do domínio. Como $g(x)\to5$, existe $\delta>0$ tal que $0<|x-2|<\delta$ implica $|g(x)-5|<\eta$. Substituir $u=g(x)$ completa o argumento. A tolerância de entrada da segunda etapa tornou-se a tolerância de saída da primeira.

Em geral, se $g(x)\to b$ quando $x\to a$ e $f$ é contínua em $b$, então

$$
\lim_{x\to a}f(g(x))=f(b).
$$

Consideramos as entradas nas quais a composição tem sentido e supomos que elas se aproximem arbitrariamente de $a$. A prova anterior não depende das fórmulas das duas funções. Substituir 2 por $a$, 5 por $b$ e $1/5$ por $f(b)$ dá a demonstração geral. Se $g$ é contínua em $a$, então $b=g(a)$ e a composição é contínua em $a$.

### Quando só conhecemos o limite da função externa

Suponha apenas $\lim_{u\to b}f(u)=L$. A margem obtida de $f$ agora exige $0<|u-b|<\eta$. A etapa inicial pode, porém, produzir $u=b$ exatamente. Se $g(x)\ne b$ em alguma vizinhança perfurada de $a$, podemos restringir $\delta$ a essa vizinhança e a mesma prova dá limite $L$. Também não há dificuldade se $f(b)=L$.

Para ver o risco, faça $f(0)=7$ e $f(u)=1$ para todo $u\ne0$. O limite de $f$ em zero é 1. A função constante $g(x)=0$ tende a zero, mas $f(g(x))$ vale 7 em todas as entradas. A hipótese sobre o ponto omitido decide a resposta.

:::tente
Com essa mesma $f$, compare as composições em $x\to0$ quando $g(x)=x^2$ e quando $g(x)=\max\{x,0\}$.
:::resposta
Para $g(x)=x^2$, toda entrada não nula produz uma saída não nula, logo a composição vale 1 na vizinhança perfurada e tende a 1. Na segunda função, as entradas negativas vão a zero e dão 7 na composição. As positivas dão 1. Os limites laterais são diferentes, mesmo com $g(x)\to0$ nos dois lados.
:::
