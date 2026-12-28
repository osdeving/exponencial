---
id: spatial-solids
topicId: spatial-geometry
title: Sólidos Geométricos e Planificações
difficulty: Fácil
estimatedMinutes: 55
order: 1
summary: Relacionar a forma de um sólido às peças de sua planificação.
status: ready
goals:
  - Relacionar a forma de um sólido às peças de sua planificação
prerequisites:
tags:
canonicalIds:
  - GEO.10.01
  - GEO.10.03
  - GEO.10.04
  - GEO.10.05
  - GEO.10.07
  - GEO.10.08
  - GEO.10.10
  - GEO.10.15
  - GEO.10.02
  - GEO.10.13
---
## Sólidos Geométricos e Planificações

Uma caixa fechada aberta pelas arestas produz uma **planificação**. Ao dobrar, duas bordas do papel podem formar uma só aresta do sólido. Num poliedro convexo, as faces são polígonos e todo segmento entre dois pontos do sólido permanece nele.

Um prisma de base com $n$ lados tem duas bases congruentes e paralelas e $n$ paralelogramos laterais. Numa pirâmide há uma base e $n$ triângulos unidos num vértice. Os cinco poliedros regulares convexos são o tetraedro, o cubo, o octaedro, o dodecaedro e o icosaedro. Em cada um as faces são polígonos regulares congruentes e os vértices têm a mesma configuração.

Em um cilindro circular reto, a lateral se abre em retângulo e as bases são discos. A lateral de um cone circular reto se abre num setor de disco. A superfície esférica não pode ser achatada inteira sem deformação, como se percebe ao tentar alisar a casca de uma laranja.

### Contagem sem dobrar o papel

Um prisma triangular tem duas bases de três lados e três faces de quatro lados. Somando as bordas, obtemos $2\cdot3+3\cdot4=18$. Cada aresta pertence a duas faces. Logo o prisma tem $9$ arestas. São ainda $5$ faces e $6$ vértices.

Seis quadrados iguais não formam automaticamente uma planificação de cubo. Com os seis em uma única tira reta, após quatro dobras as faces começam a se sobrepor.

## A relação de Euler

Conte no cubo os vértices $V=8$, as arestas $E=12$ e as faces $F=6$. O resultado $8-12+6=2$ também vale na pirâmide de base quadrada, com $5-8+5=2$.

Para todo poliedro convexo, $V-E+F=2$. Imagine retirar uma face e estender o restante da superfície em um desenho plano sem cruzamentos. A região exterior representa a face retirada. Se uma aresta separa duas regiões distintas, apague-a. As regiões se fundem e tanto $E$ quanto $F$ diminuem de uma unidade. A diferença permanece a mesma.

Enquanto houver um ciclo fechado é possível continuar. Sobrará uma rede ligada sem ciclos, chamada árvore, com apenas a região exterior. Numa árvore com mais de um vértice, a extremidade de um caminho de comprimento máximo tem só uma aresta incidente. Retire essa ponta e sua aresta. Desta vez $V$ e $E$ diminuem juntos. Ao fim, há um vértice e uma região, resultando em $1-0+1=2$. A justificativa depende da forma da superfície. Não aplique essa contagem automaticamente a poliedros com túneis.

## Sólidos obtidos por rotação

Gire uma região retangular de lados $3$ e $5$ em torno do lado de comprimento $5$. Em cada altura, um segmento de comprimento $3$ varre um disco de raio $3$. Obtém-se um cilindro de altura $5$. Girar o mesmo retângulo em torno do outro lado produz um cilindro diferente.

Ao girar um triângulo retângulo em torno de um cateto, os raios dos discos diminuem até zero, formando um cone. Girar um semidisco em torno de seu diâmetro gera uma esfera maciça. A distinção entre a região e seu contorno importa. Girando apenas o arco semicircular, obtemos a superfície da esfera.

### Por que a lista de poliedros regulares é tão curta?

Três quadrados que se encontram num canto do cubo somam $270^\circ$. Um quarto quadrado completaria $360^\circ$ e os quatro ficariam planos. Em cada vértice de um poliedro convexo, a soma dos ângulos das faces deve ficar abaixo de uma volta. Precisamos ainda de pelo menos três faces para formar um canto.

