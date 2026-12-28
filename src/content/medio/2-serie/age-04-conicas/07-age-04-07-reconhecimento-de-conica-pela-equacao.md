---
id: age-04-conicas-age-04-07
topicId: age-04-conicas
title: Reconhecimento de cônica pela equação
difficulty: Médio
estimatedMinutes: 49
order: 7
summary: Reconhecer uma cônica alinhada aos eixos e verificar se ela é degenerada.
status: ready
goals:
  - Reconhecer uma cônica alinhada aos eixos e verificar se ela é degenerada
prerequisites:
tags:
  - age-04-07
canonicalIds:
  - AGE.04.07
---
## Reconhecimento de cônica pela equação

Para uma equação quadrática sem termo $xy$, agrupe as parcelas em $x$ e em $y$. Complete quadrados. Se houver dois quadrados com coeficientes do mesmo sinal, uma soma positiva após normalização indica elipse, inclusive a circunferência. Com sinais opostos e constante não nula, surge uma hipérbole.

Se apenas uma variável aparece ao quadrado e a outra aparece linearmente com coeficiente não nulo, podemos isolar a variável linear e obter uma parábola.

### Antes de dividir

Em $4x^2+y^2-8x+6y=3$, complete os quadrados. A forma $4(x-1)^2+(y+3)^2=16$ dá, após a divisão por $16$, $(x-1)^2/4+(y+3)^2/16=1$. É uma elipse de centro $(1,-3)$.

Para $x^2-y^2=0$ não é possível dividir pelo segundo membro. Fatorando, $(x-y)(x+y)=0$ dá duas retas. Com termo $xy$, pode ser preciso girar os eixos antes de aplicar a classificação.

### Um produto que esconde dois quadrados

Considere $xy=2$. Se $x$ for positivo, então $y=2/x$ será positivo. Se $x$ for negativo, também $y$ será negativo. Os eixos nunca são atingidos. Podemos justificar que os dois ramos assim obtidos pertencem a uma hipérbole sem recorrer à aparência do desenho.

Trace um novo eixo na direção da diagonal $y=x$ e outro na direção perpendicular $y=-x$. As coordenadas de um ponto ao longo dessas direções podem ser tomadas como $u=(x+y)/\sqrt2$ e $v=(y-x)/\sqrt2$. A divisão por $\sqrt2$ mantém a unidade de comprimento. De fato, substituindo as expressões e expandindo, obtemos $u^2+v^2=x^2+y^2$. A mesma conta para diferenças de coordenadas preserva a distância entre quaisquer dois pontos.

Agora subtraia os quadrados em vez de somá-los. Resulta $u^2-v^2=((x+y)^2-(y-x)^2)/2=2xy$. A condição $xy=2$ se transforma em $u^2-v^2=4$. Dividindo por $4$, reconhecemos a hipérbole $u^2/4-v^2/4=1$. A passagem é reversível, pois $x=(u-v)/\sqrt2$ e $y=(u+v)/\sqrt2$.

### Uma pista para classificar a equação geral

Para $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$ com $A\ne0$, podemos enxergar os sinais sem calcular o ângulo de rotação. Complete o quadrado apenas nos termos de grau dois. Resulta

$A(x+By/(2A))^2+\frac{4AC-B^2}{4A}y^2$.

Os coeficientes dos dois quadrados têm produto $(4AC-B^2)/4$. Se $B^2-4AC<0$, os sinais são iguais. Se $B^2-4AC>0$, os sinais são opostos. Quando a diferença é zero, resta um só quadrado. Como podemos usar $x+By/(2A)$ e $y$ como novas variáveis e recuperar as antigas, o cálculo revela o tipo da parte quadrática. Essa mudança pode deformar as medidas e por isso não fornece os comprimentos dos eixos.

Para cônicas reais não degeneradas, os três casos correspondem, respectivamente, a elipse, hipérbole e parábola. As outras parcelas ainda precisam ser examinadas para excluir um ponto isolado, retas ou o conjunto vazio. Se $A=0$ e $C\ne0$, troque as variáveis. Quando ambos se anulam e $B\ne0$, a diferença de quadrados do exemplo anterior resolve a parte quadrática.

:::tente
Que figura a equação $xy=0$ descreve nas coordenadas originais?
:::resposta
Um produto real é nulo quando pelo menos um fator é zero. A figura é a união dos eixos $x=0$ e $y=0$. Nas novas coordenadas obteríamos as retas $u=v$ e $u=-v$.
:::

### Rotacionar os eixos sem alterar os comprimentos

Considere $5x^2+6xy+5y^2=8$. Como os coeficientes de $x^2$ e $y^2$ são iguais, a troca de $x$ com $y$ não altera a equação. A diagonal $y=x$ sugere uma direção para o novo eixo. Escolha os vetores unitários $(1,1)/\sqrt2$ e $(-1,1)/\sqrt2$, perpendiculares entre si. Um ponto de coordenadas $u,v$ nesses eixos tem

