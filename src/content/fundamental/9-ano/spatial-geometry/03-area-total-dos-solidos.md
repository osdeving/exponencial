---
id: spatial-area
topicId: spatial-geometry
title: Área Total dos Sólidos
difficulty: Médio
estimatedMinutes: 59
order: 3
summary: Calcular áreas de superfícies pela decomposição em figuras planas.
status: ready
goals:
  - Calcular áreas de superfícies pela decomposição em figuras planas
prerequisites:
tags:
canonicalIds:
  - GEO.10.11
  - GEO.08.13
  - GEO.08.14
  - GEO.10.14
---
## Área Total dos Sólidos

Pense na quantidade de papel para revestir uma caixa. Num paralelepípedo retângulo de dimensões $a,b,c$, cada face tem outra igual do lado oposto. A área total é $2(ab+ac+bc)$.

Para um prisma reto, abra a faixa lateral. A largura é a soma dos lados da base, isto é, o perímetro $p$, e a altura é $h$. A área lateral é $ph$. Para fechar a peça acrescente duas áreas de base. A mesma construção no cilindro circular reto dá $2\pi rh+2\pi r^2$.

Num cone circular reto de geratriz $g$, o setor lateral tem raio $g$ e arco $2\pi r$. Ele ocupa a fração $r/g$ do disco de raio $g$. Sua área é portanto $\pi rg$. Para incluir a base, some $\pi r^2$.

### Lata aberta

Uma lata cilíndrica de raio $3$ cm e altura $8$ cm perdeu a tampa. A lateral mede $2\pi\cdot3\cdot8=48\pi$ cm². O fundo mede $9\pi$ cm². A superfície restante mede $57\pi$ cm², contando o material de um só lado.

Quando dois cubos são colados por uma face inteira, perdem-se duas faces da superfície externa, uma de cada cubo.

## A lateral do cone na planificação

Ao abrir a lateral de um cone circular reto ao longo de uma geratriz, obtemos um setor circular. Seu raio é o comprimento $g$ da geratriz, e seu arco mede exatamente o comprimento da circunferência da base do cone.

Num círculo de raio $R$, um ângulo central de $\alpha$ graus ocupa a fração $\alpha/360$ de uma volta, para $0\le\alpha\le360$. Setores determinados por ângulos iguais se sobrepõem por rotação. Por isso a mesma fração se aplica ao comprimento do arco e à área do setor. Para frações racionais, basta dividir a volta em partes iguais. Para as demais, aproximamos o ângulo por essas divisões.

$$
L=\frac{\alpha}{360}\,2\pi R,\qquad
A=\frac{\alpha}{360}\,\pi R^2.
$$

Daí $A=LR/2$. Se a base do cone tem raio $r=3$ e a geratriz mede $g=5$, o arco mede $6\pi$. O círculo de raio $5$ tem comprimento $10\pi$. A fração utilizada é $3/5$ e o ângulo do setor é $216^\circ$. A lateral mede $6\pi\cdot5/2=15\pi$ unidades quadradas. Somar a base de área $9\pi$ dá $24\pi$.

## Por dentro ou por fora

Uma esfera inscrita num cubo tangencia as seis faces por dentro. Se a aresta mede $6$, a distância entre duas faces opostas é o diâmetro da esfera, logo o raio é $3$. Nesse caso o cubo está circunscrito à esfera.

Na situação inversa, o cubo está inscrito na esfera e os oito vértices pertencem à superfície esférica. O diâmetro passa por dois vértices opostos. Pela aplicação de Pitágoras na face e depois no espaço, seu quadrado vale $6^2+6^2+6^2=108$. O raio da esfera circunscrita é $3\sqrt3$. Trocar as figuras de lugar altera o segmento usado como diâmetro.

### Uma pirâmide de papel

Para fazer uma pirâmide de base quadrada com lado $10$ cm e altura $12$ cm, é preciso cortar quatro triângulos. Suponha que o vértice superior fique exatamente sobre o centro da base. Quanto deve medir a altura de cada triângulo?

Chame o vértice de $V$, o centro da base de $O$ e o meio de um dos lados de $M$. O segmento $VO$ mede $12$ e é perpendicular à base. Do centro ao meio do lado há $5$ cm. No triângulo retângulo $VOM$ obtemos $VM^2=12^2+5^2=169$, logo $VM=13$ cm.

Nas duas extremidades desse lado da base, as arestas que chegam a $V$ têm a mesma medida, pois as duas extremidades estão igualmente distantes de $O$. A face lateral é, portanto, um triângulo isósceles. Sua mediana $VM$ é também a altura, chamada apótema da pirâmide regular.

Cada face ocupa $10\cdot13/2=65$ cm². As quatro ocupam $260$ cm² e a base acrescenta $100$ cm². São $360$ cm² de papel, sem as abas de colagem.

