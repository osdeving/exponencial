---
id: age-04-conicas-age-04-07
topicId: age-04-conicas
title: Reconhecimento de cônica pela equação
difficulty: Médio
estimatedMinutes: 24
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
