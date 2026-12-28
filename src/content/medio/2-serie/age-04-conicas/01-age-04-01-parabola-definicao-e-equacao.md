---
id: age-04-conicas-age-04-01
topicId: age-04-conicas
title: Parábola: definição e equação
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Obter a equação da parábola pela igualdade de duas distâncias.
status: ready
goals:
  - Obter a equação da parábola pela igualdade de duas distâncias
prerequisites:
tags:
  - age-04-01
canonicalIds:
  - AGE.04.01
---
## Parábola: definição e equação

Fixe um ponto $F$ fora de uma reta $r$. A **parábola** reúne os pontos cuja distância ao foco $F$ coincide com a distância à diretriz $r$. Coloque $F=(0,p)$ e $r$ em $y=-p$, com $p>0$.

Para $P=(x,y)$, a condição é $\sqrt{x^2+(y-p)^2}=\lvert y+p\rvert$. Como os membros são não negativos, podemos elevar ao quadrado sem alterar as soluções. Cancelando $y^2$ e $p^2$, resta $x^2=4py$.

O menor valor possível de $y$ é zero e ocorre em $x=0$. A origem é o vértice, a meio caminho entre foco e diretriz. Para um vértice em $(h,k)$, substitua $x,y$ por $x-h,y-k$.

### A distância medida de dois modos

Tome $p=2$. A curva é $x^2=8y$. Para $x=4$, obtemos $y=2$. O ponto $(4,2)$ fica a $4$ unidades do foco $(0,2)$ e a $4$ da reta $y=-2$.

Trocar o sinal do coeficiente de $y$ inverte a abertura. A equação $x^2=-8y$ só admite $y\le0$.

### Recuperar a diretriz quando se conhece a função

Considere o gráfico de $y=x^2-6x+11$. Para encontrar o vértice, reúna os termos que formam um quadrado. Como $(x-3)^2=x^2-6x+9$, ficam duas unidades fora dele. Assim, $y=(x-3)^2+2$. O menor valor de $y$ é $2$, atingido em $x=3$. A vertical $x=3$ divide o desenho em duas partes simétricas, pois substituir $x$ por $3+t$ ou $3-t$ produz o mesmo valor $2+t^2$.

Reescreva a igualdade como $(x-3)^2=1\cdot(y-2)$. O coeficiente $1$ corresponde a $4p$. Logo, a distância do vértice ao foco mede $1/4$. Como a abertura é para cima, o foco é $(3,9/4)$ e a diretriz é a horizontal $y=7/4$, igualmente afastada do vértice para baixo.

Uma conferência fora do eixo é mais informativa do que testar apenas o vértice. Em $x=4$, vem $y=3$. A distância à diretriz mede $3-7/4=5/4$. A distância ao foco mede $\sqrt{1^2+(3/4)^2}=5/4$.

### Uma abertura para o lado

Se a diretriz é vertical, a distância a ela se mede na horizontal. Com foco $(3,0)$ e diretriz $x=-3$, a condição é $(x-3)^2+y^2=(x+3)^2$. Ao expandir os quadrados, obtemos $y^2=12x$. Os pontos $(3,6)$ e $(3,-6)$ têm a mesma abscissa. Por isso a parábola inteira, aberta para a direita, não representa uma função de $x$ com valores em $y$.

### Uma medida feita na borda de uma antena

A seção de uma antena parabólica tem largura de $120$ cm na borda e profundidade de $15$ cm. Ponha o vértice na origem, com o eixo vertical. Cada ponta da borda fica a $60$ cm do eixo e $15$ cm acima do vértice. A igualdade $x^2=4py$ dá $60^2=4p\cdot15$. Logo $p=60$ cm. O foco fica $60$ cm acima do vértice, ou $45$ cm acima do plano da borda. Usar a largura inteira para $x$ quadruplicaria a distância calculada.

:::tente
Em $y=2(x-3)^2+2$, o que muda na posição do foco?
:::resposta
A equação fica $(x-3)^2=(y-2)/2$. Agora $4p=1/2$ e $p=1/8$. O foco se aproxima do mesmo vértice, passando a $(3,17/8)$.
:::
