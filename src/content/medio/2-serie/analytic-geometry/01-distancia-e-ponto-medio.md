---
id: analytic-points
topicId: analytic-geometry
title: Distância entre Pontos e Ponto Médio
difficulty: Médio
estimatedMinutes: 38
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

## Área orientada de um polígono côncavo

Um terreno em L tem vértices $A=(1,1)$, $B=(6,1)$, $C=(6,3)$, $D=(3,3)$, $E=(3,5)$ e $F=(1,5)$, nessa ordem. O retângulo que o envolve mede $5$ por $4$. O recorte mede $3$ por $2$. Portanto a área é $20-6=14$. Podemos recuperar esse valor usando apenas a lista de coordenadas, mesmo com a origem fora do terreno.

![O terreno em L ocupa uma área de 14 unidades quadradas. A origem está fora dele e o retângulo do canto superior direito foi retirado.](/content-assets/geometria/area-orientada.svg)

Para dois pontos $P=(x,y)$ e $Q=(u,v)$, use a abreviação $[P,Q]=xv-yu$. A ordem importa. Por exemplo, $[A,B]=1\cdot1-1\cdot6=-5$, enquanto $[B,A]=5$. Metade do módulo dessa conta é a área do triângulo com vértices na origem, em $P$ e em $Q$. Conservar o sinal permite distinguir o sentido do percurso.

| Trecho | Diferença de produtos |
| --- | --- |
| $AB$ | $1\cdot1-1\cdot6=-5$ |
| $BC$ | $6\cdot3-1\cdot6=12$ |
| $CD$ | $6\cdot3-3\cdot3=9$ |
| $DE$ | $3\cdot5-3\cdot3=6$ |
| $EF$ | $3\cdot5-5\cdot1=10$ |
| $FA$ | $1\cdot1-5\cdot1=-4$ |

A soma vale $28$. Dividindo por dois, encontramos $14$. Tomar cada termo em módulo antes da soma daria $46/2=23$, mais do que a área do retângulo inteiro.

### O cancelamento das diagonais

Para três vértices $P,Q,R$, o dobro da área com sinal é $[Q-P,R-P]$. Basta medir os deslocamentos a partir de $P$. O sinal é positivo quando o terceiro vértice fica à esquerda de quem percorre $PQ$. Para verificar, note que $[Q-P,R-P]$ é o produto escalar de $R-P$ pelo vetor obtido ao girar $Q-P$ um quarto de volta à esquerda. O produto mede a base vezes a altura tomada com sinal.

Abra os parênteses separando as multiplicações das coordenadas. Como $[P,P]=0$ e $[Q,P]=-[P,Q]$, resulta

$[Q-P,R-P]=[P,Q]+[Q,R]+[R,P]$.

Divida um polígono simples em triângulos por diagonais internas. Percorra cada triângulo em sentido anti-horário, deixando seu interior à esquerda. Os dois triângulos vizinhos percorrem a diagonal comum em sentidos opostos. Assim $[P,Q]$ de um cancela $[Q,P]$ do outro. Restam apenas as parcelas da borda externa, na ordem dos vértices. Isso prova a regra mesmo para reentrâncias e origens externas.

Ao inverter o percurso externo, cada termo troca de sinal. Para obter a área comum, tome o módulo da soma final e divida por dois. Num terreno com buraco, percorra a borda externa no sentido anti-horário e a interna no sentido horário. A segunda contribuição subtrai a área do buraco. Um contorno que se cruza pode produzir cancelamentos entre lóbulos. Nesse caso a conta dá área orientada e exige separar as regiões se a intenção for medir cada uma positivamente.

:::tente
Na mesma figura, uma abertura quadrada de lado $1$ foi recortada inteiramente dentro do terreno. Que soma de produtos se obteria percorrendo a borda de fora no sentido horário e a da abertura no anti-horário?
:::resposta
Na borda de fora a soma passa a $-28$. Na abertura é $+2$, o dobro da área do quadrado. O total é $-26$. O módulo dividido por dois dá $13$, como na subtração $14-1$. Percorrer as duas bordas no mesmo sentido levaria a somar, indevidamente, a área da abertura.
:::
