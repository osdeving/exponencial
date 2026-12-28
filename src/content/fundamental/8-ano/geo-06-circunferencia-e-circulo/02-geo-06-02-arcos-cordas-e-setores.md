---
id: geo-06-circunferencia-e-circulo-geo-06-02
topicId: geo-06-circunferencia-e-circulo
title: Arcos, cordas e setores
difficulty: Médio
estimatedMinutes: 14
order: 2
summary: Relacionar a medida de uma corda à distância ao centro.
status: ready
goals:
  - Relacionar a medida de uma corda à distância ao centro
prerequisites:
tags:
  - geo-06-02
canonicalIds:
  - GEO.06.02
---
## Arcos, cordas e setores

Dois pontos distintos da circunferência separam dois **arcos**. A corda é o segmento reto que liga os extremos. Cada arco e os dois raios correspondentes delimitam um setor circular.

Seja $M$ o meio da corda $AB$ que não passa pelo centro. Como $OA=OB$, o centro pertence à mediatriz de $AB$. Logo $OM$ é perpendicular à corda, e $AM^2=r^2-OM^2$ por Pitágoras.

### A largura de um corte

Num círculo de raio $10$, uma corda dista $6$ do centro. Metade da corda mede $\sqrt{100-36}=8$. A largura inteira é $16$.

Um setor depende do arco escolhido. Uma corda que não é diâmetro determina um setor menor e outro maior.

### Cortes paralelos no mesmo disco

Retome o disco de raio 10 e faça um segundo corte, agora a 8 unidades do centro. A perpendicular à corda corta-a ao meio. A metade mede $\sqrt{10^2-8^2}=\sqrt{36}=6$, de modo que o novo corte mede 12. Comparando com as 16 unidades do primeiro, vemos que afastar a lâmina do centro reduziu o comprimento cortado.

A conta explica o que ocorre com qualquer orientação da lâmina. Se a distância ao centro é $d$, o quadrado da metade da corda é $r^2-d^2$. Ao aumentar $d$ de 0 até $r$, subtraímos uma quantidade cada vez maior. As maiores cordas passam pelo centro. Duas cordas do mesmo círculo têm medidas iguais exatamente quando estão à mesma distância do centro.

### A borda de uma fatia

Uma fatia de pizza com um quarto da pizza inteira tem duas bordas retas, os raios, e uma borda curva, o arco. O corte reto que uniria as pontas da borda curva seria uma corda. Trocar o arco pela corda retiraria uma parte da fatia.

:::tente
Quanto mede uma corda que une os extremos de dois raios perpendiculares de comprimento 5?
:::resposta
Ela é a hipotenusa de um triângulo com catetos 5 e 5. Seu comprimento é $\sqrt{25+25}=5\sqrt2$. O arco correspondente a um quarto de volta é mais longo.
:::
