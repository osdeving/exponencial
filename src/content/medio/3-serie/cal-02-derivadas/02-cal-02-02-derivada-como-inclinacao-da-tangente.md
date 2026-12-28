---
id: cal-02-derivadas-cal-02-02
topicId: cal-02-derivadas
title: Derivada como inclinação da tangente
difficulty: Médio
estimatedMinutes: 28
order: 2
summary: Escrever a reta tangente e reconhecer quando a derivada falha.
status: ready
goals:
  - Escrever a reta tangente e reconhecer quando a derivada falha
prerequisites:
tags:
  - cal-02-02
canonicalIds:
  - CAL.02.02
---
## Da secante à reta que aproxima a curva

Escolha no gráfico de $y=x^2$ o ponto $P=(2,4)$. A reta por $P$ e pelo ponto $(3,9)$ sobe cinco unidades a cada unidade de avanço. Se escolhermos $(1,1)$ como segundo ponto, a inclinação cai para $(4-1)/(2-1)=3$.

Essas duas retas são secantes. Agora aproxime o segundo ponto de $P$ ao longo da parábola. As inclinações calculadas a partir de $x=1{,}9$ e $x=2{,}1$ passam a $3{,}9$ e $4{,}1$. Uma reta por $P$ com inclinação 4 parece uma boa candidata para acompanhar a curva bem de perto.

A inclinação da secante pelos pontos do gráfico de abscissas $a$ e $a+h$ é o quociente de diferenças. Quando essas inclinações têm limite finito, a reta tangente de inclinação $f'(a)$ passa por $(a,f(a))$. A equação é $y=f(a)+f'(a)(x-a)$.

## Exemplo resolvido

Em $f(x)=x^2$ e $a=2$ o ponto é $(2,4)$. O quociente $[(2+h)^2-4]/h=4+h$ tende a 4. Logo $y=4+4(x-2)=4x-4$. Em $x=2{,}1$ a reta dá $4{,}4$ e a curva dá $4{,}41$.

Para $\lvert x\rvert$ na origem, as secantes têm inclinação $-1$ à esquerda e 1 à direita. A continuidade da curva não basta para garantir derivada.

## Em que sentido a aproximação melhora?

Para um passo $h$ a partir de 2, a previsão da reta é $4+4h$. A curva dá $(2+h)^2=4+4h+h^2$. Reduzindo o passo dez vezes, o erro cai cem vezes. Já a reta horizontal $y=4$, embora passe por $P$, deixa um erro $4h+h^2$. Comparado ao tamanho do passo, esse erro continua grande.

Para qualquer função derivável, o erro da tangente dividido pelo passo satisfaz

