---
id: age-03-circunferencia-age-03-05
topicId: age-03-circunferencia
title: Reta e circunferência
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Calcular os pontos de encontro de uma reta com uma circunferência.
status: ready
goals:
  - Calcular os pontos de encontro de uma reta com uma circunferência
prerequisites:
tags:
  - age-03-05
canonicalIds:
  - AGE.03.05
---
## Reta e circunferência

Um encontro deve satisfazer simultaneamente as duas equações. Se a reta está escrita como $y=mx+n$, substitua essa expressão na equação da circunferência. Surge uma quadrática em $x$ com coeficiente principal $1+m^2>0$.

Cada raiz real determina uma única ordenada. Duas raízes distintas dão uma secante, uma raiz dupla indica tangência e a ausência de raízes reais indica uma reta exterior.

### Um corte inclinado

Intercepte $y=x+1$ com $x^2+y^2=5$. A substituição dá $2x^2+2x-4=0$. Dividindo por $2$, temos $(x+2)(x-1)=0$. Para $x=-2$ vem $y=-1$. Para $x=1$ vem $y=2$. Os encontros são $(-2,-1)$ e $(1,2)$.

Para uma reta vertical $x=c$ não há coeficiente angular finito. Substitua diretamente o valor de $x$ e resolva em $y$.

### O comprimento da corda

Os dois encontros de uma secante com a circunferência são as extremidades de uma corda. É possível obter seu comprimento sem resolver o sistema. Seja $H$ o pé da perpendicular baixada do centro $C$ à reta, e seja $d=CH$. Para cada ponto $P$ da reta, vale $CP^2=d^2+HP^2$.

Nos encontros com a borda temos $HP^2=r^2-d^2$. Se $d<r$, podemos andar $\sqrt{r^2-d^2}$ para cada lado de $H$. Por isso $H$ fica no meio da corda e seu comprimento total é $2\sqrt{r^2-d^2}$. Quando $d=r$, o segmento se reduz ao ponto $H$. Quando $d>r$, a diferença é negativa e nenhum ponto da reta serve.

Na reta do exemplo, $x-y+1=0$, a distância da origem à reta é $1/\sqrt2$. Como $r^2=5$, a corda mede $2\sqrt{5-1/2}=3\sqrt2$. Confira pelos dois encontros já calculados. Para ir de $(-2,-1)$ até $(1,2)$, avançamos $3$ na horizontal e $3$ na vertical. Pitágoras devolve o mesmo resultado.

Se a reta atravessar o centro, a distância $d$ se anula e a corda mede $2r$. Para qualquer outra secante, subtraímos um quadrado positivo de $r^2$. Recuperamos por outro caminho o fato de o diâmetro ser a maior das cordas.

:::tente
Na circunferência $x^2+y^2=25$, quais retas verticais determinam cordas de comprimento $8$?
:::resposta
A meia corda mede $4$. Assim, $d^2+16=25$ e $d=3$. Há uma vertical de cada lado do centro, $x=3$ e $x=-3$.
:::
