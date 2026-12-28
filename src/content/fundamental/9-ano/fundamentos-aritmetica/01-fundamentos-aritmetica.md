---
id: fundamentos-aritmetica-01
topicId: fundamentos-aritmetica
title: Naturais, sucessor e indução
difficulty: Médio
estimatedMinutes: 25
order: 1
summary: Os números naturais e a definição de adição
status: ready
goals:
  - Noções primitivas e axiomas de Peano
  - O princípio de indução
  - Definição da adição e lei do cancelamento
prerequisites:
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.01.01
  - NUM.02.01
  - SET.01.09
---
## Noções primitivas e axiomas de Peano

É comum dizer que o sucessor de um número natural $n$ é o número que se obtém somando 1 a $n$. Se, por outro lado, explicarmos a adição de uma unidade como a passagem de um número ao seu sucessor, teremos incorrido num círculo. Para saber o que é o sucessor, seria preciso conhecer a adição e, para conhecer a adição, saber o que é o sucessor.

Uma maneira de evitar essa dificuldade consiste em tomar como *noções primitivas* as de número natural, zero e sucessor. Isto significa que, neste estudo, não as definiremos em termos de outras noções aritméticas. Diremos, porém, a que condições devem satisfazer. As proposições admitidas como ponto de partida recebem o nome de **axiomas**.

Indicaremos por $\mathbb N$ o conjunto dos números naturais e por $S(n)$ o sucessor de $n$. Adotaremos a seguinte forma dos axiomas de Peano.

1. $0$ pertence a $\mathbb N$.
2. A cada natural $n$ corresponde um único sucessor $S(n)$, também natural.
3. Para todo natural $n$, tem-se $S(n)\ne0$.
4. Se $S(m)=S(n)$, então $m=n$.
5. Se um conjunto de naturais contém o zero e contém, juntamente com cada um de seus elementos, o sucessor desse elemento, então esse conjunto é $\mathbb N$.

Por convenção, indicamos os sucessores de $0,1,2,\ldots$ respectivamente por $1,2,3,\ldots$ Assim, $2=S(1)=S(S(0))$. Já podemos afirmar, por exemplo, que $2\ne1$. Com efeito, de $S(1)=S(0)$ seguiria, pelo quarto axioma, $1=0$, o que contraria o terceiro, pois $1=S(0)$.

O quarto axioma exprime a **injetividade** de $S$. A números naturais distintos correspondem sucessores distintos. O quinto axioma merece um exame à parte.

## O princípio de indução

Da verificação de certa propriedade para os naturais $0,1,2,\ldots,100$ nada se pode concluir, em geral, a respeito do natural 101. O quinto axioma fornece um processo de demonstração particularmente útil quando se quer estabelecer que uma propriedade vale para *todos* os naturais.

**Princípio de indução.** Seja $P(n)$ uma afirmação a respeito do natural $n$. Se $P(0)$ é verdadeira e se, para cada natural $n$, da veracidade de $P(n)$ decorre a de $P(S(n))$, então $P(n)$ é verdadeira para todo $n\in\mathbb N$.

*Demonstração.* Consideremos o conjunto $A$ dos naturais para os quais a afirmação é verdadeira. Da primeira hipótese resulta $0\in A$. Pela segunda, se $n\in A$, então $S(n)\in A$. Logo, pelo quinto axioma, $A=\mathbb N$.

Na segunda parte de uma demonstração por indução, admite-se $P(n)$ para deduzir $P(S(n))$. A essa suposição dá-se o nome de *hipótese de indução*. Convém observar que se admite a propriedade para o número $n$ em consideração, sem admiti-la de antemão para seu sucessor.

**Proposição 1.** Todo natural diferente de zero é sucessor de um único natural.

*Demonstração.* Seja $A$ o conjunto formado pelo zero e por todos os sucessores. Ora, $0\in A$ e, qualquer que seja $n\in A$, tem-se $S(n)\in A$, pela própria constituição de $A$. Portanto $A=\mathbb N$. Segue-se que, se $m\ne0$, existe um $n$ tal que $m=S(n)$. Se também $m=S(p)$, então $S(n)=S(p)$ e, pelo quarto axioma, $n=p$. A esse único número $n$ chamamos *antecessor* de $m$.

### Por que o primeiro caso também é necessário

Considere a afirmação “$n$ é sucessor de algum natural”. A passagem de $n$ a $S(n)$ funciona sem dificuldade, pois $S(n)$ é sucessor do próprio $n$. No entanto, a afirmação é falsa em zero, pelo terceiro axioma. O passo de indução sozinho não basta. Se a propriedade só se pretende válida a partir de 1, podemos aplicar a indução usual à afirmação sobre $S(n)$. A proposição 1 garante que assim se percorrem todos os naturais positivos.

## Definição da adição e lei do cancelamento

Somar 2 a 3 equivale a tomar o sucessor do sucessor de 3. De modo análogo, uma vez conhecida a soma de $a$ com $b$, a soma de $a$ com o sucessor de $b$ será o sucessor da soma já conhecida.

**Definição 1.** Para cada natural $a$, define-se a soma $a+b$, com $b$ natural, pelas duas condições

$$
a+0=a,\qquad a+S(b)=S(a+b).
$$

Trata-se de uma definição por **recursão**. Admitimos aqui o princípio de recursão nos naturais, segundo o qual um valor inicial e uma regra que, a cada valor, faz corresponder um único valor seguinte determinam uma única sequência. No caso presente, o valor inicial é $a$ e a regra consiste em tomar o sucessor.

Em particular, $a+1=a+S(0)=S(a+0)=S(a)$. A afirmação com que iniciamos o estudo dos naturais aparece agora como consequência da definição. Para a soma proposta acima, obtemos

$$
3+2=S(3+1)=S(S(3+0))=S(S(3))=5.
$$

**Proposição 2.** Se $u,v,k$ são naturais e $u+k=v+k$, então $u=v$.

*Demonstração.* Uma justificativa aparentemente mais breve consistiria em subtrair $k$ de ambos os membros. A subtração, porém, ainda não foi definida. Procedamos por indução sobre $k$.

Para $k=0$, a igualdade proposta reduz-se a $u=v$. Admitamos que de $u+k=v+k$ se possa concluir $u=v$ e suponhamos que $u+S(k)=v+S(k)$. Pela definição da soma,

$$
S(u+k)=S(v+k).
$$

O quarto axioma dá $u+k=v+k$. Por hipótese de indução, $u=v$, como queríamos demonstrar.

:::tente
Prove que nenhum natural coincide com o seu sucessor. Quais dos axiomas excluem essa possibilidade na base e no passo de indução?
:::resposta
O terceiro axioma dá $S(0)\ne0$. Suponha agora $S(n)\ne n$. Se $S(S(n))=S(n)$, a injetividade do sucessor, dada pelo quarto axioma, implicaria $S(n)=n$. Isso contradiz a hipótese. Assim $S(S(n))\ne S(n)$, e o quinto axioma estende a afirmação a todos os naturais.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Apêndice I, pp. 80–87.