$$
\frac{f(a+h)-[f(a)+f'(a)h]}{h}
=\frac{f(a+h)-f(a)}h-f'(a).
$$

O lado direito tende a zero pela própria definição da derivada. Se escolhêssemos outra inclinação $m$, o limite seria $f'(a)-m$. Apenas a tangente dá erro desprezível em comparação com o passo.

Também podemos recuperar a variação da função multiplicando o quociente de diferenças por $h$. Como o quociente tende a um número finito e $h$ tende a zero, a variação tende a zero. Logo a derivabilidade implica continuidade.

## Quando os dois fatores variam

A continuidade das funções deriváveis permite justificar outra regra. Em $f(x)g(x)$, acrescente e subtraia $f(a)g(a+h)$ ao calcular a variação. Dividindo por $h\ne0$, o quociente fica

$$
\frac{f(a+h)-f(a)}{h}\,g(a+h)
+f(a)\,\frac{g(a+h)-g(a)}h.
$$

Como $g(a+h)$ tende a $g(a)$, obtemos $(fg)'=f'g+fg'$. Por exemplo, a derivada de $x(x+1)$ é $1\cdot(x+1)+x\cdot1=2x+1$. Multiplicar apenas as derivadas daria 1.

Para $g(a)\ne0$, a continuidade mantém $g$ não nula perto de $a$. Pondo as frações no mesmo denominador, a taxa média de $1/g$ fica igual à taxa média de $g$ multiplicada por $-1/[g(a+h)g(a)]$. No limite, $(1/g)'=-g'/g^2$. Aplicando a regra do produto a $f\cdot(1/g)$, segue

$$
(f/g)'=\frac{f'g-fg'}{g^2}.
$$

Em particular, para $x\ne0$ e $n$ inteiro positivo, $(x^{-n})'=-nx^{n-1}/x^{2n}=-nx^{-n-1}$.

:::tente
Uma tangente pode cortar o gráfico no ponto de tangência? Examine $f(x)=x^3$ em zero.
:::resposta
Pode. O quociente $h^3/h=h^2$ tende a zero e a tangente é $y=0$. O gráfico fica abaixo dela para $x<0$ e acima para $x>0$.
:::

## Quando a saída de uma função é a entrada da próxima

Um sensor converte a leitura $x$ em $u=3x+1$. Um segundo estágio devolve $u^2$. Com $x=2$, o primeiro estágio dá 7 e o segundo dá 49. Um aumento de $0{,}01$ na leitura muda $u$ em $0{,}03$. Perto de 7 a inclinação da parábola é 14. A previsão para o aumento final é $14\cdot0{,}03=0{,}42$. A conta exata dá $7{,}03^2-49=0{,}4209$.

A variação da saída por unidade de $x$ deve, portanto, ficar perto de $14\cdot3=42$. Podemos conferir expandindo $(3x+1)^2=9x^2+6x+1$. A derivada em $x=2$ é $18\cdot2+6=42$. Mas como chegar a ela se for inconveniente expandir o quadrado?

Seja $g$ derivável em $a$ e $f$ derivável em $b=g(a)$, ambas definidas em torno dos pontos considerados. A mudança na entrada da segunda função é $k=g(a+h)-g(a)$. Defina

$$
D(k)=
\begin{cases}
\dfrac{f(b+k)-f(b)}{k},& k\ne0,\\
f'(b),& k=0.
\end{cases}
$$

Pela definição da derivada, $D(k)$ tende a $f'(b)$ quando $k$ tende a zero. Escolhemos o valor na origem para que isso continue funcionando mesmo se $k$ voltar a ser zero. Em todos os casos vale $f(b+k)-f(b)=D(k)k$. Dividindo por $h\ne0$, obtemos

$$
\frac{f(g(a+h))-f(g(a))}{h}
=D(k)\frac{g(a+h)-g(a)}{h}.
$$

Pela continuidade de $g$, temos $k\to0$ quando $h\to0$. Os dois fatores à direita tendem a $f'(g(a))$ e $g'(a)$. A **regra da cadeia** resulta da multiplicação desses limites. A precaução com $k=0$ evita dividir pela variação de uma função que poderia até ser constante.

:::tente
Calcule a inclinação da tangente a $y=(x^2+1)^3$ em $x=2$ sem expandir o cubo. Onde entraria o erro se a resposta fosse 75?
:::resposta
A função interna dá $2^2+1=5$ e tem derivada $2\cdot2=4$. A derivada do cubo no valor 5 é $3\cdot5^2=75$. Essa taxa é por unidade da variável interna. Por unidade de $x$, o resultado é $75\cdot4=300$.
:::

## Uma tangente sem isolar a ordenada

A circunferência $x^2+y^2=25$ contém $(3,4)$. Perto desse ponto estamos no ramo superior. Se escrevermos $y$ como função derivável de $x$, a regra da cadeia dá $(y^2)'=2y\,y'$. Derivando a igualdade, obtemos $2x+2y\,y'=0$ e, se $y\ne0$, $y'=-x/y$. A inclinação no ponto é $-3/4$.

Podemos justificar a existência da derivada usada aqui. No ramo superior, $y(x)=\sqrt{25-x^2}$ é contínua para $-5<x<5$. Subtraindo as equações da circunferência em $x+h$ e $x$ e fatorando a diferença de quadrados, obtemos

$$
\frac{y(x+h)-y(x)}h
=-\frac{2x+h}{y(x+h)+y(x)}.
$$

O denominador tende a $2y(x)>0$. O limite existe e confirma a inclinação. Esse procedimento de derivar a relação que liga $x$ a $y$ chama-se **derivação implícita**. Em $(5,0)$, a divisão por $y$ seria inválida. Ali o raio é horizontal e a tangente é vertical.

## Taxas relacionadas por uma medida comum

Uma escada rígida de 5 metros escorrega ao longo de uma parede. O pé se afasta a $0{,}6$ m/s. No instante em que está a 3 m da parede, a que velocidade desce a ponta superior?

Escreva $x(t)$ para a distância do pé à parede e $y(t)$ para a altura da ponta. Pela rigidez da escada, $x(t)^2+y(t)^2=25$ em todo o movimento. A relação vale num intervalo de tempo. Já $x(t)=3$ vale no instante escolhido. Se substituíssemos o 3 antes de derivar, trataríamos uma medida em movimento como constante.

Derivando em relação ao tempo pela regra da cadeia,

$$
2x(t)x'(t)+2y(t)y'(t)=0.
$$

Quando $x=3$, temos $y=\sqrt{25-9}=4$. Agora sim substituímos os valores. A igualdade dá $y'=-(3/4)\cdot0{,}6=-0{,}45$ m/s. O sinal negativo acompanha a diminuição de altura. A inclinação $-3/4$ mede metros verticais por metro horizontal. Multiplicá-la pela velocidade horizontal deu metros verticais por segundo.

:::tente
Quando o pé estiver a 4 m da parede, mantendo a mesma velocidade horizontal, a ponta descerá mais ou menos depressa? O cálculo permite estender o modelo até $y=0$?
:::resposta
Agora $y=3$ e $y'=-(4/3)\cdot0{,}6=-0{,}8$ m/s. A descida é mais rápida. Ao chegar a $y=0$, a expressão $-xx'/y$ deixa de fazer sentido. Uma velocidade horizontal positiva até o extremo não permitiria uma velocidade vertical finita ali.
:::

## Uma taxa de volume convertida em taxa de altura

Um tanque cônico com vértice embaixo mede 6 m de altura e tem raio de 3 m na boca. Entram 2 m³ de água por minuto. Para obter a velocidade de subida do nível, chame de $h$ a altura da água e de $r$ o raio da superfície. Os dois variam. Os triângulos semelhantes de uma seção pelo eixo dão $r/h=3/6$ quando $h>0$.

O volume é $V=\pi r^2h/3$. Substituindo $r=h/2$, temos $V=\pi h^3/12$. Agora a derivada em relação ao tempo é $V'=(\pi h^2/4)h'$. Quando $h=2$, a taxa de subida é $2/\pi$ m/min. Quando $h=4$, cai para $1/(2\pi)$ m/min. A seção horizontal quadruplicou de área, por isso a mesma vazão produz um quarto da subida.

:::tente
No tanque cônico, à altura de 2 m, qual é a taxa de crescimento do raio da superfície? Por que não se pode tomar $r=3$ desde o começo?
:::resposta
A semelhança dá $r=h/2$ durante todo o enchimento, logo $r'=h'/2=1/\pi$ m/min no instante pedido. O raio de 3 m corresponde apenas à boca do tanque. Usá-lo em todas as alturas deixaria a área superficial constante, como se a água estivesse num recipiente cilíndrico.
:::
