---
id: geo-06-circunferencia-e-circulo-geo-06-10
topicId: geo-06-circunferencia-e-circulo
title: Coroas e setores circulares
difficulty: Médio
estimatedMinutes: 15
order: 10
summary: Calcular a parte de uma coroa circular delimitada por dois raios.
status: ready
goals:
  - Calcular a parte de uma coroa circular delimitada por dois raios
prerequisites:
tags:
  - geo-06-10
canonicalIds:
  - GEO.06.10
---
## Coroas e setores circulares

Uma **coroa circular** ocupa o espaço entre duas circunferências de mesmo centro, de raios $R>r$. Retirando o disco menor, a área restante é $\pi(R^2-r^2)$.

Divida a volta em partes angulares iguais. As partes são congruentes por rotação, logo têm áreas iguais. Para um setor de $\theta$ graus, entre $0$ e $360$, a fração usada é $\theta/360$. A mesma fração do contorno dá o comprimento de um arco.

### Um quarto de pista

Os raios medem $9$ m e $5$ m. A pista inteira ocupa $\pi(81-25)=56\pi$ m². Para uma curva de $90^\circ$, tome $90/360=1/4$ dessa área. O trecho ocupa $14\pi$ m².

A largura $9-5=4$ não é o raio de um círculo de área equivalente. Temos $R^2-r^2=(R-r)(R+r)$, que depende também da soma dos raios.

### A grade ao redor de uma pista curva

Para cercar o quarto de pista do exemplo, precisamos medir quatro trechos. Há o arco externo de raio 9, o arco interno de raio 5 e, nas duas pontas, segmentos retos que unem os arcos.

O arco externo é um quarto de $18\pi$ m e o interno é um quarto de $10\pi$ m. Como a grade percorre ambas as bordas, somamos os comprimentos. Obtemos $(18\pi+10\pi)/4=7\pi$ m. Cada trecho reto tem comprimento $9-5=4$ m. Logo o perímetro da peça é $7\pi+8$ metros.

Na conta da área retiramos a parte interna. Na conta da grade incluímos sua borda. Um furo reduz a quantidade de material para revestir o chão, mas acrescenta uma borda que também pode exigir proteção.

### Uma segunda leitura da área

A linha no meio da pista tem raio $(9+5)/2=7$ m. Seu arco de um quarto de volta mede $7\pi/2$ m. Multiplicar esse comprimento pela largura 4 dá $14\pi$ metros quadrados, o resultado já encontrado. A igualdade decorre da fatoração da diferença de quadrados.

:::tente
Ao juntar quatro dessas peças para completar a pista, o perímetro externo e interno somados serão quatro vezes o perímetro de cada peça?
:::resposta
Não. As emendas retas desaparecem do contorno. Restam só as duas circunferências, com soma $18\pi+10\pi=28\pi$ m. Quatro vezes o perímetro individual incluiria 32 m de emendas contadas em duplicidade.
:::
