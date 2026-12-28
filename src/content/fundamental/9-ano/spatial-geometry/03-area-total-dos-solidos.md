---
id: spatial-area
topicId: spatial-geometry
title: Área Total dos Sólidos
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Calcular áreas de superfícies pela decomposição em figuras planas.
status: ready
goals:
  - Calcular áreas de superfícies pela decomposição em figuras planas
prerequisites:
tags:
canonicalIds:
  - GEO.10.11
  - GEO.08.13
  - GEO.08.14
  - GEO.10.14
---
## Área Total dos Sólidos

Pense na quantidade de papel para revestir uma caixa. Num paralelepípedo retângulo de dimensões $a,b,c$, cada face tem outra igual do lado oposto. A área total é $2(ab+ac+bc)$.

Para um prisma reto, abra a faixa lateral. A largura é a soma dos lados da base, isto é, o perímetro $p$, e a altura é $h$. A área lateral é $ph$. Para fechar a peça acrescente duas áreas de base. A mesma construção no cilindro circular reto dá $2\pi rh+2\pi r^2$.

Num cone circular reto de geratriz $g$, o setor lateral tem raio $g$ e arco $2\pi r$. Ele ocupa a fração $r/g$ do disco de raio $g$. Sua área é portanto $\pi rg$. Para incluir a base, some $\pi r^2$.

### Lata aberta

Uma lata cilíndrica de raio $3$ cm e altura $8$ cm perdeu a tampa. A lateral mede $2\pi\cdot3\cdot8=48\pi$ cm². O fundo mede $9\pi$ cm². A superfície restante mede $57\pi$ cm², contando o material de um só lado.

Quando dois cubos são colados por uma face inteira, perdem-se duas faces da superfície externa, uma de cada cubo.

## A lateral do cone na planificação

Ao abrir a lateral de um cone circular reto ao longo de uma geratriz, obtemos um setor circular. Seu raio é o comprimento $g$ da geratriz, e seu arco mede exatamente o comprimento da circunferência da base do cone.

Num círculo de raio $R$, um ângulo central de $\alpha$ graus ocupa a fração $\alpha/360$ de uma volta, para $0\le\alpha\le360$. Setores determinados por ângulos iguais se sobrepõem por rotação. Por isso a mesma fração se aplica ao comprimento do arco e à área do setor. Para frações racionais, basta dividir a volta em partes iguais. Para as demais, aproximamos o ângulo por essas divisões.

$$
L=\frac{\alpha}{360}\,2\pi R,\qquad
A=\frac{\alpha}{360}\,\pi R^2.
$$

Daí $A=LR/2$. Se a base do cone tem raio $r=3$ e a geratriz mede $g=5$, o arco mede $6\pi$. O círculo de raio $5$ tem comprimento $10\pi$. A fração utilizada é $3/5$ e o ângulo do setor é $216^\circ$. A lateral mede $6\pi\cdot5/2=15\pi$ unidades quadradas. Somar a base de área $9\pi$ dá $24\pi$.

## Por dentro ou por fora

Uma esfera inscrita num cubo tangencia as seis faces por dentro. Se a aresta mede $6$, a distância entre duas faces opostas é o diâmetro da esfera, logo o raio é $3$. Nesse caso o cubo está circunscrito à esfera.

Na situação inversa, o cubo está inscrito na esfera e os oito vértices pertencem à superfície esférica. O diâmetro passa por dois vértices opostos. Pela aplicação de Pitágoras na face e depois no espaço, seu quadrado vale $6^2+6^2+6^2=108$. O raio da esfera circunscrita é $3\sqrt3$. Trocar as figuras de lugar altera o segmento usado como diâmetro.