Com triângulos equiláteros, cada um contribui com $60^\circ$. Cabem três, quatro ou cinco em torno de um vértice. São as configurações do tetraedro, do octaedro e do icosaedro. Com quadrados, só cabem três. Com pentágonos regulares, cada ângulo mede $108^\circ$ e três somam $324^\circ$. É o caso do dodecaedro. A partir do hexágono regular cada ângulo mede pelo menos $120^\circ$, o que elimina os polígonos restantes.

A contagem restringe as possibilidades. Podemos conferir uma delas por Euler. Com três pentágonos em cada vértice, contar pontas das faces dá $5F=3V$. Contar suas bordas dá $5F=2E$. Substituindo em $V-E+F=2$, resulta $5F/3-5F/2+F=2$, isto é, $F/6=2$. São doze faces.

### Contar as diagonais de um prisma

Um segmento entre dois vértices que não pertencem a uma mesma face é uma diagonal do sólido. Num prisma pentagonal, escolha um vértice da base inferior. Não podemos ligá-lo a nenhum outro da própria base para formar uma diagonal do sólido. Dos cinco vértices superiores, o que fica na mesma aresta lateral e os dois vizinhos desse vértice compartilham faces com o escolhido. Sobram dois.

Como há cinco escolhas para a ponta inferior, temos $5\cdot2=10$ diagonais do sólido. Cada uma foi contada uma única vez, sempre de baixo para cima. Para bases de $n$ lados obtemos $n(n-3)$. O prisma triangular, por exemplo, não tem diagonais do sólido, embora tenha diagonais nas faces laterais.

:::tente
Quantos vértices e arestas tem esse dodecaedro?
:::resposta
As doze faces dão $60$ ocorrências de pontas e $60$ de bordas. Cada vértice aparece três vezes e cada aresta, duas. Logo $V=20$ e $E=30$.
:::

## Meridianos, paralelos e o raio de uma latitude

Passe uma haste pelo centro de uma bola de raio $R$. A reta da haste é o eixo. Suas duas saídas na superfície são os polos. Um plano pelo centro perpendicular ao eixo corta a superfície numa circunferência de raio $R$, o **equador**. Qualquer plano que contenha o eixo também produz uma circunferência de raio $R$. Uma de suas metades de polo a polo é um **meridiano**.

Corte agora a superfície por um plano paralelo ao equador, à altura $h$ em relação ao centro, com $\lvert h\rvert<R$. A seção circular, chamada **paralelo**, tem raio $\rho$. O raio da bola até um ponto da seção, o trecho do eixo até o plano e o raio $\rho$ formam um triângulo retângulo. Assim, $\rho^2+h^2=R^2$. No equador o paralelo tem raio máximo. À medida que o corte se aproxima de um polo, o raio diminui até zero.

![Em uma seção meridiana, o raio R, a altura h e o raio do paralelo formam um triângulo retângulo. O ângulo no centro mede a latitude.](/content-assets/geometria/latitude.svg)

A **latitude** $\varphi$ mede o ângulo que o raio até o ponto faz com o plano do equador, com sinal positivo ao norte e negativo ao sul. Pelo mesmo triângulo, $h=R\sin\varphi$ e $\rho=R\cos\varphi$. A **longitude** $\lambda$ mede em torno do eixo o afastamento angular do meridiano de referência. Em cada polo todos os meridianos se encontram e a longitude não é única.

Tome uma esfera de raio $12$ cm. No paralelo de latitude $60^\circ$, temos $\rho=12\cos60^\circ=6$ cm. Uma diferença de longitude de $90^\circ$ corresponde a um quarto da volta nesse paralelo. O percurso mede $2\pi\cdot6/4=3\pi$ cm. No equador, a mesma diferença de longitude dá $6\pi$ cm. Em ambos os casos o ângulo que medimos em torno do eixo foi o mesmo.

:::tente
Uma esfera de raio $10$ cm é cortada por um plano $6$ cm acima do centro, paralelo ao equador. Quanto mede o arco de $120^\circ$ ao longo do paralelo? E se o corte for feito $6$ cm abaixo?
:::resposta
O raio do paralelo vale $\sqrt{100-36}=8$ cm. Uma abertura de $120^\circ$ dá um terço da volta, portanto $16\pi/3$ cm. Trocar $h=6$ por $h=-6$ conserva $h^2$ e, assim, conserva o comprimento. Os dois paralelos estão em hemisférios opostos.
:::

## Arco de paralelo e arco de círculo máximo

Em uma esfera, chamamos **círculo máximo** à seção por um plano que passa pelo centro. O equador é um exemplo. Dois pontos distintos que não sejam antipodais, isto é, que não estejam em extremidades opostas de um diâmetro, determinam com o centro um único plano. O menor arco desse círculo máximo liga os pontos pelo caminho mais curto na superfície.

