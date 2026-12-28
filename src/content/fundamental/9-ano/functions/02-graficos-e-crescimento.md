---
id: functions-graphs
topicId: functions
title: Gráficos e Crescimento
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Lê tendências e comportamento de uma função em gráfico simples.
status: ready
goals:
  - Ler pontos de um gráfico
  - Identificar crescimento e decrescimento
prerequisites:
tags:
canonicalIds:
  - FUN.01.04
  - FUN.01.05
  - FUN.01.06
  - FUN.01.07
  - FUN.01.08
  - FUN.01.12
  - FUN.01.15
---
Uma entrada $x$ e sua saída $f(x)$ determinam um ponto no plano. O primeiro número dá a posição no eixo horizontal, o segundo a altura. O gráfico reúne os pontos $(x,f(x))$ de todas as entradas do domínio.

Considere o gráfico de $f(x)=2-x$ para entradas reais. Três de seus pontos aparecem na tabela.

| $x$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $f(x)$ | $2$ | $1$ | $0$ |

O ponto $(0,2)$ marca a interseção com o eixo vertical. Ele existe porque o domínio inclui zero. A entrada $2$ é um **zero da função**, pois $f(2)=0$. O gráfico encontra o eixo horizontal em $(2,0)$.

## Comparar saídas

Uma função é estritamente crescente em um intervalo quando $u<v$ implica $f(u)<f(v)$ para quaisquer entradas do intervalo. Se $u<v$ implica $f(u)>f(v)$, é estritamente decrescente. Se todas as saídas são iguais, é constante, e o gráfico nesse intervalo é horizontal.

Para $f(x)=2-x$ e $u<v$, vale $f(v)-f(u)=u-v<0$. Isso prova o decrescimento para todas as entradas, algo que a tabela de três pontos sozinha não poderia provar.

## Duas regras no mesmo gráfico

Um estacionamento cobra um valor fixo pelas duas primeiras horas e depois uma unidade por hora adicional, inclusive frações proporcionais. Se o valor inicial é quatro, a cobrança para $t>0$ é

$$
C(t)=\begin{cases}
4,&0<t\le2,\\
4+(t-2),&t>2.
\end{cases}
$$

A saída é constante até duas horas. A partir daí cresce. Em $t=2$ aplica-se a primeira regra. Para $t=3{,}5$, a segunda dá $4+1{,}5=5{,}5$. As condições indicam sem ambiguidade qual expressão usar.

## Simetrias e repetição

Num domínio simétrico em relação a zero, $g$ é **par** quando $g(-x)=g(x)$, como ocorre com $x^2$. Os pontos correspondentes se refletem no eixo vertical. É **ímpar** quando $g(-x)=-g(x)$, como $x^3$. Nesse caso a reflexão é em relação à origem.

Uma função real é **periódica** se existe $T>0$ que, somado ou subtraído de qualquer entrada, preserva o domínio e a saída. Por exemplo, a posição do ponteiro dos minutos em um relógio ideal repete-se a cada $60$ minutos. Para um exemplo numérico em horas inteiras, o resto da divisão por $24$ repete-se porque acrescentar $24$ altera apenas o quociente.

## Mover o gráfico

Se $(u,v)$ pertence ao gráfico de $g$, então $(u+3,v)$ pertence ao de $g(x-3)$, pois $(u+3)-3=u$. O deslocamento é para a direita. Já em $g(x)+3$ o mesmo ponto passa a $(u,v+3)$, três unidades acima.

Em $-g(x)$ trocamos o sinal da altura e refletimos o gráfico no eixo horizontal. Em $g(-x)$ trocamos o sinal da entrada e refletimos no eixo vertical. O gráfico de $2g(x)$ dobra todas as alturas. Em $g(2x)$, por sua vez, a entrada $u/2$ produz a antiga saída $g(u)$, comprimindo as posições horizontais à metade.

## Em que intervalo a função cresce?

Uma mesma função pode descer num trecho e subir em outro. Para $g(x)=x^2$, compare duas entradas $u<v$. A diferença entre as alturas vale $v^2-u^2=(v-u)(v+u)$. O primeiro fator é positivo. Se $u<v\le0$, a soma é negativa, logo $g(v)<g(u)$. Se $0\le u<v$, a soma é positiva e $g(v)>g(u)$.

