---
id: affine-problems
topicId: function-affine
title: Modelagem com Função Afim
difficulty: Difícil
estimatedMinutes: 19
order: 3
summary: Escolha de uma taxa constante e verificação do intervalo em que ela vale.
status: ready
goals:
  - Modelar situações reais
  - Identificar taxa constante
  - Resolver problemas
prerequisites:
tags:
canonicalIds:
  - FUN.02.07
---
Um serviço cobra $12$ unidades por mês mais $3$ por hora usada. Se o custo cresce sempre $3h$ para um acréscimo de $h$ horas, então $C(x+h)-C(x)=3h$. Tomando $x=0$, obtemos $C(h)=12+3h$. A hipótese de taxa constante justifica a forma afim.

## Comparando dois planos

Um segundo plano cobra $6$ por hora, sem mensalidade. A diferença dos preços é $12+3x-6x=12-3x$. Os custos coincidem quando $x=4$. Abaixo de quatro horas o primeiro custa mais. Acima, custa menos.

Dois dados determinam uma única reta que passa por eles, mas não provam que o preço se comporte assim entre as medições. Se a cobrança for por hora iniciada, $1{,}1$ hora custa tanto quanto duas horas. O modelo contínuo deixa de valer.

## Descobrir a parte fixa da conta

Uma oficina cobrou $95$ reais por duas horas de serviço e $155$ reais por cinco horas. Suponha que cobre uma visita e, depois, um valor por hora, com frações de hora proporcionais. O que se pode descobrir comparando as duas contas?

A visita está incluída em ambas. Ao subtrair os totais, o valor da visita desaparece. Sobram $155-95=60$ reais referentes às três horas a mais. Cada hora custa, portanto, $20$ reais. Das duas primeiras horas conhecemos agora o custo, $40$ reais. A visita custou $95-40=55$ reais.

Para $t$ horas de trabalho, $C(t)=55+20t$. Usar $95/2$ como preço da hora distribuiria o custo da visita pelas duas horas do primeiro serviço. A taxa de $20$ reais responde a outra pergunta, quanto custa prolongar o serviço em uma hora.

Um orçamento de $130$ reais impõe $55+20t\le130$. Restam $75$ reais para o trabalho, suficientes para $75/20=3{,}75$ horas. Como $0{,}75\cdot60=45$, podemos contratar até três horas e quarenta e cinco minutos.

:::tente
Se a oficina cobrar cada hora iniciada por inteiro, quanto pagaremos por três horas e dez minutos? O orçamento ainda basta?
:::resposta
Teremos de pagar quatro horas, logo $55+4\cdot20=135$ reais. O orçamento deixa de bastar. Nesse regime, três horas completas são o maior tempo que os $130$ reais cobrem.
:::

## Uma reta para medições que não ficam alinhadas

Um sensor foi testado em quatro níveis conhecidos de uma grandeza $x$. As leituras $y$ foram as seguintes.

| $x$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $y$ | $2$ | $4$ | $5$ | $9$ |

Marque os pontos no plano, sem ligar as marcas. Esse desenho é o **diagrama de dispersão**. As alturas tendem a crescer, embora os acréscimos sejam $2$, $1$ e $4$. Nenhuma função afim passa pelos quatro pontos. A reta pelos extremos seria $y=2+7x/3$. Ela dá importância especial à primeira e à última leitura. Se todas as medições merecem o mesmo peso, faz sentido usar todas na escolha.

Para cada leitura, chame de **resíduo** o valor observado menos o previsto, $r_i=y_i-(ax_i+b)$. Resíduos positivos e negativos se cancelariam numa soma simples. O **método dos mínimos quadrados** escolhe a reta que torna mínima a soma $S=r_1^2+\cdots+r_n^2$. Ele penaliza desvios grandes com mais força que uma soma de distâncias. É uma escolha de critério, adequada quando se pretende ajustar as alturas para valores de $x$ conhecidos.

:::tente
Na tabela do sensor, quais são os resíduos da reta pelos dois extremos? Calcule a soma dos quadrados e guarde o resultado para comparar com o ajuste que usa todos os pontos.
:::resposta
A reta $2+7x/3$ passa pelos extremos, logo dois resíduos são zero. Em $x=1$, a diferença é $4-13/3=-1/3$. Em $x=2$, é $5-20/3=-5/3$. A soma dos quadrados é $1/9+25/9=26/9$, maior que $2$. Uma reta que aceite pequenos erros nas pontas pode reduzir esse total.
:::

