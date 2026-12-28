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

## Dois lados e um ângulo podem produzir dois triângulos

Conhecemos o ângulo $A=30^\circ$ e os lados $AC=10$ e $BC=6$. O ângulo conhecido não está entre os dois lados dados. Fixe $A$ na origem e desenhe a semirreta horizontal positiva na qual deve ficar $B$. A medida do ângulo e o lado $AC$ já determinam $C$ acima dessa semirreta. Como $BC=6$, as posições possíveis de $B$ são os encontros da semirreta com a circunferência de centro $C$ e raio 6.

Baixe a perpendicular de $C$ e chame de $H$ o pé. Temos $CH=10\sin30^\circ=5$ e $AH=10\cos30^\circ=5\sqrt3$. Por Pitágoras, $HB^2=6^2-5^2=11$. Podemos marcar $B$ à direita ou à esquerda de $H$ sem ultrapassar a origem. Assim, $AB=5\sqrt3-\sqrt{11}$ ou $AB=5\sqrt3+\sqrt{11}$.

![Com o mesmo lado AC e o mesmo ângulo em A, uma circunferência de centro C encontra a semirreta em dois lugares possíveis para B.](/content-assets/dados/dois-triangulos.svg)

Na lei dos senos, o mesmo problema aparece em $\sin B=10\sin30^\circ/6=5/6$. O ângulo agudo e seu suplemento têm esse seno. A escolha de $B$ à esquerda de $H$ dá o obtuso, pois a direção de $BA$ aponta para a esquerda e a de $BC$ aponta para cima e para a direita.

### Uma classificação que inclui a tangência

Denote $BC=a>0$ e $AC=b>0$. Se $0<A<90^\circ$, o ponto $H$ fica à frente de $A$ e a menor distância de $C$ até a semirreta é $h=b\sin A$. A circunferência deve alcançar a semirreta, mas seus encontros têm de ser distintos de $A$.

| Condição para $A$ agudo | Triângulos | Posição de $B$ |
| --- | --- | --- |
| $a<h$ | 0 | A circunferência não alcança a reta. |
| $a=h$ | 1 | $B=H$, com ângulo reto em $B$. |
| $h<a<b$ | 2 | Um ponto de cada lado de $H$, ambos à frente de $A$. |
| $a=b$ | 1 | Um encontro cai no próprio $A$ e é descartado. |
| $a>b$ | 1 | O encontro à esquerda de $H$ cai atrás de $A$. |

Para justificar o corte em $a=b$, compare $HB^2=a^2-h^2$ e $AH^2=b^2-h^2$. A distância de $H$ ao encontro mais próximo de $A$ se torna igual a $AH$ precisamente quando $a=b$.

Se $90^\circ\le A<180^\circ$, o pé $H$ coincide com $A$ ou fica atrás dele. Ao avançar de $A$ pela semirreta, a distância a $C$ cresce estritamente a partir de $b$. Com efeito, escrevendo $AB=x>0$, seu quadrado é $b^2+x^2-2bx\cos A$, onde $\cos A\le0$. Para $a>b$ há um encontro à frente de $A$. Para $a\le b$ não há nenhum. Estamos contando formas distintas, sem contar outra vez a imagem refletida do desenho.

:::tente
Faça $AC=8$ e $A=30^\circ$. Quantos triângulos são possíveis para $BC=3,4,6,8$? Se o ângulo passar a $150^\circ$, mantendo $BC=6$, o mesmo seno dá a mesma resposta?
:::resposta
A altura vale $8\cdot1/2=4$. Para os quatro raios, há respectivamente zero, um, dois e um triângulo. Com $150^\circ$, o pé da altura fica atrás da origem. O lado oposto ao ângulo obtuso precisaria superar 8. Embora o seno ainda seja $1/2$, não há triângulo com o lado oposto medindo 6.
:::

## A fórmula de Heron a partir da altura

Um terreno triangular tem lados 13, 14 e 15 metros. Se a base medir 14 m e a altura for desconhecida, podemos recuperá-la com dois triângulos retângulos. Há também uma expressão simétrica que calcula a área diretamente pelos três lados.

Se $A$ é o ângulo entre os lados $b,c$ e $a$ é o lado oposto, a área $K$ satisfaz $2K=bc\sin A$. A lei dos cossenos fornece $2bc\cos A=b^2+c^2-a^2$. Elevando ao quadrado e usando $\sin^2 A=1-\cos^2 A$, obtemos

$$
16K^2=(2bc)^2-(b^2+c^2-a^2)^2.
$$

Fatore como diferença de quadrados. Ao somar as bases dos quadrados aparece $(b+c)^2-a^2$. Ao subtrair, temos $a^2-(b-c)^2$. Cada fator ainda é uma diferença de quadrados, portanto

$$
16K^2=(b+c+a)(b+c-a)(a-b+c)(a+b-c).
$$

Escreva $s=(a+b+c)/2$, o semiperímetro. Os quatro fatores são $2s$, $2(s-a)$, $2(s-b)$ e $2(s-c)$. O produto dos quatro fatores 2 cancela o 16. Como as desigualdades triangulares tornam as quatro parcelas positivas, escolhemos a raiz positiva,

$$
K=\sqrt{s(s-a)(s-b)(s-c)}.
$$

No terreno, $s=21$. A área é $\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7\,056}=84$ m². A altura relativa à base de 14 m mede $2\cdot84/14=12$ m. Para conferir, as projeções dos lados de 13 e 15 m medem $\sqrt{169-144}=5$ e $\sqrt{225-144}=9$, cuja soma recupera 14.

:::tente
Aplique a fórmula a um triângulo de lados 5, 5 e 6. O que aconteceria se o último lado passasse a 10?
:::resposta
Para 5, 5 e 6, temos $s=8$ e $K=\sqrt{8\cdot3\cdot3\cdot2}=12$. A altura de 4 sobre a base de 6 confirma a conta. Para 5, 5 e 10, a soma dos lados menores iguala o maior. O fator $s-10$ zera e a área é zero. Os vértices ficam alinhados, sem formar um triângulo de área positiva.
:::
