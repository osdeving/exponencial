---
id: exp-log-applications
topicId: exponential-logarithmic
title: Aplicações em Juros e Escalas
difficulty: Difícil
estimatedMinutes: 21
order: 3
summary: Do fator multiplicativo ao tempo necessário para alcançar uma meta.
status: ready
goals:
  - Modelar crescimento percentual
  - Interpretar escalas logarítmicas
  - Ler problemas contextualizados
prerequisites:
tags:
canonicalIds:
  - FUN.05.02
  - FUN.05.03
  - FUN.05.04
  - FUN.05.09
  - FUN.05.10
---
Um saldo de $100$ unidades que cresce $10\%$ sobre o valor atual passa a $110$ e depois a $121$. O segundo acréscimo é $11$. Se não há depósitos nem retiradas e a taxa por período é constante, cada atualização multiplica o saldo por $1+i$. Repetindo $n$ vezes, obtemos $S_n=S_0(1+i)^n$.

## Dois usos distintos do logaritmo

Com $S_0=100$ e $i=0{,}1$, em quantos períodos inteiros o saldo alcança $130$? De $1{,}1^n\ge1{,}3$ segue $n\ge\log_{10}(1{,}3)/\log_{10}(1{,}1)$, pois o logaritmo de base 10 é crescente e seu valor em $1{,}1$ é maior que o valor em 1, que é zero. Sem aproximar logaritmos, confira $1{,}1^2=1{,}21$ e $1{,}1^3=1{,}331$. O primeiro período suficiente é o terceiro.

Numa escala $L=\log_{10}(I/I_0)$, com intensidade e referência positivas, subtrair dois níveis dá $L_2-L_1=\log_{10}(I_2/I_1)$. A referência comum se cancela. Aumentar dois pontos multiplica a intensidade por $100$.

Duas variações opostas de $10\%$ não se desfazem. Os fatores $1{,}1$ e $0{,}9$ têm produto $0{,}99$. A segunda taxa incide sobre outra base.

## Descobrir a taxa a partir dos saldos

Um saldo de $200$ unidades passa a $242$ em dois períodos, sem outros movimentos. Se a taxa $i$ for a mesma em ambos, o fator acumulado é

$$
(1+i)^2=\frac{242}{200}=1{,}21.
$$

Exigindo $1+i>0$, obtemos $1+i=1{,}1$. A taxa por período é de $10\%$. Dividir o aumento total de $21\%$ por dois daria $10{,}5\%$, pois repartiria o acréscimo em duas parcelas iguais de $21$ unidades. No modelo composto, os acréscimos reais são $20$ e $22$.

## Um exemplo de decaimento

Certa quantidade se reduz à metade a cada três horas. Se no início havia $80$ unidades, após $t$ horas o modelo exponencial dá $Q(t)=80(1/2)^{t/3}$. Dividimos $t$ por três porque o expoente conta quantos intervalos de três horas decorreram.

Para que sobrem no máximo dez unidades, precisamos de $(1/2)^{t/3}\le1/8=(1/2)^3$. O decrescimento inverte a comparação entre os expoentes. Daí $t/3\ge3$, ou $t\ge9$ horas. Acompanhando a quantidade de três em três horas, obtemos $80,40,20,10$, o que confere com a conta.

## Medir o tempo em outra base

Uma expressão exponencial de base positiva $a$ pode ser escrita usando a base natural $e$. Pela definição de logaritmo, $e^{\ln a}=a$, logo $a^t=e^{t\ln a}$. No exemplo da redução à metade, isso permite escrever $Q(t)=80e^{-t(\ln2)/3}$. Para $t=3$ o expoente vale $-\ln2$, portanto o fator é $1/2$. A troca de base altera o coeficiente que acompanha o tempo e conserva a previsão para cada hora.

:::tente
Na escala $L=\log_{10}(I/I_0)$, a que fator na intensidade corresponde uma subida de meio ponto?
:::resposta
A razão das intensidades deve satisfazer $\log_{10}(I_2/I_1)=1/2$. Portanto $I_2/I_1=10^{1/2}=\sqrt{10}$. Duas subidas iguais multiplicam a intensidade por $10$.
:::

## Resfriamento de Newton e a temperatura ambiente

