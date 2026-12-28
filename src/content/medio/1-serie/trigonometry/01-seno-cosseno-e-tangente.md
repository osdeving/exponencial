---
id: trigonometry-intro
topicId: trigonometry
title: Seno, Cosseno e Tangente
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Apresenta as razões trigonométricas no triângulo retângulo.
status: ready
goals:
  - Reconhecer razões trigonométricas
  - Ler triângulos retângulos
prerequisites:
tags:
canonicalIds:
  - TRI.01.01
  - TRI.01.02
---
## A mesma inclinação em duas rampas

Uma rampa sobe 3 m em 4 m horizontais. Outra sobe 6 m em 8 m horizontais. A segunda leva a uma altura maior. Ainda assim, em cada metro horizontal, as duas sobem $3/4$ m.

As duas rampas desenham triângulos retângulos semelhantes. Em qualquer triângulo retângulo, fixar um dos ângulos agudos fixa também o outro, pois eles somam $90^\circ$. Triângulos assim têm lados correspondentes proporcionais. Ao aumentar todos os comprimentos pelo mesmo fator, o fator se cancela no quociente de dois lados. Por isso há razões que dependem apenas do ângulo.

### Identifique os lados no desenho

Escolha um ângulo agudo $t$. A hipotenusa $h$ fica em frente ao ângulo reto. O cateto oposto $o$ fica em frente a $t$. O outro cateto, adjacente ao ângulo escolhido, será $a$.

| Razão | Definição | Na primeira rampa |
| --- | --- | --- |
| Seno | $\sin t=o/h$ | $3/5$ |
| Cosseno | $\cos t=a/h$ | $4/5$ |
| Tangente | $\tan t=o/a$ | $3/4$ |

A primeira rampa tem comprimento $\sqrt{3^2+4^2}=5$ m por Pitágoras. Na segunda, a hipotenusa mede 10 m e o mesmo seno reaparece como $6/10$.

Divida agora $\sin t$ por $\cos t$. A hipotenusa desaparece do quociente $(o/h)/(a/h)=o/a$. Obtemos a tangente.

### E se a referência mudar?

No outro ângulo agudo, os dois catetos trocam de papel. O novo seno vale $4/5$ e a tangente passa a $4/3$. Uma tangente maior que 1 indica que a subida supera o avanço. Já um seno maior que 1 seria impossível, pois a hipotenusa é o maior lado.

As razões recíprocas também têm nomes. A **cossecante** é $h/o$, a **secante** é $h/a$ e a **cotangente** é $a/o$. Para os ângulos agudos de um triângulo retângulo, os três lados são positivos e essas divisões são válidas.

### Da razão ao comprimento

Um cabo parte do topo de um poste vertical e vai até o chão plano. Visto do ponto de fixação no chão, o ângulo entre o cabo e a horizontal é $t$. Já medimos o cabo, 13 m, e sabemos que $\tan t=5/12$. A que altura ele está preso?

Seria apressado responder 5 m só por ter visto o 5 no numerador. Essa tangente descreve tanto um triângulo com catetos 5 e 12 quanto outro com 10 e 24. Escreva as medidas como $5k$ e $12k$, com $k>0$. Por Pitágoras a hipotenusa mede

$$
\sqrt{(5k)^2+(12k)^2}=\sqrt{169k^2}=13k.
$$

Agora a medida do cabo fixa a escala. De $13k=13$ vem $k=1$, portanto a altura é de fato 5 m. Com um cabo de 26 m e a mesma inclinação, teríamos $k=2$ e a altura passaria a 10 m. Em ambos os desenhos o seno vale $5/13$. Foi preciso usar a medida de um lado para passar da forma do triângulo ao seu tamanho.

:::tente
Uma rampa sobe 12 cm a cada 100 cm de avanço horizontal. Qual razão trigonométrica vale $0{,}12$? O seno é maior ou menor que esse número?
:::resposta
A tangente é $12/100=0{,}12$. O seno tem o mesmo numerador, mas seu denominador é o comprimento inclinado, maior que 100 cm. Portanto o seno é menor que $0{,}12$.
:::
