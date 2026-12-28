---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-07
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Teorema de Bolzano
difficulty: Médio
estimatedMinutes: 12
order: 7
summary: O que a troca de sinal garante sobre as raízes de uma função contínua.
status: ready
goals:
  - Usar continuidade e sinais opostos para localizar uma raiz
  - Estreitar um intervalo sem supor unicidade
prerequisites:
tags:
  - alg-08-07
canonicalIds:
  - ALG.08.07
---
Se uma função real $f$ é contínua no intervalo fechado $[a,b]$ e $f(a)f(b)<0$, existe pelo menos um $c$ entre $a$ e $b$ com $f(c)=0$. É o teorema de Bolzano. Todo polinômio é contínuo, pois se obtém de constantes e da função identidade por somas e produtos.

Uma justificativa usa a completude dos reais, segundo a qual intervalos fechados encaixados de comprimentos tendendo a zero têm um ponto comum. Divida o intervalo ao meio. Se o ponto médio não for raiz, conserve a metade cujas pontas têm sinais opostos. Repita. No ponto comum $c$, um valor estritamente positivo ou negativo manteria esse sinal numa vizinhança por continuidade. Isso é impossível, pois os extremos de sinais opostos se aproximam de $c$.

## Como cercar uma raiz

Para $f(x)=x^3-x-1$, temos $f(1)=-1$ e $f(2)=5$. O meio é $1{,}5$ e $f(1{,}5)=0{,}875$. Conservamos $[1,1{,}5]$. Como $f(1{,}25)=-0{,}296875$, a raiz procurada está entre $1{,}25$ e $1{,}5$.

A continuidade importa. A função $1/x$ tem sinais contrários em $-1$ e $1$, mas nem está definida em zero e não tem raiz. Tampouco a mudança de sinal garante unicidade.

## Existência, unicidade e precisão

No exemplo, podemos ainda provar que há uma única raiz entre $1$ e $2$. Para $1\le u<v\le2$, use a diferença de cubos.

$$
f(v)-f(u)=(v-u)(v^2+vu+u^2-1).
$$

O primeiro fator é positivo. No segundo, cada uma das três parcelas positivas vale pelo menos $1$. Logo a função é estritamente crescente nesse intervalo. Depois de passar por zero, já não pode voltar a ele.

O procedimento de dividir ao meio, conhecido como **bisseção**, permite controlar o erro. Partimos de um intervalo de comprimento $1$. Depois de dez divisões, se ainda não encontramos a raiz exata, o intervalo conservado mede $1/1024$. Seu ponto médio dista da raiz no máximo $1/2048$, pois a maior distância possível até um ponto do intervalo é metade do comprimento.

Se os sinais nos extremos coincidirem, o teste nada decide. Em $[-2,2]$ as funções $x^2+1$, $x^2$ e $x^2-1$ são positivas nos dois extremos e têm respectivamente zero, uma e duas raízes distintas no interior.

:::tente
O polinômio $p(x)=x(x-1)(x+1)$ muda de sinal entre $-2$ e $2$. Quantas raízes tem nesse intervalo?
:::resposta
São três, $-1$, $0$ e $1$, pela fatoração. Como $p(-2)=-6$ e $p(2)=6$, o teorema assegurava pelo menos uma. A contagem exigiu informação adicional.
:::

## O princípio que garante a existência do ponto

Nas divisões sucessivas do intervalo $[1,2]$, como sabemos que as metades escolhidas não vão acabar deixando de fora **todos** os números? A pergunta muda se trocarmos o conjunto em que trabalhamos. Com $f(x)=x^2-2$, todas as extremidades produzidas pela bisseção são racionais. A raiz procurada é irracional. Dentro dos racionais, poderíamos fazer as contas indefinidamente sem que existisse uma raiz nesse conjunto.

Aqui entra uma propriedade que faz parte da caracterização dos números reais. Um conjunto não vazio de reais que tem alguma cota superior tem uma menor cota superior, chamada **supremo**. Uma cota superior é um número maior ou igual a todos os elementos do conjunto. Para os números de $[0,1)$, tanto $1$ como $2$ servem de cota. Um número $u$ com $0\le u<1$ não serve, pois $(u+1)/2$ ainda está no conjunto e é maior do que $u$. Portanto o supremo é $1$, embora não pertença ao conjunto.

