---
id: cal-03-integrais-cal-03-03
topicId: cal-03-integrais
title: Integral definida em contextos geométricos e físicos
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Distinguir variação líquida e quantidade total percorrida.
status: ready
goals:
  - Distinguir variação líquida e quantidade total percorrida
prerequisites:
tags:
  - cal-03-03
canonicalIds:
  - CAL.03.03
---
## Calcular uma acumulação pelas extremidades

Ao somar retângulos para a vazão $t^2$ nos dois primeiros minutos, encontramos $8/3$ litros. Há uma maneira bem mais curta de chegar ao mesmo resultado. A função $F(t)=t^3/3$ tem derivada $t^2$ e a diferença $F(2)-F(0)$ também vale $8/3$. A ligação entre as duas contas é o teorema fundamental do cálculo.

Denote por $G(x)$ a quantidade acumulada desde o instante $a$ até $x$. Quando o relógio avança de $x$ para $x+h$, o acréscimo corresponde apenas à faixa nova. A parte anterior aparece nas duas quantidades e se cancela. Para $h>0$,

$$
\frac{G(x+h)-G(x)}h=\frac1h\int_x^{x+h}f(t)\,dt.
$$

Se nessa faixa a taxa fica entre $m$ e $M$, a quantidade acumulada fica entre $mh$ e $Mh$. Dividir pela duração coloca a taxa média entre $m$ e $M$. Para $h<0$, invertemos os extremos da integral e o sinal do denominador, obtendo a média do lado esquerdo.

Para uma função contínua $f$, a acumulação $G(x)=\int_a^x f(t)\,dt$ satisfaz $G'(x)=f(x)$ no interior. De fato, o quociente de diferenças de $G$ é a média de $f$ em um intervalo que encolhe. Essa média fica entre os valores mínimo e máximo ali, e ambos tendem a $f(x)$ pela continuidade.

Como duas primitivas diferem por constante e $G(a)=0$, segue $\int_a^b f(t)\,dt=F(b)-F(a)$ para qualquer primitiva $F$.

## Exemplo resolvido

Se $v(t)=2t-2$ entre 0 e 2 segundos, uma primitiva é $t^2-2t$. Seus valores em 0, 1 e 2 são 0, $-1$ e 0. O deslocamento total é zero. Como a velocidade troca de sinal em 1, o móvel percorre uma unidade para trás e uma para frente. A distância total é 2.

Uma integral pode ser negativa. Para distância total, integre o módulo da velocidade, separando os intervalos em que o sinal muda.

## Área e sinal

O gráfico da velocidade do exemplo é uma reta que vai de $(0,-2)$ a $(2,2)$. Há dois triângulos com base 1 e altura 2. O primeiro entra com sinal negativo na integral porque as alturas dos retângulos naquele trecho são negativas. A área geométrica conjunta vale $1+1=2$.

A ordem dos limites também afeta o sinal. Trocá-los substitui $F(b)-F(a)$ por $F(a)-F(b)$. Por exemplo, $\int_2^0 t^2\,dt=-8/3$. A troca muda a orientação da conta, mesmo com o integrando sempre não negativo.

## A taxa que produziria o mesmo total

Qual vazão constante colocaria $8/3$ litros no tanque em dois minutos? Dividindo a quantidade pela duração obtemos $4/3$ L/min. Para uma função contínua em $[a,b]$, com $a<b$, o valor médio é

$$
\frac1{b-a}\int_a^b f(t)\,dt.
$$

Aplique o teorema do valor médio à acumulação $G$. Sua taxa média no intervalo é o número acima e existe um ponto interior $c$ onde $G'(c)=f(c)$ coincide com essa taxa. Para $f(t)=t^2$, ocorre em $c=\sqrt{4/3}$. Já a média das vazões inicial e final daria $(0+4)/2=2$, sem considerar como a vazão variou entre elas.

:::tente
Para $v(t)=2t-2$, calcule o deslocamento e a distância de $t=0$ até $t=3$ segundos.
:::resposta
A primitiva $F(t)=t^2-2t$ vale 0, $-1$ e 3 nos instantes 0, 1 e 3. O deslocamento é $3-0=3$. Até a troca de sentido percorre-se 1 unidade, depois $3-(-1)=4$. A distância é 5.
:::

