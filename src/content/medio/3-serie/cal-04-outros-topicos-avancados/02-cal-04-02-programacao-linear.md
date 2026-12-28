---
id: cal-04-outros-topicos-avancados-cal-04-02
topicId: cal-04-outros-topicos-avancados
title: Programação linear
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Otimizar uma expressão linear sob restrições.
status: ready
goals:
  - Otimizar uma expressão linear sob restrições
prerequisites:
tags:
  - cal-04-02
canonicalIds:
  - CAL.04.02
---
## Duas linhas de produção e um recurso comum

Uma oficina dispõe de cinco horas de máquina. Cada hora dedicada à peça A rende três unidades de lucro. Cada hora dedicada à B rende duas. O material especial da peça A basta para três horas. Podemos dividir o tempo em frações de hora.

Chamemos de $x$ e $y$ os tempos dedicados a A e B. O par $(2,3)$ ocupa as cinco horas e rende $3\cdot2+2\cdot3=12$. Já $(4,1)$ renderia 14, mas requer material demais. A escolha precisa respeitar ao mesmo tempo o limite de horas e o de matéria-prima.

Em programação linear escolhemos variáveis reais, uma expressão linear a maximizar ou minimizar e igualdades ou desigualdades lineares que limitam as escolhas. A região viável contém as escolhas que satisfazem todas as restrições.

Em um polígono convexo fechado e limitado, cada ponto é uma média ponderada dos vértices com pesos não negativos de soma 1. A expressão linear mantém essa média, portanto não ultrapassa o maior valor num vértice.

## Exemplo resolvido

Maximize $3x+2y$ com $x,y\ge0$, $x+y\le5$ e $x\le3$. Reescreva $3x+2y=2(x+y)+x\le10+3=13$. Para haver igualdade, escolha $x=3$ e $y=2$. O par é viável e atinge o limite. Isso prova o máximo.

Uma restrição estrita pode impedir que o limite seja atingido. Para $0\le x<3$, sempre há um valor permitido entre $x$ e 3. Não há máximo.

## O desenho das restrições

No primeiro quadrante, trace o segmento que liga $(0,5)$ a $(5,0)$. Os pontos abaixo dele ou sobre ele atendem ao limite de tempo. A reta vertical $x=3$ corta esse segmento em $(3,2)$. Descarte a parte à direita dessa reta. Sobram os seguintes cantos do polígono.

| Horas em A | Horas em B | Lucro |
| --- | --- | --- |
| 0 | 0 | 0 |
| 3 | 0 | 9 |
| 3 | 2 | 13 |
| 0 | 5 | 10 |

A razão geométrica para testar os cantos pode ser vista ao traçar uma horizontal por um ponto interior. O lucro varia em linha reta ao longo dessa seção, ficando entre os valores nas duas pontas. Cada ponta, por sua vez, está em um lado do polígono e seu lucro fica entre os dos dois vértices desse lado. Logo algum vértice rende pelo menos tanto quanto o ponto escolhido.

## Dois motivos para não haver uma resposta ótima

Se a encomenda exigir pelo menos 6 horas de serviço mas a máquina só estiver disponível por 5, as desigualdades $x+y\ge6$ e $x+y\le5$ se contradizem. A região viável é vazia. Se retirarmos o limite de tempo e conservarmos apenas $0\le x\le3$ e $y\ge0$, há muitas escolhas viáveis. Agora o lucro pode crescer sem limite aumentando $y$. No primeiro caso não existe produção possível. No segundo, falta um teto para o lucro.

:::tente
Se o lucro por hora de A cair para duas unidades, qual será a melhor distribuição do tempo?
:::resposta
O lucro passa a $2(x+y)$. Atinge 10 quando $x+y=5$. Todo o segmento entre $(0,5)$ e $(3,2)$ é ótimo, inclusive os pontos que não são vértices.
:::

## O método simplex pelas folgas

Volte à oficina. Queremos maximizar $z=3x+2y$ com $x+y\le5$, $x\le3$ e $x,y\ge0$. Em vez de guardar apenas os tempos usados, registre também a folga $s$ da máquina e a sobra $t$ do material especial, medidas em horas de produção.

$$
\begin{aligned}
s&=5-x-y,\\
t&=3-x,\\
z&=3x+2y.
\end{aligned}
$$

Todas as variáveis de produção e folga são não negativas. As folgas tornam as desigualdades equivalentes a equações. Para cada plano permitido há uma única escolha de $s,t$, e a não negatividade das folgas recupera as restrições originais.

