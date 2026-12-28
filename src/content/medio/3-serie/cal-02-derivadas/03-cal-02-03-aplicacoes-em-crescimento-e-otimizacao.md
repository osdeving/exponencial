---
id: cal-02-derivadas-cal-02-03
topicId: cal-02-derivadas
title: Aplicações em crescimento e otimização
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Verificar um máximo comparando todos os valores admissíveis.
status: ready
goals:
  - Verificar um máximo comparando todos os valores admissíveis
prerequisites:
tags:
  - cal-02-03
canonicalIds:
  - CAL.02.03
---
## Como escolher entre os candidatos a máximo e mínimo

Com 20 metros de cerca, um canteiro de 2 m por 8 m ocupa 16 m². Um de 4 m por 6 m ocupa 24 m². Parece vantajoso aproximar os comprimentos dos dois lados. Para justificar a melhor escolha precisamos levar em conta todas as medidas possíveis, inclusive as fracionárias.

Num máximo interior de uma função derivável, os incrementos na saída são não positivos para deslocamentos pequenos. Dividindo pelos deslocamentos à direita, os quocientes são não positivos. À esquerda são não negativos. O limite comum só pode ser zero. O argumento para mínimo inverte as desigualdades.

Uma derivada positiva em todo um intervalo implica crescimento ali pelo teorema do valor médio. Esse teorema, aqui enunciado, garante que, entre duas entradas de um intervalo fechado com função contínua e derivável no interior, alguma derivada interna coincide com a taxa média.

## Exemplo resolvido

Um retângulo de perímetro 20 tem lados $x$ e $10-x$, com $0<x<10$. A área é $10x-x^2$ e sua derivada é $10-2x$. O candidato é $x=5$. Para confirmar sem depender de outro teorema, reescreva $A=25-(x-5)^2$. O quadrado é não negativo e só zera em 5. A área máxima é 25.

A condição $f'(a)=0$ sozinha não garante extremo. Para $x^3$ na origem, o quociente $h^3/h=h^2$ tende a zero, mas a função assume sinais opostos de cada lado.

## Por que o valor extremo é atingido

No terreno limitado a $2\le x\le4$, a área máxima ocorre na borda direita. Se essa borda fosse excluída, poderíamos nos aproximar dos 24 m² sem alcançá-los. Até a função $f(x)=x$ em $(0,1)$ tem essa dificuldade. O número 1 é a menor cota superior das saídas, mas nenhuma entrada permitida o produz.

Para uma função real **contínua em um intervalo fechado e limitado** $[a,b]$, com $a\le b$, existem entradas que atingem o máximo e o mínimo. A demonstração usa duas vezes a divisão do intervalo ao meio. Se $a=b$, há uma única saída e o resultado é imediato.

### O que a completude garante

Escolha uma metade fechada de $[a,b]$, depois uma metade fechada da escolhida e prossiga. Denote por $[a_n,b_n]$ o intervalo após $n$ escolhas. Cada extremo direito limita por cima todos os extremos esquerdos, porque os intervalos estão encaixados. Pela completude dos reais, o conjunto dos extremos esquerdos tem supremo $c$. Para todo $n$,

$$
a_n\le c\le b_n,\qquad b_n-a_n=(b-a)/2^n.
$$

Como a largura pode ser tornada menor que qualquer distância positiva, nenhum outro ponto pertence a todos esses intervalos. Dada uma margem $\delta>0$ em torno de $c$, os intervalos de largura menor que $\delta$ ficam inteiros dentro dessa vizinhança.

### Primeiro, provar que há uma cota

Suponha que $f$ não tenha cota superior. Em pelo menos uma metade do intervalo também não há cota superior. Se ambas tivessem cotas, a maior delas serviria para o intervalo inteiro. Repita o argumento conservando sempre uma metade onde as saídas continuam ilimitadas por cima.

No ponto comum $c$, a continuidade permite exigir $|f(x)-f(c)|<1$ para todas as entradas suficientemente próximas. Um dos intervalos escolhidos cabe inteiro nessa vizinhança. Nele, $f(c)+1$ é uma cota superior, em contradição com a escolha. Assim, as saídas são limitadas por cima. Aplicando o argumento a $-f$, são limitadas por baixo também.

### Em seguida, alcançar a menor cota superior

Considere $M=\sup\{f(x):a\le x\le b\}$, que agora sabemos existir. Ao dividir o intervalo ao meio, ao menos uma metade tem o mesmo supremo $M$. Se os dois supremos fossem menores, o maior deles seria uma cota superior das saídas de todo o intervalo, estritamente menor que $M$. Repita escolhendo sempre uma metade com supremo $M$.

Se no novo ponto comum $c$ tivéssemos $f(c)<M$, tome $\varepsilon=(M-f(c))/2$. Perto de $c$, a continuidade daria $f(x)<f(c)+\varepsilon<M$. Um intervalo escolhido caberia nessa vizinhança e teria supremo no máximo $f(c)+\varepsilon$, o que é impossível. Portanto $f(c)=M$. O máximo de $-f$ fornece o mínimo de $f$.

:::tente
Em $[0,1]$, faça $f(x)=x$ para $x<1$ e $f(1)=0$. A função é limitada. Em qual passo da prova de existência do máximo o argumento quebra?
:::resposta
O supremo das saídas é 1. Ao conservar as metades com esse supremo, obtemos intervalos que terminam em 1 e têm esse ponto em comum. Mas $f(1)=0$ e não existe vizinhança relativa em que todas as saídas fiquem a menos de $1/2$ de zero. Falta continuidade no extremo. Ter cotas e ter domínio fechado e limitado, sem continuidade, não basta.
:::

## Por que o sinal da derivada decide o crescimento?

Sejam $u<v$ e $m=[f(v)-f(u)]/(v-u)$. Subtraia da função a reta secante, formando

$$
g(x)=f(x)-[f(u)+m(x-u)].
$$

Agora $g(u)=g(v)=0$. Se $g$ for constante, sua derivada é zero em todo o interior. Caso contrário, entre as pontas há um valor positivo ou negativo. Usamos aqui o teorema dos valores extremos, segundo o qual uma função contínua em um intervalo fechado e limitado atinge máximo e mínimo. Assim, ou o máximo positivo ou o mínimo negativo de $g$ ocorre no interior.

Em qualquer caso há um ponto interior $c$ com $g'(c)=0$. Logo $f'(c)=m$. Esse é o teorema do valor médio. Quando todas as derivadas internas são positivas, $m>0$ e $f(v)>f(u)$. Com derivadas negativas a desigualdade se inverte.

## Um limite imposto pelo terreno

Suponha agora que o primeiro lado do canteiro tenha de medir entre 2 e 4 m, inclusive. Em todo esse intervalo $10-2x$ é positivo. A área cresce até atingir 24 m² no extremo $x=4$, onde a derivada ainda vale 2.

Na procura de extremos absolutos em um intervalo fechado, examine também as extremidades e os pontos interiores em que a derivada não existe. Por exemplo, $|x-3|$ em $[2,4]$ tem mínimo zero no vértice $x=3$, embora as inclinações laterais sejam diferentes.

:::tente
Determine o máximo e o mínimo de $f(x)=x^2-4x+3$ em $[1,4]$.
:::resposta
O único zero da derivada $2x-4$ é 2. A função decresce até 2 e cresce depois. Nos candidatos obtemos $f(1)=0$, $f(2)=-1$ e $f(4)=3$. O mínimo é $-1$ e o máximo é 3, na extremidade direita.
:::
