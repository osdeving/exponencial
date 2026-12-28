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