A lista de equações é chamada de **dicionário**. As variáveis isoladas, $s$ e $t$, são as básicas. As demais, $x$ e $y$, são as não básicas. Começamos dando valor zero às não básicas. Resultam $s=5$, $t=3$ e $z=0$. O plano é viável, embora deixe a máquina parada.

### Primeiro pivô

Mantendo $y=0$, cada unidade a mais de $x$ acrescenta 3 ao lucro. A primeira equação permite aumentar $x$ até 5. A segunda permite apenas 3. Para respeitar as duas, paramos em 3, onde $t$ zera. Isolamos $x=3-t$ e substituímos nas outras linhas, inclusive no lucro,

$$
\begin{aligned}
x&=3-t,\\
s&=2+t-y,\\
z&=9-3t+2y.
\end{aligned}
$$

Essa troca é um **pivô**. A variável $x$ entrou na base e $t$ saiu. As equações continuam equivalentes às originais. Agora zeramos $t,y$ e encontramos $x=3$, $s=2$ e lucro 9.

### Segundo pivô e prova do ótimo

Aumentar $y$ melhora o lucro. Com $t=0$, a primeira linha não muda e a segunda permite $y\le2$. A folga $s$ vai a zero. Resolvendo a segunda linha para $y$ e substituindo no lucro, obtemos

$$
\begin{aligned}
x&=3-t,\\
y&=2+t-s,\\
z&=13-t-2s.
\end{aligned}
$$

Como $s,t\ge0$, nenhum plano pode superar 13. Fazer $s=t=0$ produz um plano que atinge esse valor. O dicionário final contém a prova do ótimo. O desenho ajuda a reconhecer os três pontos visitados.

![O caminho do simplex parte da origem, vai a (3,0) e termina em (3,2), na região de produção admissível.](/content-assets/dados/simplex.svg)

:::tente
Se a primeira variável a entrar fosse $y$, qual seria o primeiro plano? Encontre o ótimo continuando a partir dele.
:::resposta
Com $x=0$, podemos aumentar $y$ até 5. A variável $s$ sai. Temos $y=5-x-s$, $t=3-x$ e $z=10+x-2s$. Com $s=0$, aumentar $x$ melhora o lucro, mas $t$ zera em $x=3$ antes de $y$ zerar. Substituindo $x=3-t$ obtemos $y=2+t-s$ e $z=13-t-2s$. O caminho mudou e o valor ótimo permaneceu.
:::

## A regra do pivô em qualquer número de variáveis

Imagine as variáveis não básicas reunidas num conjunto de índices $N$. A linha de uma variável básica $w_i$ e a linha do objetivo a maximizar têm a forma

$$
w_i=b_i-\sum_{j\in N}a_{ij}x_j,\qquad
z=z_0+\sum_{j\in N}c_jx_j.
$$

O ponto básico é viável se todos os $b_i\ge0$. Se todos os coeficientes $c_j\le0$, qualquer escolha não negativa satisfaz $z\le z_0$. Como o ponto básico já rende $z_0$, podemos parar. Um coeficiente nulo pode permitir outro ótimo se for possível mover a variável correspondente uma distância positiva.

Se algum $c_j>0$, aumente somente $x_j$. Onde $a_{ij}>0$, a variável $w_i$ diminui e deve satisfazer $x_j\le b_i/a_{ij}$. Onde $a_{ij}\le0$, ela fica constante ou cresce e não impõe limite. A menor das razões admissíveis determina o passo. Se não houver nenhuma razão admissível, $x_j$ pode crescer indefinidamente e o objetivo é ilimitado.

Por exemplo, em $w_1=8-2x$ e $w_2=9-3x$, a primeira folga inicial é menor. Mas a segunda se esgota primeiro, pois $9/3=3<8/2=4$. Dividir pelos coeficientes compara as distâncias até o esgotamento, na unidade da variável que entra.

### Empates e passos nulos

Quando duas razões mínimas coincidem, podemos chegar a um vértice no qual outra variável básica também vale zero. No passo seguinte, a menor razão pode ser zero. Nesse caso a base muda mas o lucro permanece no lugar. Isso se chama degenerescência. Se todo passo fosse positivo, cada pivô aumentaria estritamente o lucro. Como há um número finito de maneiras de escolher uma base, nenhuma delas voltaria a aparecer. Com passos nulos, uma escolha descuidada pode repetir bases.