Uma bebida sai da cozinha a $90\,^\circ\mathrm C$ e fica numa sala mantida a $20\,^\circ\mathrm C$. Depois de cinco minutos o termômetro marca $55\,^\circ\mathrm C$. Para escolher o que deve decair, observe as diferenças em relação à sala. A diferença inicial era $70$ graus e a segunda é $35$. Caiu à metade o excesso de temperatura.

O modelo de resfriamento de Newton supõe que a taxa instantânea de variação da temperatura é proporcional à diferença para o ambiente e aponta para o equilíbrio. Numa descrição por intervalos iguais, assume-se que a cada intervalo permanece a mesma fração do excesso anterior. Se o ambiente é constante em $A$ e a diferença se reduz por um fator $q$ a cada $h$ minutos, temos

$$
T(t)=A+(T(0)-A)q^{t/h},\quad 0<q<1.
$$

Nos instantes $t=nh$, a fórmula vem das $n$ multiplicações sucessivas. Para os instantes intermediários, admitir a mesma lei em qualquer subdivisão igual de um intervalo determina o fator. Numa fração de $1/m$ do intervalo ele é a raiz positiva de ordem $m$ de $q$. A continuidade completa a extensão aos demais instantes, como em [Função exponencial](?leitura=exponential-function).

Para a bebida, $T(t)=20+70(1/2)^{t/5}$. Aos quinze minutos a previsão é $20+70/8=28{,}75$ graus. Para chegar a trinta, o excesso precisa ser dez. Assim $(1/2)^{t/5}=1/7$ e $t=5\log_2 7$ minutos, entre dez e quinze minutos, pois $4<7<8$.

A escrita usual $T(t)=A+(T(0)-A)e^{-kt}$ vem de $k=-\ln q/h>0$. Para acompanhar a verificação pela taxa instantânea, veja a [definição de derivada](?leitura=cal-02-derivadas-cal-02-01), as [regras do produto e da cadeia](?leitura=cal-02-derivadas-cal-02-02) e a [relação entre o sinal da derivada e o crescimento](?leitura=cal-02-derivadas-cal-02-03).

A própria exponencial tem derivada igual ao seu valor. Pela [série exponencial](?leitura=complex-equations), para $0<|h|\le1/2$, os termos posteriores a $1+h$ têm soma em módulo no máximo $|h|^2+|h|^3+\cdots\le2|h|^2$. Assim $(e^h-1)/h$ difere de $1$ no máximo por $2|h|$ e tende a um. Como $(e^{x+h}-e^x)/h=e^x(e^h-1)/h$, o limite é $e^x$.

Aplicando agora a regra da cadeia à expressão da temperatura, obtemos $T'(t)=-k(T(t)-A)$. Reciprocamente, se essa equação vale, a derivada de $e^{kt}(T(t)-A)$ é zero pela regra do produto. Logo essa expressão é constante e vale $T(0)-A$. Isso mostra em que sentido a lei instantânea leva à mesma fórmula.

Se o objeto começar mais frio que a sala, o excesso é negativo e vai se aproximando de zero por valores negativos. O modelo prevê aquecimento. Se a temperatura da sala variar muito ou se o objeto mudar de estado físico, as condições usadas para obter essa previsão precisam ser reexaminadas.

:::tente
Um líquido começa a $8$ graus num ambiente a $24$ graus e chega a $16$ graus após seis minutos. Determine o modelo e o primeiro instante em que a previsão atinge $22$ graus.
:::resposta
O excesso começa em $-16$ e passa a $-8$. O fator por seis minutos é $1/2$. Assim $T(t)=24-16(1/2)^{t/6}$. Para atingir $22$, precisamos de $(1/2)^{t/6}=2/16=1/8$. O expoente vale três, logo são dezoito minutos. A temperatura cresce estritamente, por isso esse instante é único.
:::

## Crescimento logístico e capacidade limitada

Considere uma comunidade de $1200$ pessoas. No início, $100$ conhecem determinada informação. Se supusermos simplesmente que o número dobra toda semana, a quarta semana daria $1600$ pessoas, acima do total. Como incorporar o limite sem interromper o crescimento de uma hora para outra?

