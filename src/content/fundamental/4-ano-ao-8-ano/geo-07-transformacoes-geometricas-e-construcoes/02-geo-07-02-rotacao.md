---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-02
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Rotação
difficulty: Médio
estimatedMinutes: 58
order: 2
summary: Girar um ponto em torno de um centro escolhido.
status: ready
goals:
  - Girar um ponto em torno de um centro escolhido
prerequisites:
tags:
  - geo-07-02
canonicalIds:
  - GEO.07.02
---
## Rotação

Finque a ponta de um compasso em $O$ e a outra em $P$. Ao girar, $P$ descreve uma circunferência. Na **rotação**, cada ponto mantém sua distância ao centro $O$ e gira o mesmo ângulo no mesmo sentido.

Um quarto de volta no sentido anti-horário leva a direção direita para cima e a direção para cima para a esquerda. O deslocamento $(x,y)$ a partir do centro torna-se $(-y,x)$.

### Quando o centro sai da origem

Gire $P=(5,4)$ em torno de $O=(2,3)$. Primeiro meça a partir de $O$, obtendo $(3,1)$. Um quarto de volta anti-horário dá $(-1,3)$. Volte às coordenadas da malha somando o centro. O destino é $(1,6)$.

Usar diretamente $(-4,5)$ como resposta faria a volta em torno da origem. Confira a distância ao centro antes e depois.

### Por que a figura não se deforma

Escolha dois pontos $P$ e $Q$ e una cada um ao centro. Ao girar o desenho, os comprimentos $OP$ e $OQ$ permanecem iguais aos de $OP'$ e $OQ'$. O ângulo entre os raios também permanece o mesmo, pois ambos giraram a mesma quantidade. Assim os dois triângulos têm iguais dois lados e o ângulo entre eles. Podem ser sobrepostos, logo $PQ=P'Q'$. Se os três pontos forem colineares, o comprimento procurado é uma soma ou uma diferença de distâncias ao centro, que também se conserva.

### A conta de uma volta inteira

A partir de $O$, o ponto do exemplo ocupava a posição $(3,1)$. Faça sucessivamente quatro quartos de volta, sempre para a esquerda. As posições relativas serão

$(3,1)\to(-1,3)\to(-3,-1)\to(1,-3)\to(3,1).$

A segunda aplicação troca os dois sinais. A terceira dá o mesmo resultado que um quarto de volta no sentido horário. Em cada linha, a soma dos quadrados das coordenadas é 10, o quadrado da distância ao centro.

O teste da distância sozinho deixa passar um erro de sentido. Por exemplo, $(1,-3)$ também passa no teste, mas fica do lado errado para a primeira rotação pedida.

### Por que certos ladrilhos fecham em torno de um ponto

Junte triângulos equiláteros iguais ao redor de um mesmo vértice. Uma rotação de $60^\circ$ em torno desse vértice leva cada triângulo até a posição do seguinte. Seis cópias completam os $360^\circ$ sem deixar fresta.

Num pentágono regular, cada ângulo interno mede $108^\circ$. Três cópias junto ao mesmo vértice ocupam $324^\circ$ e deixam $36^\circ$ livres. A quarta se sobreporia a uma das outras. Assim, pentágonos regulares iguais não pavimentam o plano lado a lado com vértices coincidindo. O impedimento vem da medida dos ângulos, que uma rotação conserva.

:::tente
Qual ponto se transforma em $(1,6)$ após um quarto de volta no sentido horário em torno de $(2,3)$?
:::resposta
Desfaça o giro com um quarto de volta anti-horário. O deslocamento $(-1,3)$ torna-se $(-3,-1)$. Somado ao centro, dá $(-1,2)$.
:::

## Mosaicos regulares e semirregulares

Recorte quadrados e triângulos equiláteros de mesmo lado. Em uma fileira, encoste um quadrado no outro. Sobre a fileira, apoie em cada quadrado um triângulo com a ponta para cima. Preencha os espaços entre essas pontas com triângulos invertidos. Formou-se uma faixa triangular cuja borda superior é outra linha de segmentos iguais. Sobre ela podemos iniciar nova fileira de quadrados.

Em cada vértice desse piso se encontram três triângulos e dois quadrados. A soma dos ângulos é $3\cdot60^\circ+2\cdot90^\circ=360^\circ$. Percorrendo uma volta ao redor do vértice, encontramos os dois quadrados em sequência. Registramos a ordem por $3,3,3,4,4$, indicando quantos lados tem cada polígono. O ponto de partida e o sentido da leitura podem mudar. Dois quadrados separados por um triângulo dariam outro registro, $3,3,4,3,4$.

