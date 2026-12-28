---
id: metric-relations
topicId: geometry-similarity
title: Relações Métricas no Triângulo Retângulo
difficulty: Difícil
estimatedMinutes: 12
order: 3
summary: Deduzir relações de projeção e altura usando triângulos semelhantes.
status: ready
goals:
  - Deduzir relações de projeção e altura usando triângulos semelhantes
prerequisites:
tags:
canonicalIds:
  - GEO.04.13
  - GEO.04.15
  - GEO.04.16
---
## Relações Métricas no Triângulo Retângulo

No triângulo $ABC$, retângulo em $A$, baixe a altura $AH=h$ até a hipotenusa $BC=a$. Marque $BH=m$ e $HC=n$. Logo $m+n=a$.

Os triângulos $ABH$ e $CBA$ têm um ângulo reto e o mesmo ângulo em $B$. Pela semelhança, $AB/a=m/AB$ e portanto $AB^2=am$. Do outro lado, $AC^2=an$. Os dois triângulos menores também são semelhantes. Comparando os catetos, $m/h=h/n$, isto é, $h^2=mn$.

Há outra verificação. A área com base na hipotenusa é $ah/2$ e com base num cateto é $AB\cdot AC/2$. As duas medidas precisam coincidir.

### Reconstrução pelas projeções

Tome $m=4$ e $n=9$. A hipotenusa mede $13$ e a altura mede $\sqrt{36}=6$. Os catetos medem $\sqrt{52}=2\sqrt{13}$ e $\sqrt{117}=3\sqrt{13}$. O produto de ambos é $78$, o mesmo que $13\cdot6$.

Se o ângulo em $A$ não é reto, a semelhança pode desaparecer. Ainda se pode baixar a perpendicular. Com o pé dentro da base, Pitágoras fornece $AB^2=m^2+h^2$ e $AC^2=n^2+h^2$ sem supor $h^2=mn$.

## Uma relação para qualquer ceviana

Uma ceviana liga um vértice ao lado oposto. Num triângulo $ABC$, marque $D$ entre $B$ e $C$ e escreva $BD=m$, $DC=n$, $AD=d$. A **relação de Stewart** é

$$
n\,AB^2+m\,AC^2=(m+n)(d^2+mn).
$$

O peso de $AB^2$ é a medida do segmento mais afastado de $B$. Para justificar essa troca, coloque $D$ na origem, $B$ na posição $-m$ e $C$ em $n$ sobre uma reta horizontal. Se $A$ tem coordenadas $(x,h)$, então $d^2=x^2+h^2$. Por Pitágoras,

$$
AB^2=d^2+2mx+m^2,\qquad
AC^2=d^2-2nx+n^2.
$$

Multiplique a primeira igualdade por $n$ e a segunda por $m$. Ao somar, $2mnx$ se cancela com $-2mnx$. Resta a relação anunciada.

Por exemplo, tome $AB=5$, $AC=7$, $BD=2$ e $DC=4$. Temos $4\cdot25+2\cdot49=6(d^2+8)$. Logo $d^2=198/6-8=25$ e $AD=5$. A ceviana não precisa ser perpendicular à base.