### A área da superfície esférica

Considere uma camada uniforme de espessura pequena $t$ em torno de uma esfera de raio $R$. Seu volume é a diferença entre dois volumes esféricos. Pela fórmula obtida com o princípio de Cavalieri, essa diferença vale

$\frac{4\pi}{3}((R+t)^3-R^3)$.

Em uma placa plana de espessura uniforme, dividir o volume pela espessura devolve a área da base. Para a superfície esférica, podemos medir a área pelo limite dessa razão quando a camada se torna cada vez mais fina. Trata-se de uma definição por aproximação da área de uma superfície curva. Expandindo o cubo e dividindo por $t>0$, obtemos

$4\pi R^2+4\pi Rt+\frac{4\pi}{3}t^2$.

Os termos que contêm $t$ tendem a zero. O valor limite, $4\pi R^2$, equivale à área de quatro discos do mesmo raio. A esfera inscrita no cubo anterior tem, portanto, superfície de área $36\pi$, e a circunscrita tem área $108\pi$. A razão entre seus raios é $\sqrt3$ e a razão entre as áreas é $3$.

:::tente
O que ocorreria se cortássemos as faces com altura $12$ cm e base $10$ cm?
:::resposta
Montaríamos uma pirâmide mais baixa. Como $VM=12$ e $OM=5$, sua altura seria $\sqrt{12^2-5^2}=\sqrt{119}$ cm.
:::

## A área de uma faixa da esfera por troncos de cone

A camada de espessura pequena deu $4\pi R^2$ para a área esférica. Podemos conferir a resposta medindo diretamente a superfície por faixas. O resultado resolve ainda um problema de pintura. Numa esfera de raio $10$ cm, uma faixa em torno do equador de altura $2$ cm ocupa a mesma área que a calota formada pelos últimos $2$ cm junto ao polo?

Corte a esfera por um plano que contenha seu eixo. No semicírculo do corte, marque dois pontos próximos $P,Q$ e substitua o pequeno arco pela corda $PQ$ de comprimento $g$. Ao girá-la em torno do eixo, obtemos a lateral de um tronco de cone. Se as distâncias das pontas ao eixo são $r_1,r_2$, a área lateral vale $\pi(r_1+r_2)g$.

Para justificar essa fórmula, prolongue a lateral até o vértice. Se os dois cones assim obtidos têm geratrizes $G_1>G_2$ e raios $r_1>r_2$, a área que procuramos é $\pi(r_1G_1-r_2G_2)$. Pela semelhança, $r_1G_2=r_2G_1$. Podemos, portanto, escrever a diferença como $\pi(r_1+r_2)(G_1-G_2)$. A diferença das geratrizes é $g$. Quando os raios são iguais, obtemos um cilindro e a expressão ainda vale. Se um raio é zero, recuperamos um cone.

### O ponto médio da corda

Seja $M$ o meio de $PQ$ e seja $d$ a distância do centro da esfera a $M$. A distância de $M$ ao eixo é $(r_1+r_2)/2$. O segmento do centro a $M$ é perpendicular à corda. Se a corda faz ângulo $\theta$ com a vertical, esse segmento faz o mesmo ângulo com a horizontal. A distância de $M$ ao eixo é, portanto, $d\cos\theta$. A altura vertical da faixa é $h=g\cos\theta$. Substituindo na fórmula do tronco, obtemos

$\pi(r_1+r_2)g=2\pi d\,g\cos\theta=2\pi d h$.

Divida agora o arco inteiro da faixa em muitas cordas. Chamando a maior delas de $\ell$, todas as distâncias $d$ ficam entre $\sqrt{R^2-\ell^2/4}$ e $R$, pois $d^2+(g/2)^2=R^2$. Se a faixa toda tem altura $H$, as alturas pequenas somam $H$. Logo a soma das áreas laterais fica entre

$2\pi H\sqrt{R^2-\ell^2/4}$ e $2\pi HR$.

Quando as cordas se tornam arbitrariamente pequenas, os dois limites coincidem. A área da faixa é $2\pi RH$, mesmo quando uma de suas extremidades chega ao polo. Para a esfera inteira, $H=2R$ devolve $4\pi R^2$. Tanto a faixa equatorial como a calota do exemplo ocupam $2\pi\cdot10\cdot2=40\pi$ cm². Perto do polo a volta é menor, porém a superfície se inclina mais em relação à vertical.

