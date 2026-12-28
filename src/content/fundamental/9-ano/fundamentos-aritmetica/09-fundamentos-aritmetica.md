---
id: fundamentos-aritmetica-09
topicId: fundamentos-aritmetica
title: Raízes, irracionais e completude
difficulty: Difícil
estimatedMinutes: 35
order: 9
summary: Uma medida que nenhuma fração alcança
status: ready
goals:
  - A insuficiência dos números racionais
  - Aproximações por falta e por excesso
  - O supremo e a raiz quadrada de 2
prerequisites:
  - fundamentos-aritmetica-08
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.11.01
  - NUM.11.07
  - NUM.11.08
  - NUM.11.09
---
## A insuficiência dos números racionais

Um editor de desenho armazena cada comprimento como uma fração de inteiros. Um quadrado com lado de $3/2$ unidade tem área de $9/4$ unidades quadradas. Para desenhar um quadrado de área 2, o editor precisa de um comprimento positivo $x$ que satisfaça $x^2=2$.

Tente escrever esse comprimento como $p/q$, com $p,q$ inteiros positivos sem divisor comum maior que 1. Se alguma fração servisse, sua forma reduzida também serviria. Multiplicando $p^2/q^2=2$ por $q^2$, obtemos

$$
p^2=2q^2.
$$

Pela divisão euclidiana por 2, um inteiro é da forma $2k$ ou $2k+1$, conforme o resto seja 0 ou 1. No primeiro caso diz-se *par* e no segundo, *ímpar*. O quadrado de um ímpar é ímpar, pois $(2k+1)^2=2(2k^2+2k)+1$. Como $p^2$ é par, $p$ precisa ser par. Substitua $p=2r$. De $4r^2=2q^2$ segue $q^2=2r^2$, portanto $q$ também é par. Isso contradiz a escolha de uma fração reduzida.

Acabamos de excluir todos os candidatos racionais de uma vez. Aumentar a capacidade dos inteiros no programa não resolve o problema da representação exata.

## Aproximações por falta e por excesso

O programa ainda pode fornecer limites seguros. Mantenha dois racionais positivos $u,v$ com $u^2<2<v^2$. Comece em 1 e 2 e teste o ponto médio $m=(u+v)/2$. Se $m^2<2$, troque $u$ por $m$. Se $m^2>2$, troque $v$ por $m$. A igualdade está excluída pela prova anterior.

Nas duas primeiras rodadas, $1{,}5^2=2{,}25$ reduz o limite superior e $1{,}25^2=1{,}5625$ eleva o inferior. Em cada rodada, um intervalo fica contido no anterior e a largura cai à metade. Após $k$ rodadas ela vale $1/2^k$.

Uma **cota superior** é um número maior ou igual a todos os valores de um conjunto. Considere os racionais positivos $r$ com $r^2<2$. Cada $v$ do procedimento é uma cota superior. De fato, se $r\ge v$, então $r^2\ge v^2>2$. Usamos que, entre positivos, aumentar um fator de cada vez aumenta o produto.

## O supremo e a raiz quadrada de 2

Seja $A$ o conjunto dos racionais positivos cujo quadrado é menor que 2. Na etapa $k$, escrevamos $u_k$ e $v_k$ para os limites inferior e superior obtidos. Temos $u_k\in A$, e $v_k$ é cota superior de $A$. Qualquer menor cota superior $s$, se existir, terá necessariamente de satisfazer $u_k\le s\le v_k$ para todo $k$.

Como $s^2$ e 2 pertencem ao intervalo de $u_k^2$ a $v_k^2$, a distância entre ambos não excede o comprimento desse intervalo. Assim,

$$
|s^2-2|\le v_k^2-u_k^2
=(v_k-u_k)(v_k+u_k)\le\frac4{2^k}.
$$

A última desigualdade usa $v_k-u_k=1/2^k$ e o fato de ambos os extremos serem no máximo 2. Uma largura de $1/2^k$, por si só, controla o erro na medida do lado. A fatoração acima é o passo que controla o erro na área.

### Por que a diferença só pode ser zero

Por indução, $2^k\ge k+1$ para todo natural $k$. No caso inicial vale a igualdade. Se $2^k\ge k+1$, então $2^{k+1}\ge2k+2\ge k+2$. Se $e=|s^2-2|$ fosse um racional positivo, poderíamos escolher um natural $k>4/e$. Com efeito, qualquer racional positivo escrito como $p/q$, com $p,q$ naturais positivos, é menor que $p+1$. Teríamos $4/2^k\le4/(k+1)<e$, contrariando a estimativa.

Portanto, se houvesse em $\mathbb Q$ uma menor cota superior para $A$, ela teria quadrado 2. A prova de irracionalidade exclui tal número. O conjunto $A$ tem cotas superiores racionais, mas nenhuma é a menor.

### O que a completude acrescenta

Os **reais** estendem os racionais preservando as regras de cálculo e de ordem. Admitimos aqui sua **completude**. Todo conjunto não vazio de reais com cota superior possui uma menor cota superior real, chamada **supremo**.

Dessa propriedade decorre que os naturais superam qualquer número real fixado. Se fossem limitados, teriam supremo real $L$. Como $L-1$ não seria cota superior, algum natural $n$ o superaria. Mas então $n+1>L$, em contradição com a escolha de $L$.

Visto como subconjunto dos reais, $A$ contém 1 e tem cota superior 2. Logo existe $s=\sup A$. A estimativa para $|s^2-2|$ continua válida e, pelo argumento anterior, podemos escolher $k>4/e$ mesmo que $e$ seja um real positivo qualquer. Concluímos que $s^2=2$. Como $s\ge1$ e o quadrado é estritamente crescente entre positivos, esse $s$ é a única solução positiva. Indicamo-lo por $\sqrt2$. Ele é o supremo de $A$, mas não pertence a $A$.

:::tente
Depois de sete divisões ao meio, que erro máximo se pode garantir para a aproximação de $\sqrt2$ pelo ponto médio do intervalo que restou? Esse ponto pode ser a própria raiz?
:::resposta
O intervalo tem largura $1/2^7=1/128$. Do ponto médio até qualquer uma das pontas a distância é $1/256$. Como a raiz fica estritamente entre as pontas, o erro é menor que $1/256$. O ponto médio é racional por ser a soma de dois racionais dividida por 2. A prova inicial exclui que ele seja a raiz.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. V, pp. 215–238.
