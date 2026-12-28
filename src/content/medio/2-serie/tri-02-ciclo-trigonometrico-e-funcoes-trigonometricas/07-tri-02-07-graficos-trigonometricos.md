---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-07
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Gráficos trigonométricos
difficulty: Médio
estimatedMinutes: 15
order: 7
summary: Esboçar uma onda a partir da linha média, da amplitude e do período.
status: ready
goals:
  - Esboçar uma onda a partir da linha média, da amplitude e do período
prerequisites:
tags:
  - tri-02-07
canonicalIds:
  - TRI.02.07
---
## Desenhar uma oscilação a partir do círculo

Faça um esboço com duas escalas. Na horizontal marque o ângulo em radianos e, na vertical, a altura da extremidade do raio unitário. Para $0,\pi/2,\pi,3\pi/2,2\pi$, as alturas são $0,1,0,-1,0$. São cinco pontos do gráfico do seno. Entre os dois primeiros o ponto do círculo sobe. Perto do alto da roda, ele anda mais para o lado do que para cima, e o gráfico se achata.

No cosseno fazemos a mesma leitura com a abscissa do ponto do círculo. O valor máximo passa a ocorrer no início do desenho, um quarto de volta antes do primeiro máximo do seno.

Em $f(x)=d+a\sin(b(x-h))$, com $a,b\ne0$, o seno varia de $-1$ a $1$. Após multiplicar por $a$ e somar $d$, o gráfico oscila entre $d-\lvert a\rvert$ e $d+\lvert a\rvert$. A linha média é $y=d$ e a amplitude é $\lvert a\rvert$.

Para percorrer uma volta, o argumento precisa variar $2\pi$ em módulo. Assim $T=2\pi/\lvert b\rvert$. Marque os pontos a cada quarto de período. Para o cosseno, parta do valor $1$ no argumento zero.

### Cinco pontos de uma onda

Em $f(x)=2+3\sin(2x)$, a linha média é $2$, a amplitude é $3$ e $T=\pi$. Os valores para $x=0,\pi/4,\pi/2,3\pi/4,\pi$ são respectivamente $2,5,2,-1,2$. Ligue os pontos suavemente e repita o trecho.

A tangente não tem amplitude finita. Ao esboçá-la, deixe os ramos separados pelas verticais onde o cosseno é zero.

Para interpretar o deslocamento horizontal, escreva $2x-\pi/2=2(x-\pi/4)$. Em $2+3\sin(2x-\pi/2)$ o argumento zera em $x=\pi/4$. Todos os cinco pontos do exemplo deslocam-se $\pi/4$ para a direita. O termo $-\pi/2$ no argumento precisa ser dividido pelo fator de $x$ antes de ser interpretado como deslocamento.

### Voltar do gráfico à fórmula

Uma boia está a 3 m de altura na primeira leitura, subindo. Ela chega a 5 m no segundo seguinte, desce até 1 m dois segundos depois e repete o movimento a cada 4 segundos. Admitimos que a altura siga uma senoide.

A média entre os extremos dá $(5+1)/2=3$. A distância da média ao máximo vale 2. Para completar uma volta em 4 s, o argumento deve avançar $2\pi/4=\pi/2$ radiano por segundo. Como a altura começou na linha média e subindo, podemos usar

$$
H(t)=3+2\sin\left(\frac{\pi t}{2}\right).
$$

Confira em $t=3$. O seno de $3\pi/2$ é $-1$ e a fórmula dá $3-2=1$, o mínimo observado. Se começássemos a contar o tempo no ponto mais alto, seria natural usar o cosseno com os mesmos coeficientes. A curva física permaneceria igual, mas a origem da escala de tempo teria mudado.

:::tente
Uma oscilação senoidal varia entre $-1$ e 7 e repete o ciclo a cada 6 segundos. Se começa no máximo, escreva uma fórmula possível.
:::resposta
A linha média é $(-1+7)/2=3$, e a amplitude é $(7-(-1))/2=4$. O argumento deve avançar $2\pi$ em 6 segundos. Como o cosseno começa em 1, serve $f(t)=3+4\cos(\pi t/3)$. Em 3 segundos, meia-volta depois, a fórmula dá $-1$.
:::

## Desenhar a secante a partir do cosseno

Na calculadora, compare $\cos0=1$, $\cos(\pi/3)=1/2$ e $\cos(\pi/2)=0$. Os recíprocos são 1 e 2 nos dois primeiros pontos. No terceiro não há recíproco. Quanto mais perto de zero estiver o denominador, maior o módulo do recíproco.