Um **mosaico** ou pavimentação cobre o plano sem sobrepor interiores nem deixar lacunas. Consideraremos polígonos regulares que se encontram lado inteiro com lado inteiro ou só num vértice, com a mesma ordem cíclica em todos os vértices, admitida a leitura inversa. Quando usamos um único tipo de polígono, chamamos a pavimentação de regular. Com pelo menos dois tipos, ela é **semirregular**.

![Os oito mosaicos semirregulares do plano. Os mesmos triângulos e quadrados podem produzir duas pavimentações diferentes, conforme a ordem de encontro dos lados.](/content-assets/geometria/mosaicos.svg)

### Uma conta que limita as escolhas

O ângulo interno de um polígono regular de $n$ lados mede $180^\circ-360^\circ/n$. De fato, ao dar a volta pela borda viramos $360^\circ/n$ em cada canto, completando uma volta com $n$ viradas iguais. Se $k$ peças chegam a um mesmo ponto, somar seus ângulos internos e igualar a $360^\circ$ dá

$\frac1{n_1}+\cdots+\frac1{n_k}=\frac{k-2}{2}$.

Precisamos de pelo menos três peças porque cada ângulo é menor que meia-volta. Cabem no máximo seis porque cada uma contribui com pelo menos $60^\circ$. Se todos os lados contados forem do mesmo tipo $n$, resulta $n=2k/(k-2)$. Para $k=3,4,5,6$ vêm $6,4,10/3,3$. Excluída a resposta fracionária, encontramos as três pavimentações regulares, com hexágonos, quadrados ou triângulos.

Para enumerar as misturas, ordene primeiro os tamanhos $n_1\le\cdots\le n_k$ sem se preocupar com a vizinhança. Suponha que faltem $j$ parcelas e que a soma ainda necessária seja $s$. Se a próxima peça tem $n$ lados, as parcelas restantes são todas no máximo $1/n$. Logo $s\le j/n$, ou $n\le j/s$. A última parcela tem de ser exatamente $s$. Esse limite permite fazer uma lista finita.

Por exemplo, com três peças e a primeira triangular sobra $1/2-1/3=1/6$ para as duas restantes. A segunda precisa ter mais de seis lados, pois ainda falta somar uma parcela positiva. O limite anterior dá $n_2\le2/(1/6)=12$. Experimente os seis inteiros de 7 a 12. Para 7, resta $1/6-1/7=1/42$. Para 11, o último número de lados teria de ser $66/5$, impossível. A conta completa, já sem os três casos regulares, dá as seguintes listas.

| Peças | Combinações antes de ordenar em torno do vértice |
| --- | --- |
| 3 | $(3,7,42)$, $(3,8,24)$, $(3,9,18)$, $(3,10,15)$, $(3,12,12)$, $(4,5,20)$, $(4,6,12)$, $(4,8,8)$, $(5,5,10)$ |
| 4 | $(3,3,4,12)$, $(3,3,6,6)$, $(3,4,4,6)$ |
| 5 | $(3,3,3,3,6)$, $(3,3,3,4,4)$ |
| 6 | Nenhuma mistura |

:::tente
Refaça a parte da tabela com três peças em que a menor é um quadrado.
:::resposta
Faltam $1/2-1/4=1/4$ para duas peças. A segunda precisa ter de 5 a 8 lados. Com 5 sobra $1/20$, com 6 sobra $1/12$, com 7 sobra $3/28$ e com 8 sobra $1/8$. O caso de 7 exigiria $28/3$ lados. Restam $(4,5,20)$, $(4,6,12)$ e $(4,8,8)$.
:::

## Por que alguns encaixes não cobrem o plano

Tente repetir $3,7,42$ em volta de um triângulo. Se o primeiro lado toca um heptágono, o segundo tem de tocar um polígono de 42 lados, pois cada canto deve repetir as três peças. Pelo mesmo motivo, o terceiro lado toca um heptágono. Na volta ao início haverá dois heptágonos junto do mesmo canto. A soma dos ângulos passou no teste, mas a repetição falhou.

O argumento vale sempre que um polígono com número ímpar de lados precisa alternar dois tipos de vizinhos. Assim caem os quatro primeiros trios da tabela. Em $4,5,20$ é o pentágono que teria de alternar quadrados e polígonos de 20 lados. Em $5,5,10$ cada pentágono teria de alternar pentágonos e decágonos.

Para quatro peças, separamos as ordens possíveis. Em $3,3,6,6$ e em $3,3,4,12$, todo canto de um triângulo exige um triângulo de um lado e uma peça de outro tipo do outro. Alternar “triângulo” e “outra peça” em três lados é impossível. A ordem $3,4,3,12$ exige alternar quadrados e dodecágonos no triângulo, e $3,4,4,6$ exige alternar quadrados e hexágonos. Sobram $3,6,3,6$ e $3,4,6,4$.