## Deduzir a reta de mínimos quadrados

Escreva $\bar x$ e $\bar y$ para as médias das entradas e das saídas. O símbolo $\sum$ abrevia a soma sobre todas as linhas da tabela. Como $\sum x_i=n\bar x$, a soma dos desvios $u_i=x_i-\bar x$ é zero. Da mesma forma, $v_i=y_i-\bar y$ tem soma zero.

Fixe provisoriamente uma inclinação $a$. A diferença entre a altura prevista na entrada média e a média observada é $d=a\bar x+b-\bar y$. Reescrevendo o resíduo obtemos $r_i=v_i-au_i-d$. Agora expanda os quadrados. O termo que contém $d$ no primeiro grau é $-2d\sum(v_i-au_i)=0$. Sobra

$$
S=\sum(v_i-au_i)^2+nd^2.
$$

Para qualquer inclinação, escolhemos $d=0$. Assim a melhor reta passa pelo ponto das médias e $b=\bar y-a\bar x$. Falta escolher a inclinação. Escreva $A=\sum u_i^2$, $B=\sum u_iv_i$ e $C=\sum v_i^2$. Distribuir os quadrados restantes e completar o quadrado em $a$ dá

$$
S=Aa^2-2Ba+C
=A\left(a-\frac BA\right)^2+C-\frac{B^2}A.
$$

Se há pelo menos duas entradas distintas, $A>0$. Logo a única inclinação que minimiza $S$ é $a=B/A$. Se todas as entradas coincidirem, as leituras só informam a melhor altura nessa única posição. Não determinam inclinação.

Na tabela anterior, $\bar x=1{,}5$ e $\bar y=5$. Vejamos as contas que fornecem a inclinação.

| $x_i$ | $u_i$ | $v_i$ | $u_i^2$ | $u_iv_i$ |
| --- | --- | --- | --- | --- |
| $0$ | $-1{,}5$ | $-3$ | $2{,}25$ | $4{,}5$ |
| $1$ | $-0{,}5$ | $-1$ | $0{,}25$ | $0{,}5$ |
| $2$ | $0{,}5$ | $0$ | $0{,}25$ | $0$ |
| $3$ | $1{,}5$ | $4$ | $2{,}25$ | $6$ |

Obtemos $A=5$, $B=11$ e $C=26$. Portanto $a=11/5=2{,}2$ e $b=5-2{,}2\cdot1{,}5=1{,}7$. A reta ajustada é $y=2{,}2x+1{,}7$. Os resíduos, na ordem dos dados, são $0{,}3$, $0{,}1$, $-1{,}1$ e $0{,}7$. Somam zero e seus quadrados somam $1{,}8$, como prevê $C-B^2/A$.

:::tente
Ajuste uma reta aos pontos $(0,1)$, $(1,3)$ e $(2,4)$. Verifique se ela passa pelo ponto das médias.
:::resposta
As médias são $1$ e $8/3$. Os desvios horizontais são $-1,0,1$, logo $A=2$. Os verticais são $-5/3,1/3,4/3$, portanto $B=5/3+4/3=3$. Temos $a=3/2$ e $b=8/3-3/2=7/6$. Na entrada $1$ a reta fornece $3/2+7/6=8/3$, a média das saídas.
:::

## O que a correlação linear consegue medir

Quando $A,C>0$, a correlação de Pearson é $r=B/\sqrt{AC}$. Seu sinal é o da inclinação. Da desigualdade $C-B^2/A\ge0$, pois uma soma de quadrados não pode ser negativa, vem $B^2\le AC$. Assim $-1\le r\le1$. Só ocorre $|r|=1$ quando a soma mínima dos quadrados dos resíduos é zero, ou seja, quando todos os pontos estão alinhados.

No exemplo, $r=11/\sqrt{130}$. O ajuste descreve bem o crescimento nas quatro entradas medidas. Usar a reta entre elas é interpolar. Estimar a saída em $x=100$ seria extrapolar muito além da região observada. O cálculo da correlação, sozinho, não diz se o sensor continuará respondendo da mesma maneira.

:::tente
Nos pontos $(-1,1),(0,0),(1,1)$, que correlação linear encontramos? Isso exclui uma relação entre as variáveis?
:::resposta
A média horizontal é zero. Os pontos extremos têm desvios verticais iguais e desvios horizontais opostos, enquanto o ponto central contribui zero. Logo $B=0$ e $r=0$. Ainda assim os três pontos satisfazem exatamente $y=x^2$. A associação é quadrática.
:::