É possível ver de onde vem essa propriedade usando a representação dos reais por escritas decimais infinitas. Dado um conjunto não vazio limitado superiormente, tome o menor inteiro $M$ que seja cota superior. Ele existe porque qualquer elemento do conjunto limita por baixo os inteiros candidatos. Há então elementos maiores que $M-1$ e nenhum maior que $M$.

Divida $[M-1,M]$ em dez partes iguais. Da esquerda para a direita, escolha o primeiro extremo direito que seja cota superior. Seu vizinho à esquerda não é cota superior. Repita a divisão por dez no trecho que sobrou. Os extremos esquerdos determinam, casa a casa, uma expansão decimal a partir de $M-1$. Se todas as novas casas forem noves, ela representa o extremo direito correspondente.

O real $s$ assim determinado fica entre as duas extremidades a cada passo, cuja distância após $n$ passos é $10^{-n}$. Se algum elemento fosse maior que $s$, bastaria tomar uma distância menor que essa diferença. O extremo direito já seria menor que tal elemento, contrariando a escolha. Se $u<s$, pelo mesmo raciocínio chegaria uma etapa em que o extremo esquerdo seria maior que $u$. Como nem esse extremo é cota superior, $u$ tampouco é. Logo $s$ é a menor cota superior.

Esse argumento por casas decimais parte do fato de que uma expansão decimal infinita determina um real. Se você quiser demonstrar também esse ponto de partida, [Raízes, irracionais e completude](?leitura=fundamentos-aritmetica-09) constrói os reais por sequências de Cauchy e demonstra a propriedade do supremo. Uma sequência de Cauchy é aquela cujos termos ficam, de certa posição em diante, tão próximos uns dos outros quanto desejarmos. Os truncamentos de uma mesma expansão decimal satisfazem essa condição, pois dois deles que conservam as primeiras $n$ casas diferem em no máximo $10^{-n}$.

:::tente
O conjunto dos reais $x$ que satisfazem $0\le x<4$ tem uma maior cota superior? Tem supremo? Tem máximo?
:::resposta
Não há maior cota superior, pois toda cota pode ser aumentada. O supremo é $4$. Um valor $u$ entre zero e quatro, com $u<4$, é superado por $(u+4)/2$ dentro do conjunto. Um valor negativo é superado por zero. Como quatro não pertence ao conjunto, não há máximo.
:::

## Por que as metades encaixadas têm um ponto comum

Escreva $[a_n,b_n]$ para os intervalos que permaneceram. Os extremos esquerdos nunca diminuem e os direitos nunca aumentam. Todo $b_n$ limita por cima **todos** os extremos esquerdos. Os anteriores são menores ou iguais a $a_n$, e os seguintes continuam dentro do intervalo atual.

Tome $c$ como o supremo dos extremos esquerdos. Como cada $a_n$ está no conjunto e cada $b_n$ é uma cota superior, temos $a_n\le c\le b_n$ para todo $n$. Portanto $c$ pertence a todos os intervalos. Se houvesse dois pontos comuns diferentes, sua distância positiva seria no máximo $(b_0-a_0)/2^n$ para todo $n$, impossível, pois $2^n\ge n+1$ cresce sem limite.

Para concluir a prova de Bolzano, suponha $f(c)>0$. Continuidade em $c$ significa que podemos obrigar $f(x)$ a ficar a menos de $f(c)/2$ de $f(c)$ quando $x$ está suficientemente próximo de $c$. Nessa vizinhança as duas extremidades de um intervalo pequeno teriam imagens positivas. Isso contradiz a escolha de extremos com sinais opostos. Se $f(c)<0$, aplique o argumento a $-f$. Resta $f(c)=0$.

:::tente
Depois de quantas divisões ao meio de $[1,2]$ o ponto médio do intervalo restante garante erro menor que $0{,}001$? Suponha que a raiz ainda não tenha sido encontrada.
:::resposta
Após $n$ divisões o limite de erro é $1/2^{n+1}$. Queremos $2^{n+1}>1000$. Como $2^9=512$ e $2^{10}=1024$, nove divisões bastam. Oito ainda não dão essa garantia.
:::
