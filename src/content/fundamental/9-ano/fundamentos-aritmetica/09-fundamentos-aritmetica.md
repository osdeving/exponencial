---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 420e36d07b31c82ca49a2d7a9a5dfe08608a8c8720b57d80d29fa68491b4e63b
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

Entre os racionais, ter cotas superiores não garante ter uma *menor* cota superior. Nosso conjunto ilustra isso. Uma cota racional $c$ seria positiva. Se $c^2<2$, ela seria o máximo que acabamos de excluir. Se $c^2=2$, contrariaria a primeira prova. Se $c^2>2$ e $c$ fosse a menor cota, teríamos $u\le c\le v$, pois cada $v$ é uma cota. Então $0<c^2-2<4/2^k$ em todas as rodadas, outra impossibilidade.

Os **reais** estendem os racionais preservando as regras de cálculo e de ordem. Admitimos aqui sua **completude**. Todo conjunto não vazio de reais com cota superior possui uma menor cota superior real, chamada **supremo**. O supremo pode ficar fora do conjunto. Também usamos a propriedade de que os naturais superam qualquer número real fixado. Ela decorre da completude. Se os naturais tivessem supremo $s$, algum natural superaria $s-1$, pois $s-1$ não é cota. Seu sucessor superaria $s$.

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. V, pp. 215–238.

[Abrir o caderno de investigação da aula 09](https://osdeving.github.io/matematica-zero/#caderno/9)
