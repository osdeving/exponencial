---
id: age-05-vetores-age-05-02
topicId: age-05-vetores
title: Vetor livre e vetor fixo
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Decidir quando a origem da seta é parte do dado.
status: ready
goals:
  - Decidir quando a origem da seta é parte do dado
prerequisites:
tags:
  - age-05-02
canonicalIds:
  - AGE.05.02
---
## Vetor livre e vetor fixo

Duas setas não nulas representam o mesmo **vetor livre** se têm o mesmo comprimento, a mesma direção e o mesmo sentido. Uma translação superpõe as duas. O vetor nulo corresponde a todos os deslocamentos sem mudança de posição.

No **vetor fixo**, além do deslocamento, registramos o ponto de aplicação. A distinção aparece ao empurrar uma porta. A mesma força na maçaneta e perto da dobradiça produz efeitos de rotação diferentes.

### Dois comandos no desenho

De $A=(1,3)$ a $B=(4,2)$ o deslocamento é $(3,-1)$. Para repetir o comando em $C=(-2,5)$, some $3$ à abscissa e retire $1$ da ordenada. A extremidade é $D=(1,4)$. As duas setas representam o mesmo vetor livre, mas partem de pontos distintos.

A igualdade de comprimentos garante apenas o mesmo módulo. As setas $(1,0)$ e $(0,1)$ são unitárias e têm direções diferentes.

### Como verificar se as setas admitem uma translação comum

Suponha que o editor de um desenho tenha guardado somente as posições dos extremos de duas setas. A primeira vai de $A$ a $B$, a segunda de $C$ a $D$. Há uma única translação capaz de levar $A$ a $C$, a que soma o deslocamento $C-A$. Resta saber se ela leva também $B$ a $D$.

Em cada coordenada, a condição é $B+(C-A)=D$. Subtraia $C$ e reagrupe. Obtemos $B-A=D-C$. Assim, comparar os deslocamentos calculados como chegada menos partida é suficiente para verificar a igualdade dos vetores livres. Nenhuma medida de ângulo é necessária.

No exemplo do desenho, para levar $A$ a $C$ somamos $(-3,2)$. Aplicando esse mesmo deslocamento a $B=(4,2)$, chegamos a $(1,4)$, exatamente $D$. Se ligarmos os pontos na ordem $A,B,D,C$, formaremos um paralelogramo. Suas diagonais $AD$ e $BC$ têm o mesmo ponto médio, pois $B-A=D-C$ também equivale a $A+D=B+C$.

Essa verificação algébrica funciona até quando os quatro pontos ficam alinhados. Nesse caso o desenho do paralelogramo se achata sobre uma única reta.

:::tente
A seta de $(0,0)$ até $(3,-1)$ e a de $(2,5)$ até $(-1,6)$ representam o mesmo vetor livre?
:::resposta
Os deslocamentos são $(3,-1)$ e $(-3,1)$. Uma translação conserva o sentido. Para obter a primeira seta a partir da segunda, ainda seria preciso trocar a origem pela extremidade.
:::
