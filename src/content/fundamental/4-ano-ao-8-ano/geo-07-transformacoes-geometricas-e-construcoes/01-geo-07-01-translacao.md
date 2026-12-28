---
id: geo-07-transformacoes-geometricas-e-construcoes-geo-07-01
topicId: geo-07-transformacoes-geometricas-e-construcoes
title: Translação
difficulty: Médio
estimatedMinutes: 18
order: 1
summary: Obter um deslocamento a partir de dois pontos correspondentes e desfazê-lo.
status: ready
goals:
  - Obter um deslocamento a partir de dois pontos correspondentes e desfazê-lo
prerequisites:
tags:
  - geo-07-01
canonicalIds:
  - GEO.07.01
---
## Translação

Desenhe uma letra F na malha. Desloque cada vértice três casas para a direita e duas para baixo. Tanto a ponta superior como o pé da letra obedecem à mesma ordem. Esse movimento é uma **translação**.

Em coordenadas, somamos um par fixo $(a,b)$ a cada ponto. Uma diferença horizontal passa de $x_2-x_1$ a $(x_2+a)-(x_1+a)$, que dá o mesmo valor. O mesmo ocorre na vertical. Os segmentos conservam comprimento e direção.

### A cópia de um triângulo

Se $A=(2,1)$ foi parar em $A'=(5,-1)$, o deslocamento foi $(5-2,-1-1)=(3,-2)$. Assim $B=(-1,4)$ vai a $(2,2)$. Para recuperar a figura, some $(-3,2)$ a cada ponto da cópia.

Comparar apenas o tamanho engana. Uma rotação também conserva comprimentos. Na translação, todos os pontos têm o mesmo deslocamento.

### Como reconhecer o movimento sem ver o desenho

Marque $C=(1,5)$ para completar o triângulo do exemplo. Some 3 à primeira coordenada e subtraia 2 da segunda. O terceiro vértice da cópia deve ser $C'=(4,3)$. Se alguém o tivesse colocado em $(4,4)$, o erro ficaria visível na diferença vertical. O ponto teria descido uma casa enquanto os demais desceram duas.

É instrutivo refazer a conta por outro caminho. De $A$ até $C$, andamos uma casa à esquerda e quatro para cima. Partindo agora de $A'=(5,-1)$, esses mesmos passos conduzem a $(4,3)$. Tanto faz deslocar primeiro o desenho inteiro e depois percorrer o lado como percorrer primeiro o lado e deslocar o ponto de chegada.

### Dois deslocamentos sucessivos

Depois de aplicar $(3,-2)$, desloque a figura segundo $(-5,4)$. Uma abscissa $x$ passa a $x+3$ e depois a $x+3-5=x-2$. A ordenada $y$ passa a $y-2+4=y+2$. O movimento único equivalente é, portanto, $(-2,2)$.

A soma permite ainda responder quando uma translação deixa algum ponto parado. Teríamos de ter $x+a=x$ e $y+b=y$. Subtraindo $x$ e $y$, obtemos $a=b=0$. Se um ponto fica parado, todos ficam.

### Uma faixa sem sobreposições

Ladrilhos retangulares de lados 3 e 2 podem cobrir a parede repetindo dois movimentos. Desloque o primeiro ladrilho por múltiplos de $(3,0)$ para formar uma fileira. Depois desloque a fileira toda por múltiplos de $(0,2)$. As bordas vizinhas coincidem exatamente. Não ficam vazios nem há sobreposição dos interiores.

Um ladrilho com um desenho assimétrico permite identificar os movimentos. Se todos os desenhos apontam para a direita, bastam as translações descritas. Se o desenho aponta alternadamente para a direita e para a esquerda, precisamos intercalar outro movimento. Uma reflexão sobre a borda vertical comum produz duas cópias espelhadas. O par pode, então, ser repetido por uma translação de seis unidades.

:::tente
Um desenho passou por duas translações. A primeira foi $(3,-2)$. Depois das duas, $A=(2,1)$ chegou a $(1,5)$. Qual foi a segunda?
:::resposta
Após a primeira, $A$ passou por $(5,-1)$. Para chegar a $(1,5)$, falta o deslocamento $(1-5,5-(-1))=(-4,6)$.
:::