Ao escolher uma entrada de cada lado de zero, a soma pode ter qualquer sinal. Os pares $(-3,1)$, $(-2,2)$ e $(-1,3)$ dão, nessa ordem, queda, empate e aumento na altura. Por isso é preciso dizer em qual intervalo vale a afirmação de crescimento.

:::tente
Uma função estritamente crescente em toda a reta pode ter dois zeros distintos?
:::resposta
Se $u<v$ fossem dois zeros, teríamos simultaneamente $f(u)<f(v)$ e $f(u)=f(v)=0$. A contradição elimina essa possibilidade. A existência de um zero é outra questão.
:::

## Catálogo de gráficos e leitura da escala

Um ponto isolado não determina o formato de uma curva. Por exemplo, $x$ e $x^2$ coincidem em $0$ e $1$. Se marcarmos só esses pontos, uma reta e uma parábola parecerão igualmente possíveis. A fórmula permite decidir o que ocorre entre os pontos e no restante do domínio.

Nos desenhos a seguir, cada quadrado da malha mede uma unidade de lado. Os números das margens indicam as coordenadas. Os pontos realçados ajudam a conferir a escala. A borda do quadro delimita o desenho, não o domínio da função.

### Constante e identidade

![Retas de y igual a dois, horizontal e duas unidades acima do eixo x, e y igual a x, diagonal que passa pela origem.](/content-assets/fundamental/familias-retas.svg)

Em $f(x)=2$, cada ponto tem a mesma altura, por isso a imagem é o conjunto $\{2\}$. Na função identidade $g(x)=x$, a altura é a própria entrada. Assim $(-3,-3)$, $(0,0)$ e $(3,3)$ ficam na mesma diagonal. Ambas recebem qualquer real, mas só a segunda devolve todos os reais e permite recuperar a entrada a partir da saída.

De modo geral, em $ax+b$, faça o ponto inicial $(0,b)$ e marque $(1,a+b)$. A diferença de alturas para um avanço de uma unidade é sempre $a$. Esse é o motivo para prolongar a mesma reta. Em [Gráfico da função afim](?leitura=affine-graph) há exemplos com inclinação fracionária.

### Módulo e quadrado

![A função módulo forma dois segmentos de reta em V. A função quadrado forma uma parábola com vértice na origem. As curvas passam pelos pontos de abscissas menos um, zero e um com as mesmas alturas.](/content-assets/fundamental/familias-modulo-quadrado.svg)

As duas funções têm domínio real, imagem $[0,+\infty)$ e simetria em relação ao eixo vertical. Em $|x|$, cada passo dado para longe da origem eleva a altura em uma unidade. Em $x^2$, as alturas nas posições $0,1,2,3$ são $0,1,4,9$. Os aumentos são $1,3,5$. É essa diferença que distingue o V da parábola.

Para $0<x<1$, multiplicar $x$ por $x$ diminui seu valor. Logo o quadrado fica abaixo do módulo nesse trecho. Para $x>1$ ocorre o contrário. A simetria determina o lado esquerdo. Usando $t=|x|$, a igualdade entre as alturas vira $t^2=t$, ou $t(t-1)=0$. As entradas comuns são $-1,0,1$.

:::tente
Entre os gráficos de $y=|x|$ e $y=x^2$, qual passa mais alto em $x=-1/2$? E em $x=-3$?
:::resposta
Na primeira entrada, $|-1/2|=1/2$ supera $(-1/2)^2=1/4$. Na segunda, $|-3|=3$ é menor que $(-3)^2=9$. A ordem das alturas depende do módulo da entrada.
:::

## Gráficos que se obtêm por reflexão

### Cubo e raiz cúbica

![À esquerda, a curva do cubo sobe de valores negativos a positivos, achatando-se perto da origem. À direita, a curva da raiz cúbica cresce mais rapidamente perto da origem. Os gráficos se refletem na diagonal y igual a x.](/content-assets/fundamental/familias-cubo.svg)

Em $y=x^3$, entradas opostas produzem alturas opostas. A função é crescente. Entre positivos, aumentar cada um dos três fatores aumenta o produto. Entre negativos, o menor número tem maior módulo e seu cubo é o mais negativo. Ao atravessar zero, o próprio sinal decide a ordem.