A **secante**, $\sec x=1/\cos x$, conserva o sinal do cosseno. No intervalo $(-\pi/2,\pi/2)$, suas duas pontas sobem sem limite e o menor valor é 1, em zero. Entre $\pi/2$ e $3\pi/2$ o ramo é negativo e o maior valor é $-1$, em $\pi$. Cada zero do cosseno dá uma assíntota vertical. A aproximação por lados diferentes produz infinitos de sinais opostos, pois o cosseno troca de sinal.

A imagem é $(-\infty,-1]\cup[1,+\infty)$. De fato, o módulo do denominador é no máximo 1. Reciprocamente, qualquer $y$ com $|y|\ge1$ exige $\cos x=1/y$, valor possível no círculo. A secante é par e tem período fundamental $2\pi$, pois os pontos em que vale 1 são separados por uma volta.

:::tente
Resolva $\sec x=-2$ em $[0,2\pi)$ e localize os dois pontos em relação às assíntotas.
:::resposta
Precisamos de $\cos x=-1/2$. As soluções $2\pi/3$ e $4\pi/3$ estão entre $\pi/2$ e $3\pi/2$, no ramo negativo. Nenhuma coincide com um zero do cosseno.
:::

## Cossecante e cotangente no mesmo intervalo

Para a **cossecante**, $\csc x=1/\sin x$, retire os pontos $x=k\pi$ com $k$ inteiro. Esses pontos são as assíntotas verticais. Entre 0 e $\pi$, a curva desce de valores positivos arbitrariamente grandes até 1 em $\pi/2$ e volta a subir. No intervalo seguinte o ramo é negativo. Como $\sin x=\cos(x-\pi/2)$, basta deslocar a secante $\pi/2$ radiano para a direita. A imagem é a mesma da secante e o período fundamental é $2\pi$. A cossecante é ímpar pelo sinal do seno em $-x$.

A **cotangente**, $\cot x=\cos x/\sin x$, tem as mesmas exclusões e assíntotas da cossecante. Entre duas delas, percorre todos os reais em ordem decrescente. Para ver o sentido da variação, se $0<u<v<\pi$, então

$$
\cot u-\cot v=\frac{\sin(v-u)}{\sin u\sin v}>0.
$$

O numerador é positivo porque $0<v-u<\pi$. Perto de zero pela direita, o numerador de $\cot x$ se aproxima de 1 e o denominador, de zero positivo. Perto de $\pi$ pela esquerda, o numerador se aproxima de $-1$. A curva passa por $(\pi/4,1)$, $(\pi/2,0)$ e $(3\pi/4,-1)$ nesse percurso. Uma meia-volta troca os sinais de seno e cosseno juntos. Os zeros consecutivos separados por $\pi$ confirmam o período fundamental. Ao trocar $x$ por $-x$, só o seno muda de sinal, de modo que a função é ímpar.

![Secante, cossecante e cotangente em duas voltas. As verticais tracejadas assinalam os pontos excluídos de cada domínio.](/content-assets/dados/reciprocas.svg)

:::tente
A fórmula $\cot x=1/\tan x$ descreve todo o domínio da cotangente? Compare as duas escritas em $x=\pi/2$.
:::resposta
Em $\pi/2$, $\cos x/\sin x=0/1=0$. Já $\tan x$ nem está definida ali. A escrita como recíproco da tangente exige seno e cosseno não nulos. Ela perderia todos os zeros da cotangente.
:::

## Escalas, reflexões e deslocamentos dos ramos

Para desenhar $y=d+aF(b(x-h))$, com $a,b\ne0$, tome um ponto $(u,v)$ da curva básica $v=F(u)$. Resolver $u=b(x-h)$ dá a nova abscissa $h+u/b$, e a ordenada passa a $d+av$. Essa troca leva as assíntotas verticais às novas abscissas pela mesma regra. O período se divide por $|b|$. O sinal negativo de $a$ inverte a orientação vertical e o de $b$ inverte a horizontal.

Em $y=1-2\csc(2x)$, as verticais excluídas são $x=k\pi/2$. O período vale $\pi$. O ponto de cossecante 1 vai a $(\pi/4,-1)$ e o de cossecante $-1$ vai a $(3\pi/4,3)$. A imagem reúne $y\le-1$ e $y\ge3$. Esse intervalo vazio entre os ramos tem largura 4. Não existe amplitude finita para uma curva ilimitada.

:::tente
Desenhe um ramo de $y=2+\cot(3x-\pi)$ entre as duas primeiras assíntotas estritamente positivas. Onde a curva cruza a horizontal $y=2$?
:::resposta
A condição $3x-\pi=k\pi$ exclui todos os múltiplos de $\pi/3$. As duas primeiras verticais positivas estão em $\pi/3$ e $2\pi/3$. Entre elas o argumento avança de 0 a $\pi$. No meio, $3x-\pi=\pi/2$ dá $x=\pi/2$ e $y=2$. O ramo decresce de valores arbitrariamente grandes para valores arbitrariamente negativos.
:::
