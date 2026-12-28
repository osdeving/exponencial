---
id: geo-06-circunferencia-e-circulo-geo-06-05
topicId: geo-06-circunferencia-e-circulo
title: Posições relativas entre reta e circunferência
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Decidir se uma reta atravessa, toca ou evita a circunferência.
status: ready
goals:
  - Decidir se uma reta atravessa, toca ou evita a circunferência
prerequisites:
tags:
  - geo-06-05
canonicalIds:
  - GEO.06.05
---
## Posições relativas entre reta e circunferência

Trace do centro $O$ a perpendicular à reta, com pé $H$. Ponha $OH=d$. Para qualquer ponto $P$ da reta, $OP^2=d^2+HP^2$. Encontrar um ponto da circunferência exige então $HP^2=r^2-d^2$.

Se $d<r$, há dois pontos simétricos em relação a $H$ e a reta é secante. Se $d=r$, apenas $H$ serve e a reta é tangente. Se $d>r$, o quadrado teria de ser negativo e a reta é exterior.

### Três retas horizontais

Numa circunferência centrada na origem e de raio $4$, as retas $y=-2$, $y=4$ e $y=5$ distam $2$, $4$ e $5$ do centro. Há respectivamente dois, um e nenhum encontro.

Uma distância é sempre não negativa. A reta $y=-6$ fica a seis unidades da origem.

### Uma linha pode cortar o disco sem passar pelo centro

Considere uma pista reta de direção horizontal que deve atravessar uma praça circular de raio 5 m. O projeto exige que o trecho da pista dentro da praça meça 8 m. Represente a pista pela sua linha central, de largura desprezível. A que distância do centro da praça deve passar?

O segmento de 8 m é uma corda. A perpendicular traçada do centro até a pista termina no meio desse segmento. Assim, o triângulo usado no cálculo tem hipotenusa 5 e um cateto de 4 m, a metade da largura do corte. Para a distância $d$, resta $d^2=25-16=9$. Logo a pista deve passar a 3 m do centro.

Ainda não determinamos uma única posição. Se o centro for a origem e os eixos estiverem em metros, tanto $y=3$ quanto $y=-3$ servem. Em cada uma dessas linhas, os pontos onde se entra e sai da praça têm abscissas $-4$ e 4.

:::tente
Com a mesma direção horizontal, quantas pistas produziriam um trecho interno de exatamente 10 m? E de 12 m?
:::resposta
Para 10 m, a meia corda mede 5 e a distância ao centro é zero. Só a reta horizontal pelo centro serve. Para 12 m, a meia corda mediria 6, maior que a hipotenusa 5. Nenhuma reta serve.
:::
