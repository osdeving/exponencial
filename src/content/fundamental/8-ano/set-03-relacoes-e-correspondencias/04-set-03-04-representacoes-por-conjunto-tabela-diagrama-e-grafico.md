---
id: set-03-relacoes-e-correspondencias-set-03-04
topicId: set-03-relacoes-e-correspondencias
title: Representações por conjunto, tabela, diagrama e gráfico
difficulty: Médio
estimatedMinutes: 27
order: 4
summary: Traduzir uma relação entre tabela, setas e gráfico.
status: ready
goals:
  - Traduzir uma relação entre tabela, setas e gráfico
prerequisites:
tags:
  - set-03-04
canonicalIds:
  - SET.03.04
---
# Representações por conjunto, tabela, diagrama e gráfico

Cada par $(x,y)$ de uma relação pode virar uma linha de tabela, uma seta de $x$ para $y$ ou um ponto de abscissa $x$ e ordenada $y$. Alteramos a representação, mantendo a informação de quais pares são admitidos.

## Exemplo resolvido

Para $x\in\{-1,0,2\}$ e $y=2x+1$, as substituições dão $-1,1,5$. A tabela tem três linhas e as setas são $-1\mapsto-1$, $0\mapsto1$ e $2\mapsto5$. Os três pontos do gráfico são $(-1,-1),(0,1),(2,5)$.

Unir os pontos por segmentos introduziria, por exemplo, $(1,3)$. A entrada 1 não faz parte do domínio dado.

## Conferir as representações

| Entrada $x$ | Substituição | Saída $y$ |
| --- | --- | --- |
| $-1$ | $2(-1)+1$ | $-1$ |
| $0$ | $2(0)+1$ | $1$ |
| $2$ | $2(2)+1$ | $5$ |

![As setas de menos um, zero e dois levam a menos um, um e cinco. No plano há apenas os três pontos correspondentes.](/content-assets/fundamental/relacao-finita.svg)

No diagrama, o conjunto de chegada foi escolhido como $\{-1,1,3,5\}$. A ausência de seta para 3 informa que esse elemento ficou fora da imagem. No gráfico, o contradomínio escolhido não pode ser recuperado apenas olhando os pontos. Poderíamos ampliar o conjunto de chegada sem alterar nenhum dos pares.

Para testar se uma relação é função no domínio declarado, percorra cada entrada do diagrama. Uma seta saindo dela é obrigatória. Duas setas para valores diferentes são proibidas. No gráfico, os pontos com a mesma primeira coordenada ficam na mesma vertical. Por isso a linha vertical de cada entrada do domínio deve encontrar o gráfico **exatamente uma vez**. Fora do domínio, não haverá ponto.

## Um gráfico com mudança de regra

Uma taxa é de 4 reais para tempos $0<t\le1$ hora e de 7 reais para $1<t\le2$ horas. O gráfico é formado por dois segmentos horizontais. Na primeira altura a ponta em $t=1$ é preenchida. Na segunda altura a ponta correspondente é aberta. O cliente que usa uma hora exata paga 4 reais. A convenção nos extremos impede que uma mesma hora receba duas tarifas.

:::tente
Acrescente o par $(1,1)$ à relação dos três pontos e inclua 1 no domínio. Ela continua sendo uma função? E se acrescentássemos $(0,3)$ no lugar desse novo par, mantendo o domínio original?
:::resposta
Com $(1,1)$ há uma única imagem para cada entrada. As entradas 0 e 1 compartilham a saída 1, o que impede injetividade, mas ainda temos uma função. Com $(0,3)$ a vertical de zero encontra dois pontos, pois $(0,1)$ já estava registrado. Essa segunda relação não é função.
:::

## Composição quando cada regra só aceita certas entradas

Uma rotina recebe uma leitura $x$ e devolve $f(x)=x^2-1$. A seguinte calcula $g(u)=\sqrt u$. A entrada $x=0$ passa pela primeira rotina, mas o resultado $-1$ não serve como entrada da segunda se quisermos permanecer nos reais. Ao criar uma função pela composição, precisamos garantir que a saída intermediária seja admitida.

