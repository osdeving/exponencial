---
id: cal-04-outros-topicos-avancados-cal-04-01
topicId: cal-04-outros-topicos-avancados
title: Equações diferenciais elementares
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Testar uma solução de equação diferencial e usar a condição inicial.
status: ready
goals:
  - Testar uma solução de equação diferencial e usar a condição inicial
prerequisites:
tags:
  - cal-04-01
  - elementar
canonicalIds:
  - CAL.04.01
---
## Da lei de variação à quantidade

No instante inicial, duas torneiras idênticas despejam um litro por minuto em recipientes diferentes. A vazão cresce dois litros por minuto a cada minuto. Ao fim de três minutos chega a 7 L/min. Um recipiente já continha 5 litros, o outro estava vazio. A diferença de volume se mantém em 5 litros enquanto nenhum recipiente transbordar.

A informação de que dispomos a cada instante é a derivada do volume. Para escrever a lei da vazão basta uma equação. Para escolher qual dos recipientes estamos descrevendo falta um segundo dado.

Em uma equação diferencial, a incógnita é uma função e a equação menciona uma ou mais derivadas. Verificar uma proposta consiste em derivá-la e substituir, respeitando o intervalo. A condição inicial fornece um valor da função em um ponto.

Quando $y'=g(t)$, procure uma primitiva de $g$. Em um intervalo, a constante de integração é determinada por uma condição inicial.

## Exemplo resolvido

Um reservatório recebe água à taxa $2t+1$ litros por minuto, com $t\ge0$ e volume inicial de 5 litros. Procuramos $V'(t)=2t+1$. A função $V(t)=t^2+t+C$ tem a taxa pedida. Como $V(0)=5$, vem $C=5$ e $V(3)=17$ litros, enquanto houver capacidade.

A função $t^2+t$ satisfaz a equação da taxa, mas deixa o tanque vazio no instante inicial.

## Uma aproximação feita por passos

Um programa pode estimar o volume atualizando-o no fim de cada minuto. Começa em 5 e usa a vazão do início de cada intervalo. Soma, sucessivamente, $1\cdot1$, $3\cdot1$ e $5\cdot1$ litros. Chega a 14 litros, três a menos que o valor exato.

A origem da diferença aparece ao calcular o ganho exato em um passo de duração $h$,

$$
V(t+h)-V(t)=(2t+1)h+h^2.
$$

O programa usou apenas o primeiro termo, como se a vazão permanecesse constante durante o passo. Essa aproximação pela tangente recebe o nome de **método de Euler**.

Com $n$ passos iguais nos três minutos, $h=3/n$. Neste problema cada passo perde $h^2$ litros, independentemente do instante. O erro total vale $nh^2=9/n$. Com 30 passos esperamos $17-0{,}3=16{,}7$ litros. A estimativa de erro depende da equação estudada.

## Quando a taxa depende da própria quantidade

Imagine agora um tanque que perde metade do volume atual por unidade de tempo, em termos de taxa instantânea. O modelo é $V'=-V/2$. Já não conhecemos o lado direito apenas pelo relógio. A proposta $V(t)=10-5t$ começa em 10 e tem a taxa inicial correta, mas em $t=1$ sua derivada continua $-5$, enquanto $-V(1)/2=-2{,}5$. Conferir só o instante inicial deixaria passar esse erro.

Podemos desenhar a informação de $V'=-V/2$ antes de resolver a equação. Sobre cada ponto $(t,V)$, trace um pequeno segmento com inclinação $-V/2$. Na altura 4 a inclinação é $-2$, na altura 2 é $-1$ e na altura zero os segmentos são horizontais. Esse desenho é um **campo de direções**. Uma curva solução deve acompanhar as direções indicadas em todos os pontos por onde passa.

:::tente
O reservatório com 5 litros iniciais tem capacidade de 25 litros. Até que instante o modelo de entrada de água vale sem transbordamento?
:::resposta
Resolvendo $t^2+t+5=25$, vem $(t+5)(t-4)=0$. O tempo $-5$ não pertence ao domínio. Como a taxa $2t+1$ é positiva desde o início, o tanque chega à capacidade pela primeira vez aos 4 minutos.
:::
