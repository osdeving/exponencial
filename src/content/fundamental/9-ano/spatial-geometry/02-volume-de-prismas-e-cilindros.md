---
id: spatial-volume
topicId: spatial-geometry
title: Volume de Prismas e Cilindros
difficulty: Médio
estimatedMinutes: 28
order: 2
summary: Relacionar o volume às áreas dos cortes feitos paralelamente à base.
status: ready
goals:
  - Relacionar o volume às áreas dos cortes feitos paralelamente à base
prerequisites:
tags:
canonicalIds:
  - GEO.10.12
  - GEO.10.06
  - GEO.10.09
---
## Volume de Prismas e Cilindros

Uma caixa de base $3$ por $4$ e altura $5$ contém cinco camadas de doze cubos unitários. O volume é $12\cdot5=60$. Dividir as arestas em unidades menores estende a contagem a medidas fracionárias, e aproximações cada vez mais finas justificam a fórmula para medidas reais.

O princípio de Cavalieri afirma que dois sólidos entre planos paralelos, com cortes de mesma área em cada altura, têm o mesmo volume. Em qualquer prisma ou cilindro, cada corte paralelo à base tem a mesma área $B$ da base. Uma caixa com essa área de base e altura $h$ dá então $V=Bh$. No cilindro circular, $B=\pi r^2$.

Para comparar, uma pirâmide e um cone com a mesma altura e área de base têm cortes proporcionais ao quadrado da distância ao vértice. A soma dessas camadas dá um terço do volume do prisma. Dividindo a altura em $n$ partes, a fração aproximada é $(1^2+\cdots+n^2)/n^3$. Pela soma dos quadrados $n(n+1)(2n+1)/6$, essa fração tende a $1/3$.

### Capacidade de um reservatório

Um cilindro de raio interno $2$ dm e altura útil $5$ dm comporta $\pi\cdot 2^2\cdot 5=20\pi$ dm³. Como cada decímetro cúbico equivale a um litro, a capacidade é de cerca de $62{,}8$ L.

No prisma oblíquo, use a altura perpendicular entre as bases. A aresta lateral inclinada é maior que essa altura.

## Cortes em prismas e cilindros

Um corte paralelo à base de um prisma ou cilindro produz uma porção de base igual à original e volume $Bh$, sendo $h$ a distância perpendicular entre os planos. Num corte inclinado, a altura varia ao longo da base.

Considere um prisma reto de base retangular ou um cilindro circular reto. Corte-o por um plano inclinado que atravesse todas as geratrizes, acima da base inferior. A parte abaixo do corte é um tronco. Se as alturas extremas medem $3$ e $7$, a altura no centro mede $5$. Isso ocorre porque um plano varia linearmente ao longo de um segmento.

Cada ponto da base tem um correspondente do outro lado do centro. A soma das duas alturas é constante. Juntando o tronco e uma cópia invertida com os pontos opostos alinhados, forma-se um sólido completo de altura $3+7=10$. Logo o tronco tem volume $5B$. Para uma base circular de raio $2$, o volume é $5\cdot4\pi=20\pi$. Esse argumento da média das alturas extremas requer simetria central da base.

## Cortes paralelos em pirâmides e cones

Uma pirâmide ou um cone de altura $H$ e base de área $B$ tem volume $BH/3$. Uma justificativa por fatias parte da semelhança. À distância $tH$ do vértice, com $0\le t\le1$, a seção paralela tem área $t^2B$. Ao dividir a altura em $N$ partes iguais, a soma dos volumes das fatias aproximadas pela maior face vale

$$
\frac{BH}{N^3}(1^2+2^2+\cdots+N^2).
$$

A soma dos quadrados é $N(N+1)(2N+1)/6$, como se verifica somando as diferenças $(j+1)^3-j^3=3j^2+3j+1$ e usando $1+\cdots+N=N(N+1)/2$. A soma das fatias maiores se aproxima de $BH/3$. As menores diferem destas apenas por $BH/N$, que se aproxima de zero. O volume fica entre as duas somas.

Corte agora paralelamente à base e retire a ponta. As bases do tronco têm áreas $B>b>0$ e a altura restante é $h$. A ponta tem altura $kH$, com $k=\sqrt{b/B}$, pois a razão entre áreas é o quadrado da razão entre comprimentos. Subtraindo os volumes,

$$
V=\frac{BH}{3}(1-k^3)
=\frac h3(B+\sqrt{Bb}+b),
$$

já que $h=H(1-k)$ e $1-k^3=(1-k)(1+k+k^2)$.

Para uma pirâmide de bases quadradas de lados $6$ e $2$ e altura restante $3$, obtemos $V=(3/3)(36+12+4)=52$. Para um tronco de cone de raios $R$ e $r$, basta usar $B=\pi R^2$ e $b=\pi r^2$. O resultado é $\pi h(R^2+Rr+r^2)/3$.

### Uma comparação de volumes para a esfera

Coloque uma semiesfera maciça de raio $R$ com a face plana sobre a mesa. Ao lado, ponha um cilindro de raio e altura iguais a $R$. Retire de dentro dele um cone cujo vértice está no centro da base inferior e cuja base coincide com a tampa.

Passe um plano horizontal pela altura $z$, medida desde a mesa. Na semiesfera vemos um disco. Seu raio $\rho$, a altura $z$ e o raio $R$ formam um triângulo retângulo numa seção pelo eixo. Logo $\rho^2=R^2-z^2$ e o disco tem área $\pi(R^2-z^2)$.

No cilindro, a abertura deixada pelo cone tem raio $z$. Isso decorre da semelhança, pois o raio do cone inteiro é igual à sua altura. O material restante ocupa uma coroa de área $\pi R^2-\pi z^2$. Em toda altura entre $0$ e $R$ os dois cortes têm áreas iguais, ainda que seus formatos sejam diferentes.

Por Cavalieri, a semiesfera tem o volume do cilindro menos o do cone, ou seja, $\pi R^3-\pi R^3/3=2\pi R^3/3$. Juntando duas metades, obtemos $4\pi R^3/3$.

:::tente
Que fração de um cilindro de raio $R$ e altura $2R$ é ocupada por uma esfera de raio $R$ que cabe exatamente nele?
:::resposta
Dividimos $4\pi R^3/3$ por $2\pi R^3$. Restam $2/3$, qualquer que seja $R>0$.
:::