Escrevemos $(g\circ f)(x)=g(f(x))$. O símbolo mais próximo de $x$ indica o cálculo que ocorre primeiro. No exemplo, temos $\sqrt{x^2-1}$. Exigimos $x^2\ge1$, ou seja, $|x|\ge1$. O domínio real é

$$
(-\infty,-1]\cup[1,\infty).
$$

Os extremos entram porque a raiz de zero existe. Invertendo a ordem das rotinas, $(f\circ g)(x)=(\sqrt x)^2-1=x-1$. A expressão final, sozinha, aceitaria qualquer número real. A composição só existe em $[0,\infty)$, pois depende de extrair a raiz no primeiro passo. Logo duas regras iguais onde ambas se aplicam podem descrever funções diferentes por causa do domínio.

Em geral, uma entrada deve pertencer ao domínio de $f$ **e** sua imagem por $f$ deve pertencer ao domínio de $g$. Se $f:A\to B$ e $g:B\to C$, a segunda condição já vem garantida pelas declarações.

:::tente
Faça $f(x)=1/(x-3)$ e $g(u)=1/u$. Calcule $g(f(x))$ e determine seu domínio. Compare com a regra $h(x)=x-3$ definida em todos os reais.
:::resposta
A primeira etapa exclui $x=3$. A saída $1/(x-3)$ nunca é zero, logo a segunda não exclui mais nada. O resultado é $x-3$ para $x\ne3$. Seu gráfico tem um ponto ausente em $(3,0)$, que pertence ao gráfico de $h$.
:::

## Inversão de funções em intervalos

Considere $f(x)=(x-2)^2$. A saída 9 pode ter vindo de $x=5$ ou de $x=-1$. Perguntar qual era a entrada exige uma informação adicional. No intervalo $[2,\infty)$ sabemos que $x-2\ge0$. De $y=(x-2)^2$ segue $x-2=\sqrt y$. Obtemos a candidata

$$
f^{-1}(y)=2+\sqrt y,\qquad y\ge0.
$$

Confirme os dois sentidos. Se $y\ge0$, a expressão $2+\sqrt y$ está no intervalo escolhido e $f(2+\sqrt y)=y$. Assim toda saída admitida tem origem. Se $x\ge2$, então $2+\sqrt{(x-2)^2}=2+|x-2|=x$. Essa volta garante que recuperamos a entrada inicial. Para o intervalo $(-\infty,2]$, o sinal de $x-2$ troca e a inversa passa a ser $2-\sqrt y$.

A inversa de uma função não se confunde com o inverso multiplicativo do valor. Para $f(x)=2x$, a primeira regra leva 6 de volta a 3. A segunda calcula $1/f(6)=1/12$.

### Desfazer uma sequência de comandos

Se uma função dobra a entrada e outra soma 3, a composição dá $2x+3$. Para recuperar $x$, retiramos primeiro os 3 e só então dividimos por 2. Se $f:A\to B$ e $g:B\to C$ forem bijetoras, a ordem inversa vale em geral. Para qualquer $x\in A$,

$$
f^{-1}(g^{-1}(g(f(x))))=f^{-1}(f(x))=x.
$$

Começando por $y\in C$, $g(f(f^{-1}(g^{-1}(y))))=y$. As duas verificações provam $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.

:::tente
Restrinja $f(x)=(x-2)^2$ ao intervalo $[-1,2]$. Determine a imagem e a inversa com seu domínio. Qual seria a entrada se a saída fosse $4$?
:::resposta
Temos $-3\le x-2\le0$ e os quadrados ficam em $[0,9]$. Para cada $y$ nesse intervalo, $2-\sqrt y$ está em $[-1,2]$ e seu quadrado após subtrair 2 dá $y$. A escolha do sinal é forçada, logo a inversa é $2-\sqrt y$ em $[0,9]$. Para $y=4$, a entrada é $0$. O outro candidato, $4$, está fora do domínio original.
:::