## A área que dá o logaritmo natural

Para $x>0$, defina $L(x)=\int_1^x dt/t$. Pelo teorema fundamental, $L'(x)=1/x$. O valor em 1 é zero e a função é estritamente crescente. Para entender o nome dessa função, fixe $a>0$ e derive a diferença $L(ax)-L(x)$. Pela regra da cadeia, a derivada é $a/(ax)-1/x=0$. No intervalo positivo, a diferença é constante. Avaliando em 1, obtemos

$$
L(ax)=L(a)+L(x).
$$

Em particular, $L(2^n)=nL(2)$ para inteiros positivos $n$ por repetição, e $L(1/x)=-L(x)$ porque $L(1)=0$. Como $L(2)>0$, esses valores sobem ou descem sem limite. Pela continuidade, toda altura real é atingida uma única vez. Chame de $e$ a entrada em que $L(e)=1$. A lei do produto dá $L(e^r)=r$ para inteiros, depois para frações, elevando à potência do denominador. A continuidade estende a identidade a expoentes reais por aproximações racionais. Assim $L(x)=\ln x$, o logaritmo de base $e$.

## Por que a área e o limite definem o mesmo número

Na aula de [equações e aplicações com complexos](?leitura=complex-equations), o número $e$ aparece como o limite de $a_n=(1+1/n)^n$. Para compará-lo com a entrada que satisfaz $L(e)=1$, estime a área sob $1/t$ de 1 a $1+h$, com $h>0$. A curva decresce, portanto a altura fica entre $1/(1+h)$ e 1. Multiplicando pela largura $h$, obtemos

$$
\frac{h}{1+h}\le L(1+h)\le h.
$$

Faça $h=1/n$ e multiplique os três membros por $n$. Pela lei do produto, $nL(1+1/n)=L(a_n)$. Logo

$$
\frac{n}{n+1}\le L(a_n)\le1.
$$

Os dois extremos tendem a 1. Assim $L(a_n)\to1$. Pela continuidade da exponencial, $a_n=e^{L(a_n)}\to e^1=e$. Também podemos partir da existência do limite demonstrada na outra aula. Se $a_n\to c$, então $c\ge1$ e, por continuidade de $L$, temos $L(c)=1$. A unicidade dessa entrada obriga $c=e$.

:::tente
Para $a_n=(1+2/n)^n$, quais limites se obtêm para $L(a_n)$? A que número tende $a_n$?
:::resposta
Com $h=2/n$, a mesma estimativa de área dá $2n/(n+2)\le L(a_n)\le2$. Portanto $L(a_n)\to2$. Aplicando a exponencial contínua, concluímos que $a_n\to e^2$.
:::

## A primitiva do recíproco no lado negativo

Em $x<0$, derivar $\ln(-x)$ dá $(-1)/(-x)=1/x$. Portanto, em qualquer intervalo que não atravesse zero,

$$
\int\frac{dx}{x}=\ln|x|+C.
$$

A fórmula não autoriza calcular uma integral ordinária de $-1$ a 1 por diferença das primitivas. A função é ilimitada perto de zero. Não se verificam as hipóteses da regra usada.

### A derivada da função inversa

Ponha $y=e^x$ e $k=e^{x+h}-e^x$. Para $h\ne0$ temos $k\ne0$, pois a exponencial é estritamente crescente. Da continuidade, $k\to0$. Como $\ln(y+k)-\ln y=h$,

$$
\frac{k}{h}=\frac1{[\ln(y+k)-\ln y]/k}\longrightarrow\frac1{1/y}=y.
$$

Logo a exponencial natural é sua própria derivada e uma primitiva de si mesma. Para $a>0$ e $a\ne1$, escrever $a^x=e^{x\ln a}$ fornece a derivada $a^x\ln a$ e a primitiva $a^x/\ln a$.

:::tente
Calcule $\int_{-4}^{-2}dx/x$ e verifique se o sinal combina com a posição da curva no intervalo.
:::resposta
A diferença é $\ln|-2|-\ln|-4|=\ln2-\ln4=-\ln2$. O valor é negativo, pois $1/x$ fica abaixo do eixo horizontal no intervalo inteiro. O módulo torna positivos os argumentos dos logaritmos sem alterar o sinal do integrando.
:::

