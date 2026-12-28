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

## Um erro que altera a próxima inclinação

Considere $y'=y$ com $y(0)=1$. A solução $y(t)=e^t$ se confere por derivação. Ao contrário do reservatório com entrada prescrita pelo relógio, neste problema a taxa do passo seguinte depende do valor que acabamos de estimar. Se o primeiro passo fornecer um valor baixo, a inclinação usada no segundo também será baixa.

Divida $[0,1]$ em $N$ partes iguais. Com $h=1/N$, a atualização é $Y_{j+1}=Y_j+hY_j=(1+h)Y_j$. Começando em 1, obtemos $Y_N=(1+1/N)^N$. A tabela compara esse número com $e\approx2{,}71828$.

| Passos | Aproximação no fim | Erro absoluto aproximado |
| --- | --- | --- |
| 1 | 2 | $0{,}71828$ |
| 2 | $2{,}25$ | $0{,}46828$ |
| 4 | $2{,}44141$ | $0{,}27688$ |
| 10 | $2{,}59374$ | $0{,}12454$ |
| 100 | $2{,}70481$ | $0{,}01347$ |

O erro diminui apesar de cada passo herdar a imprecisão dos anteriores. Para saber quando isso acontece, vamos separar o erro criado em um passo daquele que vem do passo precedente.

## Convergência de Euler em um intervalo fixo

Considere uma solução de $y'=f(t,y)$ no intervalo fechado $[t_0,t_0+T]$, com $T>0$. Admitimos que a solução existe, que $f$ é contínua e que, para algum $L\ge0$, em todo o intervalo e para quaisquer valores reais $u,v$,

$$
|f(t,u)-f(t,v)|\le L|u-v|.
$$

Essa é a **condição de Lipschitz na segunda variável**. Ela limita quanto a inclinação pode mudar se errarmos o valor de $y$. Para $f(t,y)=t-3y$, a diferença em módulo é $3|u-v|$, de modo que serve $L=3$. Para $f(t,y)=y^2$, a razão entre as diferenças vale $|u+v|$ para $u\ne v$. Não há constante global nesse caso. Em uma faixa $|y|\le B$, serve $2B$, mas para usar a estimativa local precisamos garantir que tanto a solução como os valores calculados permaneçam na faixa.

Escreva $t_j=t_0+jh$, $h=T/N$ e $Y_0=y(t_0)$. O método usa

$$
Y_{j+1}=Y_j+h f(t_j,Y_j).
$$

### Quanto se perde ao partir do ponto exato

Para um passo iniciado na solução exata, denote o erro local por

$$
r_j=y(t_{j+1})-y(t_j)-h f(t_j,y(t_j)).
$$

Como $y'=f(t,y(t))$, a diferença é a integral de $y'(s)-y'(t_j)$ de $t_j$ até $t_{j+1}$. Chame de $\omega(h)$ o supremo de $|y'(s)-y'(t)|$ para pares do intervalo com $|s-t|\le h$. A derivada é contínua pela hipótese sobre $f$ e, em um intervalo fechado e limitado, é uniformemente contínua. Portanto $\omega(h)\to0$ quando $h\to0^+$. O módulo da integral é limitado pelo comprimento do intervalo vezes a maior variação possível do integrando. Logo $|r_j|\le h\omega(h)$.

### Quanto se propaga de um passo para outro

Defina $E_j=|y(t_j)-Y_j|$. Subtraindo as duas fórmulas de avanço, aplicando a desigualdade triangular e depois a condição de Lipschitz, obtemos

$$
E_{j+1}\le E_j+hL E_j+h\omega(h)
=(1+hL)E_j+h\omega(h).
$$

Como $E_0=0$, o primeiro erro não supera $h\omega(h)$. O segundo não supera $[(1+hL)+1]h\omega(h)$. Repetindo, cada parcela antiga ganha mais um fator $1+hL$ e entra uma nova parcela. Por indução,

$$
E_j\le h\omega(h)\sum_{k=0}^{j-1}(1+hL)^k.
$$

Para $s\ge0$, temos $1+s\le e^s$. De fato, $e^s-1-s$ começa em zero e tem derivada $e^s-1\ge0$. Assim, cada termo da soma é no máximo $e^{khL}\le e^{LT}$. Há $j$ termos e $jh\le T$. Consequentemente,

$$
\max_{0\le j\le N}E_j\le T e^{LT}\omega(h).
$$

A quantidade $Te^{LT}$ fica fixa enquanto aumentamos o número de passos. O outro fator tende a zero. Provamos a **convergência** em todos os instantes da malha, sob as hipóteses declaradas e com aritmética exata.

:::tente
Se o valor inicial usado tiver erro $d>0$, que parcela se deve acrescentar à estimativa? Diminuir o passo garante que esse erro inicial desapareça?
:::resposta
Começamos agora com $E_0=d$. A recorrência propaga essa parcela como $(1+hL)^j d\le e^{LT}d$. Se $d$ for fixo, ela não precisa desaparecer. Para $y'=0$, os valores calculados mantêm exatamente o erro inicial em todos os passos. Para convergir à solução desejada em toda a malha basta que o erro inicial também tenda a zero.
:::

## Quando reduzir o passo pela metade reduz a cota pela metade

Se $y$ tem segunda derivada contínua e $|y''|\le M$ no intervalo, o teorema do valor médio dá $|y'(s)-y'(t_j)|\le M(s-t_j)$ durante o passo. Integrando esse limite linear, obtemos $|r_j|\le Mh^2/2$. No argumento anterior, podemos trocar $\omega(h)$ por $Mh/2$. Resulta

$$
\max_j E_j\le \frac{MT e^{LT}}2\,h.
$$

O erro local tem cota proporcional a $h^2$. Como há $T/h$ passos, a cota global é proporcional a $h$. Esse é o sentido de **primeira ordem**. A desigualdade não afirma que o erro observado sempre cairá exatamente pela metade.

Para $y'=y$ em $[0,1]$ com $y(0)=1$, podemos tomar $M=e$ e $L=1$. Com 100 passos, a cota é $e^2/200\approx0{,}03695$, acima do erro observado de cerca de $0{,}01347$. Para o reservatório inicial temos $L=0$ e $M=2$. Em três minutos a cota vale $3h=9/N$, exatamente o erro encontrado pela conta direta.

:::tente
Na equação $y'=-4y$ com $y(0)=1$, a solução exata $e^{-4t}$ diminui. O que ocorre com a aproximação usando $h=1$, $h=1/2$ e $h=1/4$? Isso contradiz a convergência?
:::resposta
O fator por passo é $1-4h$. Os três valores são $-3$, $-1$ e zero. No primeiro caso os sinais alternam e os módulos crescem, no segundo há oscilação sem decaimento e no terceiro a aproximação zera no primeiro passo. O resultado provado trata do limite quando $h$ tende a zero em intervalo fixo. Não promete bom comportamento para todo passo fixado de antemão.
:::