Chame de $K$ a capacidade total e de $P(t)$ a quantidade que já recebeu a informação. Enquanto $0<P(t)<K$, compare a parte que falta com a parte já alcançada por meio de $R(t)=(K-P(t))/P(t)$. Uma hipótese logística é que **essa razão** se reduza por um fator constante em intervalos iguais. Se cair à metade por semana, começamos com $R(0)=1100/100=11$ e temos $R(t)=11\cdot2^{-t}$.

Para voltar à quantidade observada, multiplique por $P$ na igualdade $R=(K-P)/P$. Daí $P(R+1)=K$ e

$$
P(t)=\frac{1200}{1+11\cdot2^{-t}}.
$$

Em duas semanas a previsão é $1200/(1+11/4)=320$. Para alcançar metade da comunidade, as partes atingida e restante precisam ser iguais. Portanto $R=1$, o que dá $t=\log_2 11$, entre três e quatro semanas. À medida que $t$ cresce, a razão vai a zero e $P$ aproxima-se de $1200$. Valores fracionários representam a tendência do modelo, ainda que as contagens observadas sejam inteiras.

Partindo de $P(0)=P_0$, com $0<P_0<K$, a forma geral é

$$
P(t)=\frac{K}{1+Ae^{-kt}},\qquad
A=\frac{K-P_0}{P_0},\quad k>0.
$$

Uma derivação opcional explicita o significado da taxa. Diferencie $P=K/(1+R)$ com $R=Ae^{-kt}$. Como $R'=-kR$, temos $P'=kKR/(1+R)^2=kP(1-P/K)$. O fator $1-P/K$ é a fração disponível. Para pequena ocupação ele fica próximo de um. Perto da capacidade ele reduz o crescimento. O produto $P(1-P/K)=K/4-(P-K/2)^2/K$ é máximo na metade da capacidade.

:::tente
Uma curva logística tende a $900$, começa em $100$ e, após dois dias, atinge $300$. Qual é a previsão após quatro dias?
:::resposta
A razão entre a parte restante e a já atingida passa de $800/100=8$ para $600/300=2$. O fator em dois dias é $1/4$. Após mais dois dias a razão prevista é $1/2$, de modo que $P=900/(1+1/2)=600$. Triplicar a quantidade pela segunda vez teria produzido $900$ e ignorado a queda na fração disponível.
:::

## Como distinguir os modelos com uma tabela

Compare estas três sequências de medições feitas em intervalos de mesma duração.

| Série | Início | Um intervalo | Dois intervalos | Três intervalos |
| --- | --- | --- | --- | --- |
| I | $8$ | $12$ | $18$ | $27$ |
| II | $90$ | $55$ | $37{,}5$ | $28{,}75$ |
| III | $100$ | $300$ | $600$ | $800$ |

Na série I, os quocientes consecutivos são $3/2$, coerentes com crescimento exponencial. Na II, subtrair a referência conhecida de vinte graus deixa $70,35,17{,}5,8{,}75$, com razão $1/2$. Na III, se a capacidade conhecida é $900$, as razões entre o que falta e o que já se atingiu são $8,2,1/2,1/8$. A última transformação produz uma razão constante $1/4$ e sugere o modelo logístico.

Medidas reais podem ter ruído. Com dados estritamente positivos, uma exponencial exata torna $\ln P$ uma função afim do tempo. No resfriamento usamos $\ln|T-A|$, desde que $T\ne A$. No caso logístico usamos $\ln((K-P)/P)$. Comparar a regularidade dessas colunas e reservar uma observação para conferir a previsão ajuda a avaliar cada hipótese. Um bom ajuste na escala logarítmica minimiza erros nessa escala, o que pode dar um resultado distinto de minimizar os erros nas grandezas originais.

:::tente
Uma sequência de temperaturas é $52,36,28,24$ em intervalos iguais. Qual referência, $16$ ou $20$, deixa uma fração constante do excesso a cada medida?
:::resposta
Com $16$ sobram $36,20,12,8$. Os dois primeiros quocientes, $20/36$ e $12/20$, diferem. Com $20$ sobram $32,16,8,4$, sempre pela metade. Sob essa hipótese, a próxima temperatura prevista é $22$.
:::