## A regra da cadeia lida de trás para a frente

Considere $\int 2x(1+x^2)^4\,dx$. Expandir a quarta potência exige várias multiplicações. A expressão interna $1+x^2$ tem derivada $2x$, justamente o outro fator. Escreva $u=1+x^2$. Uma primitiva de $u^4$ é $u^5/5$. Substituir de volta dá $(1+x^2)^5/5$. Sua derivada é $(1+x^2)^4\cdot2x$.

Em geral, se $F'=f$ em um intervalo e $g$ é derivável com valores nesse intervalo, a regra da cadeia demonstra

$$
\int f(g(x))g'(x)\,dx=F(g(x))+C.
$$

A escrita $du=g'(x)\,dx$ registra a transformação do integrando. Procuramos a derivada interna multiplicando o restante. Em $\int x/(x^2+4)\,dx$, faça $u=x^2+4$. Como $du=2x\,dx$, aparece metade da integral de $1/u$. A resposta é $\ln(x^2+4)/2+C$. O argumento é sempre positivo.

Em $\int e^{3x-2}\,dx$, a derivada interna é 3. Compense dividindo por 3, obtendo $e^{3x-2}/3+C$. Em $\int\sin x\cos^3x\,dx$, use $u=\cos x$ e $du=-\sin x\,dx$. O sinal negativo produz $-\cos^4x/4+C$. Em todas essas contas, a verificação é derivar a expressão final.

:::tente
Calcule $\int(3x+1)\sqrt{3x^2+2x+4}\,dx$. Como verificar que o radical está definido em toda a reta?
:::resposta
O radicando é $3(x+1/3)^2+11/3>0$. Tome $u=3x^2+2x+4$. A derivada é $2(3x+1)$, portanto queremos metade da primitiva de $u^{1/2}$. Obtemos $(3x^2+2x+4)^{3/2}/3+C$. Pela cadeia, $(1/3)(3/2)\sqrt u\cdot2(3x+1)$ recupera o integrando.
:::

## Mudar os limites junto com a variável

Se $g$ tem derivada contínua em $[a,b]$ e $f$ é contínua em um intervalo contendo todos os valores de $g$, a fórmula anterior e o teorema fundamental dão

$$
\int_a^b f(g(x))g'(x)\,dx
=\int_{g(a)}^{g(b)} f(u)\,du.
$$

As duas integrais valem $F(g(b))-F(g(a))$. A demonstração não exige que $g$ seja crescente. Se os limites se inverterem, a integral carrega o sinal correspondente.

Por exemplo, em $\int_0^{\pi/2}\sin x\cos^3x\,dx$, ao fazer $u=\cos x$, a primeira entrada leva a 1 e a última a zero. Então $-\int_1^0u^3\,du=\int_0^1u^3\,du=1/4$. Manter os limites em radianos depois de começar a integrar potências de $u$ misturaria as duas variáveis.

### Escolher uma substituição que desfaça uma raiz

A área do quarto de disco de raio 2 é $\int_0^2\sqrt{4-x^2}\,dx$. Faça $x=2\sin t$ com $0\le t\le\pi/2$. Nessa faixa, $x$ percorre o intervalo pedido e $\cos t\ge0$. Então $dx=2\cos t\,dt$ e a raiz vira $2|\cos t|=2\cos t$. Obtemos

$$
\int_0^{\pi/2}4\cos^2t\,dt
=\int_0^{\pi/2}2(1+\cos(2t))\,dt
=[2t+\sin(2t)]_0^{\pi/2}=\pi.
$$

A resposta é um quarto de $\pi\cdot2^2$. O intervalo escolhido justificou tanto a troca de limites quanto a retirada do módulo.

:::tente
Calcule $\int_{-2}^{2}2x/(1+x^2)\,dx$ com $u=1+x^2$. Os novos limites coincidem. Isso é permitido apesar de $u$ primeiro diminuir e depois aumentar?
:::resposta
Sim. A integral se transforma em $\int_5^5du/u=0$. Separando na origem, a primeira metade vira $\int_5^1du/u=-\ln5$ e a outra $\int_1^5du/u=\ln5$. Elas se cancelam. A derivada $2x$ já registrava o sentido de percurso na nova variável.
:::