Com cinco peças, os dois quadrados de $3,3,3,4,4$ podem ficar juntos ou separados. Juntando essas duas possibilidades à de quatro triângulos e um hexágono, chegamos às três últimas figuras da tabela ilustrada. Ao todo são oito ordens que ainda precisamos realizar no plano.

### Como repetir os desenhos

Em uma malha regular de quadrados, corte cada canto à mesma distância $t$ do vértice nos dois lados. O novo lado inclinado tem comprimento $t\sqrt2$. Se o lado original media $L$, escolha $L-2t=t\sqrt2$, isto é, $t=L/(2+\sqrt2)$. O que sobrou em cada quadrado foi um octógono regular. Quatro cantos recortados formam a abertura quadrada comum aos vizinhos. Obtemos $4,8,8$.

Faça o mesmo numa malha de hexágonos regulares. O ângulo de $120^\circ$ no canto dá um corte de comprimento $t\sqrt3$, pois a metade do corte mede $t\sin60^\circ$. Agora $t=L/(2+\sqrt3)$ produz dodecágonos e os três cantos retirados de cada encontro dão um triângulo. É $3,12,12$. Se ligarmos os próprios pontos médios dos lados dos hexágonos, cada peça central será outro hexágono e os espaços entre elas serão triângulos. Surge $3,6,3,6$.

Para fazer $3,4,6,4$, afaste igualmente os centros dos hexágonos de uma colmeia, conservando as peças paralelas e com o mesmo tamanho, até que caiba um quadrado entre lados vizinhos. Sobram aberturas triangulares de lados iguais aos dos quadrados. Para obter $4,6,12$, use dodecágonos nesse mesmo arranjo de centros e ponha os quadrados em lados alternados de cada dodecágono. Entre três peças grandes restam seis lados iguais, três de quadrados e três de dodecágonos. Cada ângulo da abertura mede $360^\circ-90^\circ-150^\circ=120^\circ$. Ela recebe um hexágono regular.

### As três maneiras com cinco peças

A construção em fileiras já deu $3,3,3,4,4$. Para separar os quadrados como em $3,3,4,3,4$, marque seus centros em uma malha quadrada. Comece com uma diagonal horizontal em cada peça. Gire as peças como num tabuleiro de xadrez, $15^\circ$ para a direita numa cor e $15^\circ$ para a esquerda na outra. Se o centro dista $R$ de uma ponta, deixe entre centros vizinhos a distância $2R\cos15^\circ$. As pontas voltadas uma para a outra coincidem, pois os avanços são iguais e os desvios laterais também.

Em cada célula da malha dos centros sobra um losango com os quatro lados dados pelos quadrados. Nas pontas compartilhadas, as direções para os dois centros formam $150^\circ$ de um lado e $210^\circ$ do outro. Tirando os dois meios ângulos retos dos quadrados, sobram $60^\circ$ e $120^\circ$. A diagonal menor divide cada losango em dois triângulos equiláteros. Assim um dos espaços entre os quadrados recebe um triângulo e o outro, dois.

Finalmente, use uma malha triangular de lados unitários. Numere os vértices por $(i,j)$, contando passos ao longo de duas direções que formam $60^\circ$. Marque os pontos em que $i+3j$ é múltiplo de 7. Ao redor de cada marca, apague os seis segmentos que partem dela. Os seis triângulos unidos formam um hexágono regular.

Para conferir a última construção, observe que os seis passos vizinhos variam $i+3j$ de $1,-1,3,-3,2,-2$. São exatamente os seis restos não nulos na divisão por 7, tomando os negativos pelos restos correspondentes. Portanto nenhuma marca tem vizinha marcada e cada ponto restante tem exatamente uma. Em torno dele, dois dos seis triângulos foram reunidos no mesmo hexágono e os quatro restantes seguem intactos. Temos $3,3,3,3,6$ em todo vértice.

:::tente
Dois desenhos apresentam dois triângulos e dois hexágonos em cada canto. Um põe os triângulos lado a lado. O outro alterna triângulos e hexágonos. Por que o teste dos ângulos não decide qual deles funciona?
:::resposta
A soma vale $2\cdot60^\circ+2\cdot120^\circ=360^\circ$ nas duas ordens. Com os triângulos juntos, cada triângulo teria de alternar lados encostados em triângulos e em hexágonos. Depois de três passos, a alternância falha. Com as peças alternadas, cada triângulo tem três vizinhos hexagonais, o que se realiza ligando os pontos médios na colmeia.
:::
