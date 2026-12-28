---
id: trigonometry-applications
topicId: trigonometry
title: Aplicações no Triângulo Retângulo
difficulty: Difícil
estimatedMinutes: 12
order: 3
summary: Escolher razões trigonométricas e resolver triângulos oblíquos por projeção.
status: ready
goals:
  - Escolher razões trigonométricas e resolver triângulos oblíquos por projeção
prerequisites:
tags:
canonicalIds:
  - TRI.01.04
  - TRI.01.05
  - TRI.01.06
  - TRI.01.07
---
## A altura que falta no desenho

Uma pessoa enxerga a ponta de uma antena sob um ângulo de $30^\circ$ acima da horizontal. A pessoa e a base da antena estão no mesmo terreno plano. A distância horizontal até a base é de $12\sqrt3$ m e os olhos da pessoa ficam a $1{,}6$ m do chão.

Trace uma horizontal saindo dos olhos até encontrar a antena. Essa linha divide a altura da antena em dois trechos. O inferior, de $1{,}6$ m, fica fora do triângulo retângulo. Se $h$ indica o trecho superior, a definição da tangente dá

$$
\frac{h}{12\sqrt3}=\frac1{\sqrt3}.
$$

Multiplicar por $12\sqrt3$ dá $h=12$ m. A altura inteira é $12+1{,}6=13{,}6$ m. Confundir o ponto de observação com o chão faria a conta trigonométrica correta dar uma resposta incompleta.

### Quando se conhece o lado inclinado

Uma rampa sobe $3$ m em $4$ m horizontais. A tangente da inclinação é $3/4$. Já o seno é $3/5$, pois o comprimento inclinado vem de $\sqrt{3^2+4^2}=5$. Antes de escolher a razão, indique no desenho quais distâncias foram dadas.

### Como estender a conta a outros triângulos

Se um ângulo $A$ ultrapassa $90^\circ$ e fica abaixo de $180^\circ$, o pé da perpendicular cai no prolongamento da base. Usamos o ângulo agudo $180^\circ-A$ para medir os comprimentos. O seno conserva o valor desse ângulo agudo e o cosseno recebe sinal negativo, pois o deslocamento horizontal agora vai para a esquerda. Com essas projeções orientadas ainda vale $\cos^2 A+\sin^2 A=1$ por Pitágoras.

Num triângulo qualquer, sejam $a,b,c$ os lados opostos a $A,B,C$. Coloque $A$ na origem e $B=(c,0)$. O terceiro vértice é $(b\cos A,b\sin A)$, tomando-o acima da base. Por Pitágoras, $a^2=(c-b\cos A)^2+(b\sin A)^2$. Como $\cos^2 A+\sin^2 A=1$, vem a **lei dos cossenos**, $a^2=b^2+c^2-2bc\cos A$. Para ângulo obtuso o cosseno é negativo, pois a projeção fica atrás de $A$.

A altura sobre $AB$ é $b\sin A=a\sin B$. Dividindo pelos senos positivos, obtemos $a/\sin A=b/\sin B$. Repetindo por outra base, ambas as razões são iguais a $c/\sin C$. É a **lei dos senos**.

Essa mesma altura fornece a área $bc\sin A/2$ ao multiplicá-la pela base $c$ e dividir por dois. Por exemplo, para lados 5 e 8 formando $60^\circ$, a área é $5\cdot8\cdot(\sqrt3/2)/2=10\sqrt3$ unidades quadradas.

### Duas direções a partir do mesmo ponto

Duas trilhas retilíneas de comprimentos $5$ e $8$ partem de um ponto formando $60^\circ$. Pela lei dos cossenos, a distância $d$ entre os finais satisfaz $d^2=25+64-2\cdot5\cdot8\cdot(1/2)=49$. Portanto $d=7$.

Conhecer o seno de um ângulo pode deixar duas escolhas. Tanto $30^\circ$ como $150^\circ$ têm seno $1/2$. Confira se o ângulo procurado é agudo ou obtuso.

Para entender a passagem das projeções à distância entre os finais das trilhas, desenhe a primeira na horizontal. A de 8 unidades avança $8\cos60^\circ=4$ na horizontal e $8\sin60^\circ=4\sqrt3$ na vertical. A outra chega à coordenada horizontal 5. Entre os finais sobra uma diferença horizontal de 1 e vertical de $4\sqrt3$. Pitágoras dá $1^2+(4\sqrt3)^2=49$ para o quadrado da distância, exatamente o resultado da lei dos cossenos.

Na fórmula geral, o termo $-2bc\cos A$ vem do produto cruzado em $(c-b\cos A)^2$. Quando $A=90^\circ$, a projeção é zero. Desaparece esse termo e recuperamos o teorema de Pitágoras.

:::tente
Dois caminhos retilíneos partem de uma praça e formam $120^\circ$. Caminhando 3 km por um e 5 km pelo outro, a que distância ficam os dois pontos de chegada?
:::resposta
Pela lei dos cossenos, $d^2=3^2+5^2-2\cdot3\cdot5\cos120^\circ$. O cosseno vale $-1/2$, pois a projeção de $60^\circ$ troca de sinal. Logo $d^2=34+15=49$ e $d=7$ km. O ângulo obtuso explica por que o lado oposto supera o que obteríamos com um ângulo reto.
:::
