---
id: analytic-points
topicId: analytic-geometry
title: Distância entre Pontos e Ponto Médio
difficulty: Médio
estimatedMinutes: 24
order: 1
summary: Calcular distância, ponto médio e área com diferenças de coordenadas.
status: ready
goals:
  - Calcular distância, ponto médio e área com diferenças de coordenadas
prerequisites:
tags:
canonicalIds:
  - AGE.01.01
  - AGE.01.02
  - AGE.01.03
  - AGE.01.04
  - AGE.01.05
---
## Distância entre Pontos e Ponto Médio

No plano cartesiano, o primeiro número de $(x,y)$ indica a abscissa, o segundo a ordenada. De $A=(x_1,y_1)$ até $B=(x_2,y_2)$, os deslocamentos são $u=x_2-x_1$ e $v=y_2-y_1$.

Um triângulo de catetos $\lvert u\rvert,\lvert v\rvert$ dá $AB=\sqrt{u^2+v^2}$. Para parar no ponto médio, faça metade de cada deslocamento. Assim $M=(x_1+u/2,y_1+v/2)$, o par das médias das coordenadas.

Se o deslocamento de $A$ até $C$ é $(s,t)$, a área do triângulo vale $\lvert ut-vs\rvert/2$. Para ver isso, gire a direção $(u,v)$ um quarto de volta e obtenha $(-v,u)$. A projeção de $(s,t)$ nessa direção mede $\lvert -vs+ut\rvert/AB$, a altura do triângulo. Multiplique pela base $AB$ e divida por dois. Se $A=B$, a área é zero diretamente.

Para conferir a conta da altura, escreva o deslocamento $(s,t)$ como uma parte paralela à base e outra perpendicular a ela. Temos $s=\lambda u-\mu v$ e $t=\lambda v+\mu u$. Multiplicando a segunda igualdade por $u$ e retirando dela a primeira multiplicada por $v$, obtemos $ut-vs=\mu(u^2+v^2)$. O comprimento da parte perpendicular é $\lvert\mu\rvert\sqrt{u^2+v^2}$, precisamente $\lvert ut-vs\rvert/AB$.

### Uma verificação de alinhamento

Com $A=(1,2)$, $B=(4,6)$, o deslocamento é $(3,4)$. Daí $AB=5$ e $M=(5/2,4)$. Para $C=(7,10)$, o deslocamento é $(6,8)$. A área vale $\lvert3\cdot8-4\cdot6\rvert/2=0$. O ponto $C$ prolonga o segmento na mesma direção.

O valor absoluto é necessário. Trocar os papéis de $B$ e $C$ muda o sinal de $ut-vs$, mas a área geométrica continua igual.

### Dividir o trecho de uma estrada

Duas cidades ficam em $A=(1,2)$ e $B=(4,6)$. Um posto será instalado na estrada retilínea de modo que a distância de $A$ ao posto seja o dobro da distância do posto a $B$. O trecho está dividido em três partes iguais, duas antes do posto e uma depois.

Em vez de fazer metade do deslocamento $(3,4)$, faça dois terços. Partindo de $A$, some $(2,8/3)$ e obtenha $P=(3,14/3)$. A abscissa $3$ fica mais perto de $4$ do que de $1$, como seria de esperar. Uma verificação completa dá $AP=\sqrt{4+64/9}=10/3$ e $PB=\sqrt{1+16/9}=5/3$.

A condição de estar na estrada importa. Só a exigência $AP=2PB$ deixaria outras possibilidades no plano. Até na mesma reta há outro ponto, $Q=(7,10)$, além de $B$. A distância $AQ$ mede $10$ e $BQ$ mede $5$.

Para obter qualquer ponto do trecho, some a $A$ uma fração $t$ do deslocamento de $A$ a $B$, com $0\le t\le1$. As coordenadas resultantes são as médias ponderadas $(1-t)x_1+tx_2$ e $(1-t)y_1+ty_2$. Em $t=1/2$ recuperamos o ponto médio.

### O ponto de encontro das medianas

Para obter o baricentro de um triângulo com vértices $A,B,C$, tome primeiro o ponto médio $M$ de $BC$. O baricentro percorre dois terços da mediana a partir de $A$. Assim, sua abscissa é $x_A+\frac23((x_B+x_C)/2-x_A)=(x_A+x_B+x_C)/3$. Uma conta idêntica vale para a ordenada. O par das médias é simétrico nos três vértices, o que mostra que chegamos ao mesmo ponto por qualquer uma das medianas.

Para $A=(1,2)$, $B=(4,6)$ e $C=(7,1)$, encontramos $(4,3)$. O ponto médio de $AC$ é $(4,3/2)$. A mediana que parte de $B$ é vertical e desce $9/2$ unidades. Dois terços dessa descida valem $3$, levando de $(4,6)$ a $(4,3)$.

### Uma leitura da área pelas coordenadas

Escolha um ponto de referência $O$ e percorra os vértices de um polígono convexo em ordem anti-horária. Quando $O$ é interior, cada par de vértices consecutivos forma com ele um triângulo, e a soma das áreas cobre a figura inteira. Se $O$ for a origem, cada parcela vale $(x_iy_{i+1}-y_ix_{i+1})/2$, com sinal positivo pela ordem escolhida. Depois do último vértice, volta-se ao primeiro.

Para o retângulo de vértices $(-2,-1),(2,-1),(2,1),(-2,1)$, cada diferença de produtos vale $4$. As quatro áreas valem $2$ cada uma. O total $8$ confere com o produto da largura $4$ pela altura $2$. Se quisermos usar esse argumento sem discutir áreas com sinal, basta escolher uma origem interior e ordenar os vértices antes da conta.

:::tente
Qual posição divide o mesmo trecho na razão $AP/PB=1/4$?
:::resposta
Uma parte antes do posto e quatro depois dão cinco partes ao todo. Em $t=1/5$, temos $P=(1+3/5,2+4/5)=(8/5,14/5)$.
:::