$$
x=\frac{u-v}{\sqrt2},\qquad y=\frac{u+v}{\sqrt2}.
$$

Somando os quadrados, obtemos $x^2+y^2=u^2+v^2$. Multiplicando as expressões, $xy=(u^2-v^2)/2$. A equação passa a $5(u^2+v^2)+3(u^2-v^2)=8$. Assim $8u^2+2v^2=8$, isto é, $u^2+v^2/4=1$. O semieixo de comprimento 2 está na direção de $v$, ao longo de $y=-x$.

Para o caso geral, gire os dois eixos pelo mesmo ângulo $\theta$. Escreva $c=\cos\theta$ e $s=\sin\theta$. Os novos vetores unitários têm componentes $(c,s)$ e $(-s,c)$. Portanto $x=cu-sv$ e $y=su+cv$. Ao expandir os quadrados, o coeficiente de $uv$ em $Ax^2+Bxy+Cy^2$ fica

$$
-2Acs+B(c^2-s^2)+2Csc.
$$

Usando as fórmulas do arco duplo, esse coeficiente se anula quando

$$
B\cos(2\theta)=(A-C)\sin(2\theta).
$$

Se $A\ne C$, podemos escolher $2\theta$ com tangente $B/(A-C)$. Se $A=C$ e $B\ne0$, basta escolher $\theta=45^\circ$. Se $B=0$, o termo misto já está ausente. Os termos lineares, quando existem, permanecem lineares após a troca. Podemos então completar os quadrados para localizar o centro ou vértice.

:::tente
Ao substituir $6xy$ por $-6xy$ no primeiro exemplo, os comprimentos dos semieixos mudam? Refaça só a parte da conta que depende de $xy$.
:::resposta
A soma vira $5(u^2+v^2)-3(u^2-v^2)=2u^2+8v^2$. A equação é $u^2/4+v^2=1$. Os comprimentos continuam 2 e 1, agora com o maior na direção de $u$.
:::

## Uma elipse em eixos inclinados e fora da origem

Uma equação reúne um termo misto e dois termos lineares,

$73x^2-72xy+52y^2-350x+200y+325=0$.

Para reconhecer o desenho, precisamos descobrir tanto a direção dos eixos quanto o lugar onde se cruzam. Comecemos pela direção. Na condição deduzida acima, $A-C=73-52=21$ e $B=-72$. Assim, a tangente de $2\theta$ deve ser $-72/21=-24/7$.

Para evitar aproximações, escolha $\cos(2\theta)=-7/25$ e $\sin(2\theta)=24/25$. O denominador $25$ vem de $\sqrt{7^2+24^2}$. Para $\theta$ no primeiro quadrante, as fórmulas do arco duplo dão

$\cos^2\theta=(1-7/25)/2=9/25$ e $\sin^2\theta=(1+7/25)/2=16/25$.

Logo $c=3/5$ e $s=4/5$. Poderíamos ter escolhido os sinais opostos para o par do ângulo duplo. Isso mudaria $\theta$ por um quarto de volta e trocaria os papéis dos eixos.

Nas coordenadas giradas, $x=(3u-4v)/5$ e $y=(4u+3v)/5$. Para recuperar $u,v$ a partir de um ponto do plano, multiplique a primeira igualdade por $3$ e a segunda por $4$. A soma dá $3x+4y=5u$. Analogamente, $-4x+3y=5v$.

### Organizar as substituições

Os coeficientes de $u^2$ e $v^2$ são os valores da parte quadrática nas direções unitárias escolhidas. Basta fazer $v=0,\,u=1$ e depois $u=0,\,v=1$ nessa parte. O termo $uv$ já foi anulado pela escolha do ângulo.

| Termo | Coeficiente depois da rotação |
| --- | --- |
| $u^2$ | $(73\cdot9-72\cdot12+52\cdot16)/25=25$ |
| $v^2$ | $(73\cdot16+72\cdot12+52\cdot9)/25=100$ |
| $u$ | $(-350\cdot3+200\cdot4)/5=-50$ |
| $v$ | $(350\cdot4+200\cdot3)/5=400$ |

O termo constante permanece $325$. Dividindo tudo por $25$, resulta $u^2+4v^2-2u+16v+13=0$. Agora agrupamos $u^2-2u=(u-1)^2-1$ e $4(v^2+4v)=4(v+2)^2-16$. Sobram $13-1-16=-4$ unidades fora dos quadrados. Portanto

$\frac{(u-1)^2}{4}+(v+2)^2=1$.

