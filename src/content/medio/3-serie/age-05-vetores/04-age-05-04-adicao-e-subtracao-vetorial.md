---
id: age-05-vetores-age-05-04
topicId: age-05-vetores
title: Adição e subtração vetorial
difficulty: Médio
estimatedMinutes: 15
order: 4
summary: Compor deslocamentos e interpretar a diferença como uma seta entre extremidades.
status: ready
goals:
  - Compor deslocamentos e interpretar a diferença como uma seta entre extremidades
prerequisites:
tags:
  - age-05-04
canonicalIds:
  - AGE.05.04
---
## Adição e subtração vetorial

Uma caminhada de $A$ até $B$, seguida de outra de $B$ até $C$, produz o deslocamento $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. Em coordenadas, o ponto intermediário desaparece da soma $(B-A)+(C-B)=C-A$.

Para somar vetores livres, encoste a origem do segundo na extremidade do primeiro. Para subtrair $v$, some a seta oposta $-v$. Se $u$ e $v$ partem do mesmo ponto, $u-v$ vai da ponta de $v$ à de $u$, pois $v+(u-v)=u$.

### Dois movimentos no mapa

Com $u=(5,1)$ e $v=(-2,3)$, o deslocamento acumulado é $(5-2,1+3)=(3,4)$. Para ir diretamente da extremidade de $v$ à de $u$, calcule $u-v=(5+2,1-3)=(7,-2)$. Confira somando a $v$.

Os módulos não se somam em geral. Dois movimentos unitários perpendiculares produzem uma diagonal de comprimento $\sqrt2$, menor que $2$.

### Uma travessia com correnteza

Uma canoa avança $4$ m por segundo rumo ao norte em relação à água. No mesmo intervalo, a corrente arrasta a água $3$ m para leste em relação à margem. Tome o leste como direção positiva horizontal e o norte como vertical. Para quem observa da margem, a soma em um segundo é $(0,4)+(3,0)=(3,4)$.

No desenho, caminhe primeiro os $4$ m para o norte e depois os $3$ m para leste. Inverta a ordem. Os dois caminhos acompanham lados opostos de um retângulo e terminam na mesma ponta da diagonal. O mesmo raciocínio com um paralelogramo vale para direções oblíquas. A comutatividade da soma de vetores também se lê nas componentes, pois em cada uma delas somamos números reais.

O deslocamento visto da margem mede $5$ m por segundo. Se o rio tem $40$ m de largura, a componente que vence essa largura continua sendo $4$ m por segundo. A travessia dura $10$ segundos. Durante esse tempo, a corrente leva a embarcação $30$ m para leste. O caminho reto observado da margem mede $50$ m.

:::tente
Com outra embarcação, o movimento observado da margem em um segundo foi $(1,5)$. Mantida a corrente $(3,0)$, qual foi o movimento em relação à água?
:::resposta
Procuramos $v$ tal que $v+(3,0)=(1,5)$. Subtraindo a corrente, obtemos $v=(-2,5)$. A embarcação avançou $2$ m para oeste em relação à água, mesmo terminando a leste da partida.
:::