Volte à esfera de raio $12$ cm. Tome dois pontos de latitude $60^\circ$ em longitudes opostas. Pelo paralelo, a meia-volta mede $\pi\cdot6=6\pi$ cm. Pelo meridiano que passa pelos dois pontos, subimos $30^\circ$ até o polo e descemos outros $30^\circ$. Esse arco de $60^\circ$ mede apenas $2\pi\cdot12/6=4\pi$ cm.

### Dois pontos quaisquer

Para medir a abertura no centro, coloque o eixo da esfera na vertical e a longitude zero na direção positiva de $x$. As coordenadas de um ponto são

$(R\cos\varphi\cos\lambda,\ R\cos\varphi\sin\lambda,\ R\sin\varphi)$.

De fato, a terceira coordenada é a altura. As duas primeiras decompõem o raio do paralelo nas direções horizontais. O produto escalar dos dois raios dividido por $R^2$ fornece o cosseno do ângulo central $\gamma$. Somando os três produtos de coordenadas e aplicando a identidade do cosseno da diferença, resulta

$\cos\gamma=\sin\varphi_1\sin\varphi_2+\cos\varphi_1\cos\varphi_2\cos(\lambda_1-\lambda_2)$.

Escolha $\gamma$ de zero a meia-volta. O arco menor mede $2\pi R\cdot\gamma/360^\circ$ se usamos graus, ou $R\gamma$ se usamos radianos. No segundo modo, uma volta mede $2\pi$. Para pontos opostos o ângulo é meia-volta e qualquer semicírculo máximo entre os pontos tem o mesmo comprimento.

### Por que o arco menor é mínimo

Considere um desvio por um terceiro ponto $T$. Ponha temporariamente o polo em $T$ e chame de $\alpha,\beta$ os ângulos centrais de cada extremo até $T$. As novas latitudes são $\pi/2-\alpha$ e $\pi/2-\beta$ em radianos. Sendo $\delta$ a diferença de longitude, a fórmula obtida acima dá

$\cos\gamma=\cos\alpha\cos\beta+\sin\alpha\sin\beta\cos\delta$.

Como os senos são não negativos e $\cos\delta\ge-1$, temos $\cos\gamma\ge\cos(\alpha+\beta)$. Se $\alpha+\beta\le\pi$, o cosseno decresce nessa faixa e segue $\gamma\le\alpha+\beta$. Se a soma ultrapassa $\pi$, a desigualdade já vale porque $\gamma\le\pi$. Para um ponto situado no polo ou em seu oposto, basta observar que o seno correspondente é zero. Uma parada intermediária não encurta o arco. Aplicando o argumento repetidamente, nenhuma cadeia de arcos máximos menores pode encurtá-lo.

O resultado alcança também uma curva contínua de comprimento finito. Divida-a em trechos tão pequenos que os ângulos centrais sejam todos menores que $\varepsilon$. Para uma abertura $t$ em radianos, a corda mede $2R\sin(t/2)$ e o arco, $Rt$. A razão entre corda e arco tende a $1$ quando $t$ tende a zero. Isso decorre da comparação entre o triângulo inscrito, o setor e o triângulo tangente no círculo unitário, que dá $\sin x\le x\le\tan x$ para $0<x<\pi/2$. Assim $\cos x\le\sin x/x\le1$. A soma das cordas é no máximo o comprimento da curva, e a soma dos arcos é pelo menos $R\gamma$. Logo o comprimento da curva é pelo menos $\cos(\varepsilon/2)R\gamma$ para $\varepsilon$ pequeno. Fazendo $\varepsilon$ diminuir até zero, obtemos o limite $R\gamma$, alcançado pelo próprio arco.

:::tente
Qual é a distância mínima sobre a esfera de raio $12$ entre dois pontos de latitude $45^\circ$ norte cujas longitudes diferem em $90^\circ$? Compare com o percurso pelo paralelo.
:::resposta
O termo que contém $\cos90^\circ$ se anula. Resta $\cos\gamma=\sin^245^\circ=1/2$, portanto $\gamma=60^\circ$. O arco máximo menor mede $4\pi$. Pelo paralelo de raio $12\cos45^\circ=6\sqrt2$, o quarto de volta mede $3\sqrt2\pi$, maior porque $(3\sqrt2)^2=18>16=4^2$.
:::