:::tente
Num globo de raio $R$, que fração da superfície fica entre as latitudes $30^\circ$ sul e $30^\circ$ norte? E qual fração fica ao norte de $30^\circ$ norte?
:::resposta
As alturas dos dois paralelos são $-R\sin30^\circ=-R/2$ e $R/2$. A faixa central tem altura $R$, logo área $2\pi R^2$, metade da esfera. A calota norte tem altura $R-R/2=R/2$ e área $\pi R^2$, um quarto da superfície.
:::

## Da malha de coordenadas à definição de área de superfície

Ao medir um pedaço de superfície lisa, a malha que desenhamos no papel pode se deformar ao ser transportada para a superfície. Considere uma posição $X(u,v)$ no espaço, descrita por dois parâmetros. Mantendo $v$ fixo e variando $u$ de uma quantidade pequena $\Delta u$, o deslocamento dividido por $\Delta u$ aproxima a direção tangente com sua escala. Chamamos o vetor limite de derivada parcial $X_u$. A variação do outro parâmetro fornece $X_v$.

Uma célula pequena tem como aproximação no plano tangente o paralelogramo de lados $X_u\Delta u$ e $X_v\Delta v$. A área desse paralelogramo vale

$\lVert X_u\times X_v\rVert\Delta u\Delta v$.

Aqui o produto vetorial tem módulo igual ao produto dos comprimentos pelo seno do ângulo entre as direções, isto é, base vezes altura. Se as direções são perpendiculares, basta multiplicar seus comprimentos. Definimos a área de uma superfície regular parametrizada pelo limite das somas dessas áreas tangentes quando a maior dimensão das células tende a zero. Essa soma limite é uma **integral de superfície**.

Exigimos nesta construção que as derivadas sejam contínuas e que os dois vetores tangentes sejam independentes no interior da malha. Assim o fator de área é contínuo e, em cada retângulo fechado regular, a diferença entre usar seu maior e seu menor valor em cada célula tende a zero com o refinamento. A parametrização deve percorrer cada parte uma só vez, salvo fronteiras de área nula. Se a mesma superfície for varrida duas vezes, a soma contará sua área em dobro.

### A esfera medida pela altura e pela longitude

Use como parâmetros a longitude $\lambda$ em radianos e a altura $z$ acima ou abaixo do equador. O raio do paralelo é $\rho=\sqrt{R^2-z^2}$. A posição na esfera é

$X(\lambda,z)=(\rho\cos\lambda,\rho\sin\lambda,z)$.

Um aumento pequeno de longitude percorre o paralelo à razão de $\rho$ unidades de comprimento por radiano. O vetor tangente correspondente tem módulo $\rho$. Para variar $z$ com a longitude fixa, andamos pelo meridiano, direção perpendicular à primeira. Precisamos calcular a razão entre o avanço no meridiano e a subida vertical.

Em duas alturas $z$ e $z+\Delta z$, escreva $\rho$ e $\rho'$ para os respectivos raios. A diferença dos quadrados fornece

$(\rho'-\rho)(\rho'+\rho)=-2z\Delta z-(\Delta z)^2$.

Divida por $\Delta z(\rho'+\rho)$ e deixe $\Delta z$ tender a zero. Para $\lvert z\rvert<R$, o quociente $(\rho'-\rho)/\Delta z$ tende a $-z/\rho$. A cada unidade de subida, a variação horizontal instantânea tem, em módulo, essa razão absoluta. Pelo teorema de Pitágoras, o vetor tangente do meridiano tem módulo $\sqrt{1+z^2/\rho^2}=R/\rho$.

O fator de área é, portanto, $\rho(R/\rho)=R$, constante. Uma região com largura angular $\Delta\lambda$ e altura $H$ ocupa exatamente $R\Delta\lambda H$. Para a volta inteira, recuperamos $2\pi RH$. Podemos aproximar os polos pelas alturas internas, pois a área que falta, de altura total $\varepsilon$, é $2\pi R\varepsilon$ pelo cálculo independente dos troncos. Ela desaparece no limite.

Na esfera, a soma das áreas tangentes, a aproximação por troncos e a razão entre volume da camada e espessura concordam. O cálculo explica também por que projetar os paralelos sobre um cilindro de raio $R$, mantendo a altura e a longitude, conserva áreas. No cilindro a largura correspondente é $R\Delta\lambda$ e a altura é $H$. Os comprimentos em cada direção, separadamente, podem mudar.

:::tente
Um globo de raio $12$ cm será pintado entre duas longitudes que diferem em $45^\circ$ e entre as alturas $-3$ e $5$ cm. Que área receberá tinta?
:::resposta
A abertura é um oitavo de volta, ou $\pi/4$ radianos. A altura total é $5-(-3)=8$ cm. A área vale $12\cdot(\pi/4)\cdot8=24\pi$ cm². Também podemos calcular a faixa inteira, $2\pi\cdot12\cdot8=192\pi$ cm², e tomar a oitava parte.
:::