O centro tem coordenadas $(1,-2)$ nos eixos girados. Pela substituição original, fica em $(11/5,-2/5)$ no plano $xy$. O semieixo maior mede $2$ e acompanha a direção $(3/5,4/5)$. Somar e subtrair duas vezes essa direção dá os vértices $(17/5,6/5)$ e $(1,-2)$. O segundo é fácil de conferir na equação inicial, pois $73+144+208-350-400+325=0$.

![A elipse tem centro em onze quintos e menos dois quintos. O eixo maior avança três unidades para cada quatro de subida. Os vértices estão marcados nas duas pontas.](/content-assets/geometria/elipse-inclinada.svg)

:::tente
Recupere no plano $xy$ as duas extremidades do eixo menor. Como conferir que são equidistantes do centro sem testar toda a equação inicial?
:::resposta
Nos eixos girados a segunda coordenada pode subir ou descer uma unidade a partir de $-2$, com $u=1$. Obtemos $(1,-1)$ e $(1,-3)$. Aplicando a transformação, chegamos a $(7/5,1/5)$ e $(3,-1)$. As diferenças em relação ao centro são $(-4/5,3/5)$ e $(4/5,-3/5)$. Seus módulos valem $1$.
:::

## Uma hipérbole que usa as mesmas direções

Examine agora $-7x^2+48xy+7y^2-50x+100y-300=0$. A razão $B/(A-C)$ vale $48/(-14)=-24/7$. Podemos conservar os eixos do exemplo anterior. A nova curva terá outro centro, pois os termos lineares mudaram.

O coeficiente de $u^2$ fica $(-7\cdot9+48\cdot12+7\cdot16)/25=25$. O de $v^2$ fica $(-7\cdot16-48\cdot12+7\cdot9)/25=-25$. As parcelas lineares se transformam em $50u+100v$. Divida por $25$ e complete os quadrados,

$u^2-v^2+2u+4v-12=0$,

$(u+1)^2-(v-2)^2=9$.

A diferença de sinais dá uma hipérbole. O centro nos eixos girados é $(-1,2)$ e no plano inicial é $(-11/5,2/5)$. Os vértices se afastam três unidades do centro ao longo do eixo de $u$. Para voltar à malha original, some e subtraia $(9/5,12/5)$ ao centro. Assim obtemos $(-2/5,14/5)$ e $(-4,-2)$.

As assíntotas passam pelo centro e têm equações $v-2=\pm(u+1)$. Para a primeira, $v-u=3$ dá $-7x-y=15$. Para a segunda, $v+u=1$ dá $-x+7y=5$. O encontro dessas retas fornece uma conferência independente da volta às coordenadas iniciais.

:::tente
Na equação original troque a constante $-300$ por $-75$. Que figura resulta?
:::resposta
Dividido por $25$, o termo constante passa de $-12$ a $-3$. O primeiro membro aumenta $9$ e a diferença de quadrados agora vale zero. A fatoração dá $v-2=u+1$ ou $v-2=-(u+1)$. A nova figura é o par de retas que antes eram as assíntotas.
:::

## Uma parábola inclinada com vértice deslocado

Em $9x^2+24xy+16y^2+20x-140y=0$, a parte quadrática já é o quadrado de $3x+4y$. Usar diretamente esse número como coordenada multiplicaria por cinco os comprimentos na direção escolhida. Para conservar distâncias, use $u=(3x+4y)/5$ e, na perpendicular, $v=(-4x+3y)/5$.

Obtemos $25u^2$ para a parte quadrática. A expressão $20x-140y$ vira $4(3u-4v)-28(4u+3v)=-100u-100v$. Dividindo tudo por $25$, temos $u^2-4u-4v=0$. Some $4$ aos dois lados de $u^2-4u=4v$ para obter

$(u-2)^2=4(v+1)$.

O eixo de simetria é $u=2$. A curva abre para valores crescentes de $v$ e o vértice fica em $(2,-1)$ nessas coordenadas. O coeficiente $4$ corresponde a $4p$, logo a distância focal é $p=1$. O foco é $(2,0)$ e a diretriz é $v=-2$.

Voltando ao plano $xy$, o vértice fica em $(2,1)$, o foco em $(6/5,8/5)$ e a diretriz é $-4x+3y=-10$. A distância do vértice à reta é $\lvert-8+3+10\rvert/5=1$. A diferença do vértice para o foco é $(-4/5,3/5)$, de módulo $1$, exatamente como se exigia.

:::tente
Depois de girar os eixos, outra equação se reduziu a $u^2-4u+3=0$, sem termo em $v$. Ainda há parábola? Identifique a figura nas coordenadas originais da seção.
:::resposta
A fatoração $(u-1)(u-3)=0$ admite $u=1$ ou $u=3$, com qualquer $v$. As duas retas paralelas são $3x+4y=5$ e $3x+4y=15$. Uma parábola não degenerada precisaria do termo linear em $v$ para determinar uma ordenada para cada $u$.
:::
