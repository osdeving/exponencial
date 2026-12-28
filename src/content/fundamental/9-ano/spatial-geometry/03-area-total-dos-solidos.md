---
id: spatial-area
topicId: spatial-geometry
title: Área Total dos Sólidos
difficulty: Médio
estimatedMinutes: 28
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
