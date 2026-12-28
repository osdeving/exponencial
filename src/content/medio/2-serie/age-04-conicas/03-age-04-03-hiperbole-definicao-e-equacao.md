---
id: age-04-conicas-age-04-03
topicId: age-04-conicas
title: Hipérbole: definição e equação
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Distinguir os dois ramos de uma hipérbole pela diferença das distâncias.
status: ready
goals:
  - Distinguir os dois ramos de uma hipérbole pela diferença das distâncias
prerequisites:
tags:
  - age-04-03
canonicalIds:
  - AGE.04.03
---
## Hipérbole: definição e equação

Sejam $F_1=(-c,0)$ e $F_2=(c,0)$, com $0<a<c$. A **hipérbole** é definida por $\lvert d_1-d_2\rvert=2a$, onde $d_i$ mede a distância a $F_i$. O módulo inclui os dois ramos.

À direita, $d_1-d_2=2a$. A diferença dos quadrados é $4cx$, logo $d_1+d_2=2cx/a$ e $d_2=cx/a-a$. Elevando ao quadrado e usando $d_2^2=(x-c)^2+y^2$, eliminamos $-2cx$ de ambos os lados. Fica $(c^2-a^2)x^2/a^2-y^2=c^2-a^2$.

Com $b^2=c^2-a^2$, a equação é $x^2/a^2-y^2/b^2=1$. Por reflexão ela vale no ramo esquerdo. A equação impõe $\lvert x\rvert\ge a$, de modo que a distância menor $c\lvert x\rvert/a-a$ é positiva e o cálculo se inverte.

### O espaço entre os ramos

Para $c=5$ e $a=3$, temos $b^2=25-9=16$. Em $y=0$ surgem $x=\pm3$. No vértice $(3,0)$ as distâncias são $8$ e $2$, com diferença $6$.

O segmento entre os vértices, salvo as extremidades, está fora da curva. Em $x=0$, por exemplo, as distâncias focais são iguais.

### Uma diferença de tempos de chegada

Dois microfones no mesmo plano, separados por $10$ m, registram um estalo. Admita que o som se propague em linha reta com velocidade constante de $340$ m/s. O microfone da direita recebe o som $1/100$ de segundo antes do outro. Mesmo sem saber o instante do estalo, podemos localizar parte do plano onde ele ocorreu.

O tempo até cada microfone é a distância percorrida dividida pela velocidade. Ao subtrair os instantes de chegada, o instante de emissão desaparece. O percurso até o microfone da esquerda foi $340/100=3{,}4$ m mais longo.

Coloque a origem no meio dos microfones. Temos $2c=10$ e $2a=3{,}4$, portanto $c=5$ e $a=1{,}7$. Segue que $b^2=25-2{,}89=22{,}11$. A origem do som pertence a $x^2/2{,}89-y^2/22{,}11=1$. Aqui sabemos qual microfone recebeu o sinal primeiro. Só o ramo $x>0$ atende à medição. Incluir o outro ramo aceitaria também os estalos ouvidos primeiro à esquerda.

A desigualdade triangular impõe ainda um limite. Ir do estalo ao primeiro microfone e depois ao segundo dá um percurso pelo menos tão longo quanto ir diretamente ao segundo. A diferença dos trajetos diretos nunca supera $10$ m.

:::tente
Um atraso de $0{,}04$ s seria compatível com o modelo?
:::resposta
Exigiria uma diferença de $340\cdot0{,}04=13{,}6$ m, maior que a separação dos microfones. Nenhuma posição do estalo satisfaz essa medida.
:::