Uma regra para resolver empates de forma consistente usa uma perturbação simbólica. No dicionário viável de partida, substitua cada $b_i$ por $b_i+\varepsilon^i$, com $i=1,\ldots,m$ e $\varepsilon$ positivo pensado como arbitrariamente pequeno. Não é preciso arredondar um valor minúsculo. Guarde cada constante como a lista dos coeficientes de $1,\varepsilon,\ldots,\varepsilon^m$. Divida a lista inteira pelo coeficiente positivo da linha e compare as razões na primeira posição em que diferem. Por exemplo, para $0<\varepsilon<1$, $2+\varepsilon^2<2+\varepsilon$. Essa comparação é a **ordem lexicográfica**.

As operações de pivô sobre as linhas são reversíveis. As colunas dos coeficientes de perturbação, inicialmente a matriz identidade, continuam formando uma matriz invertível depois dessas operações. Portanto nenhuma linha de perturbações se anula nem duas podem ser proporcionais. Não há empate completo entre razões de linhas distintas e nenhuma constante básica pode ser identicamente zero. O teste mantém todas positivas nessa ordem. O lucro perturbado cresce a cada pivô, impedindo repetição de base. Ao final, tome só as partes constantes. As desigualdades positivas passam a não negativas, e a certificação pelos sinais da linha do lucro continua válida porque as perturbações só modificaram os termos independentes.

:::tente
No dicionário $u=6-2x+y$, $v=9-3x-2y$ e $z=4x+y$, faça entrar $x$. Quem sai se as constantes forem $6+\varepsilon$ e $9+\varepsilon^2$? O que ocorre no problema original?
:::resposta
As razões são $3+\varepsilon/2$ e $3+\varepsilon^2/3$. A segunda é menor para $\varepsilon$ positivo suficientemente pequeno, logo sai $v$. Sem perturbação as duas folgas zeram em $x=3$, $y=0$. A variável $u$ fica básica com valor zero. O coeficiente de $y$ na nova linha do lucro é $1-8/3<0$ e o de $v$ é $-4/3$, portanto o lucro 12 já é ótimo.
:::

## Fase inicial quando a origem não serve

Para maximizar $z=x$ sob $2\le x\le5$, a restrição inferior impede começar em zero. A condição $x\ge2$ equivale a $x-u=2$ com excesso $u\ge0$. Se fizermos $x=0$, teremos $u=-2$. Introduza uma variável artificial $a\ge0$ e escreva $x-u+a=2$. O outro limite dá $v=5-x$. Na **fase I**, maximize o negativo do valor artificial,

$$
a=2-x+u,\qquad v=5-x,\qquad w=-2+x-u.
$$

A origem das variáveis $x,u$ agora é admissível. Ao fazer $x$ entrar, $a$ zera em 2 e sai da base. Obtemos $x=2+u-a$, $v=3-u+a$ e $w=-a$. Como $w$ alcançou zero, encontramos uma base viável para o problema original. Elimine $a$ e restaure $z=x=2+u$. Na **fase II**, aumentar $u$ até 3 produz $x=5$.

Para várias equações, comece com termos independentes não negativos, multiplicando por $-1$ as igualdades que precisarem. Pode-se acrescentar uma variável artificial a cada linha sem variável básica disponível e maximizar o negativo da soma das artificiais. Não há como ultrapassar zero. Alcançar zero força todas a se anularem e recupera o sistema original. Se o ótimo for negativo, nenhuma escolha elimina todas as artificiais e o problema é inviável.

Uma artificial ainda básica com valor zero pode ser retirada por pivô usando qualquer coeficiente não nulo de uma variável não artificial nessa linha. O passo é zero, de modo que o ponto se conserva. Se não houver tal coeficiente, ao fixar as artificiais em zero a linha se reduz a $0=0$ e pode ser descartada. Para minimizar uma função, maximize o seu oposto. Se uma variável puder assumir ambos os sinais, escreva-a como diferença de duas não negativas.

:::tente
Use a fase I para mostrar que $x\ge6$ e $x\le4$ são incompatíveis. Qual é o melhor valor do objetivo auxiliar?
:::resposta
Escreva $a=6-x+u$, $v=4-x$ e $w=-6+x-u$ com todas as variáveis não negativas. Aumentando $x$, a folga $v$ se esgota primeiro, em 4. Daí $x=4-v$ e $w=-2-v-u\le-2$. A escolha $u=v=0$ atinge $-2$. A artificial precisa valer pelo menos 2, portanto o sistema original não é viável.
:::