Trocar as coordenadas de $(2,8)$ fornece $(8,2)$. Como $\sqrt[3]8=2$, esse é um ponto da raiz cúbica. A reflexão na reta $y=x$ faz essa troca em todos os pares. As duas funções têm domínio e imagem iguais a $\mathbb R$. Só uma parte de cada gráfico cabe nos quadros.

### Raiz quadrada e seu oposto

![As curvas de y igual à raiz de x e y igual ao oposto da raiz de x partem da origem para a direita e se refletem no eixo x.](/content-assets/fundamental/familias-raiz.svg)

Se trocarmos os eixos da parábola inteira, a relação obtida é $x=y^2$. Para $x=4$, por exemplo, aparecem duas alturas, $2$ e $-2$. Para obter uma função, precisamos escolher uma delas segundo uma regra.

O ramo de alturas não negativas é $y=\sqrt x$. O de alturas não positivas é $y=-\sqrt x$. Ambos admitem o domínio $[0,+\infty)$. O segundo resulta do primeiro por reflexão no eixo horizontal. A escolha de cada ramo é explicada com outras fórmulas em [Funções radicais básicas](?leitura=fun-04-funcoes-modulo-racional-e-potencia-fun-04-06).

:::tente
Se uma função de domínio $x\le0$ é dada por $y=x^2$, qual dos dois desenhos da raiz representa a inversa? Confira com a entrada original $-3$.
:::resposta
A inversa deve devolver valores não positivos. Por isso é $y=-\sqrt x$. A função original envia $-3$ a $9$. A inversa devolve $-\sqrt9=-3$. O ramo positivo devolveria $3$, fora do domínio original.
:::

## Gráficos com assíntotas

### Recíproco e recíproco do quadrado

![A curva de um dividido por x ocupa os quadrantes primeiro e terceiro. A de um dividido por x ao quadrado ocupa os dois quadrantes superiores. Nenhuma delas toca os eixos.](/content-assets/fundamental/familias-reciprocas.svg)

A entrada zero é proibida nas duas funções e a altura zero nunca é atingida. Em $1/x$, a imagem reúne todos os reais diferentes de zero. De fato, para obter uma altura $y\ne0$, basta escolher $x=1/y$. Já $1/x^2$ só assume valores positivos, e qualquer $y>0$ ocorre em $x=\pm1/\sqrt y$.

Perto de zero as alturas tornam-se grandes em módulo. Ao aumentar $|x|$, aproximam-se do eixo horizontal. Os eixos são as assíntotas dos dois desenhos. A aula sobre [proporcionalidade inversa e funções racionais](?leitura=fun-04-funcoes-modulo-racional-e-potencia-fun-04-04) ensina a localizar assíntotas fora dos eixos.

### Exponencial e logaritmo

![A exponencial de base dois passa por (0, 1) e (1, 2). Sua inversa, o logaritmo de base dois, passa por (1, 0) e (2, 1). A primeira se aproxima do eixo horizontal e a segunda do vertical.](/content-assets/fundamental/familias-expoente.svg)

Na [exponencial](?leitura=exponential-function) $y=2^x$, avançar uma unidade duplica a saída. Recuar uma unidade divide a saída por dois. As alturas em $-2,-1,0,1,2$ são $1/4,1/2,1,2,4$. Todos os reais são entradas, mas somente os positivos aparecem nas saídas.

Na função inversa, $y=\log_2 x$ indica o expoente que produz $x$ na base dois. Como $2^{-1}=1/2$, temos $\log_2(1/2)=-1$. A reflexão em $y=x$ troca a assíntota horizontal da exponencial pela vertical do [logaritmo](?leitura=logarithm-concept). Também troca o domínio com a imagem. O logaritmo admite apenas entradas positivas e pode devolver qualquer real.

:::tente
Um gráfico passa por $(1,0)$ e $(4,2)$. Entre as doze fórmulas do catálogo, qual é compatível com esses dois pontos? A informação determina uma função única entre todas as funções possíveis?
:::resposta
O logaritmo de base dois funciona, pois $2^0=1$ e $2^2=4$. Os dois pontos não determinam uma função única fora do catálogo. A reta $y=2(x-1)/3$ também passa por ambos e admite, inclusive, entradas negativas que o logaritmo não admite.
:::
