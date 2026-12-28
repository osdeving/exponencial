---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-01
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Grau e radiano
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Medir um ângulo pelo comprimento de arco em unidades do raio.
status: ready
goals:
  - Medir um ângulo pelo comprimento de arco em unidades do raio
prerequisites:
tags:
  - tri-02-01
canonicalIds:
  - TRI.02.01
---
## Uma volta medida de duas maneiras

Prenda duas marcas a uma roda, uma a 10 cm do centro e outra a 20 cm. Dê um quarto de volta. A primeira marca percorre um quarto de uma circunferência de comprimento $20\pi$ cm, logo anda $5\pi$ cm. A segunda percorre $10\pi$ cm. Apesar dos caminhos de comprimentos diferentes, o giro foi o mesmo.

Há duas maneiras naturais de descrever o giro. Podemos contar a fração de volta, atribuindo por convenção $360^\circ$ a uma volta inteira, ou medir o arco tomando o próprio raio como unidade. No exemplo, $5\pi/10=10\pi/20=\pi/2$. Assim aparece a medida em radianos de um ângulo reto.

Marque numa circunferência um arco de comprimento igual ao raio. O ângulo central correspondente mede **um radiano**. Para um arco de comprimento $s$ e raio $r>0$, a medida em radianos é $s/r$. A razão independe do tamanho do desenho, pois ampliar a figura multiplica as duas medidas pelo mesmo fator.

Uma volta completa mede $2\pi r/r=2\pi$ radianos, ou $360^\circ$. Assim, para passar de graus a radianos, multiplique o valor em graus por $\pi/180$. Na direção inversa, use $180/\pi$.

### O ponteiro dos minutos

Em $10$ minutos o ponteiro percorre $10/60$ de volta, isto é, $60^\circ$ ou $\pi/3$ radianos em módulo. Se mede $12$ cm, a ponta percorre um arco de $12\cdot\pi/3=4\pi$ cm.

A fórmula $s=r\theta$ supõe $\theta$ medido em radianos. Inserir $60$ diretamente daria o comprimento de várias voltas.

### O setor circular

Suponha que uma fatia de um disco de raio 6 tenha arco de comprimento 5. Seu ângulo central é $5/6$ radiano. Para saber a área da fatia, compare-a com o disco inteiro. A fração do disco ocupada pelo setor é a mesma fração da volta ocupada pelo arco. Podemos perceber isso dividindo o disco em setores de ângulos iguais.

A circunferência mede $12\pi$ e o disco tem área $36\pi$. A área pedida é, portanto, $(5/(12\pi))\cdot36\pi=15$ unidades quadradas. Para um setor de ângulo $0\le\theta\le 2\pi$, a mesma conta dá

$$
A=\frac{\theta}{2\pi}\cdot\pi r^2
 =\frac{r^2\theta}{2}=\frac{rs}{2}.
$$

Ao dobrar apenas o raio e conservar o giro, o arco dobra, mas a área quadruplica. As unidades de comprimento e área antecipam essa diferença.

:::tente
Uma roda de raio 30 cm rola sem deslizar por uma distância de 45 cm em linha reta. Quanto girou em radianos?
:::resposta
Sem deslizamento, o comprimento de arco que passou pelo chão mede 45 cm. Dividindo pelo raio na mesma unidade, encontramos $45/30=1{,}5$ radiano de giro.
:::
