---
id: cal-04-outros-topicos-avancados-cal-04-03
topicId: cal-04-outros-topicos-avancados
title: Transformações matriciais
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Determinar a imagem de um vetor a partir das colunas de uma matriz.
status: ready
goals:
  - Determinar a imagem de um vetor a partir das colunas de uma matriz
prerequisites:
tags:
  - cal-04-03
  - ponte
canonicalIds:
  - CAL.04.03
---
## Uma transformação da malha quadriculada

Em uma tela quadriculada, mova o ponto $(1,0)$ para $(2,0)$ e o ponto $(0,1)$ para $(1,1)$. Queremos aplicar a mesma regra a cada passo horizontal e vertical, onde quer que comece o passo. Dois passos para a direita e um para cima passam a produzir um deslocamento de $2(2,0)+(1,1)=(5,1)$.

Se fixarmos a origem e permitirmos passos fracionários ou negativos, a mesma ideia dá um destino a cada ponto do plano. Guardamos os dois deslocamentos nas colunas de uma matriz,

$$
A=\begin{pmatrix}2&1\\0&1\end{pmatrix},
\qquad
A\begin{pmatrix}x\\y\end{pmatrix}
=\begin{pmatrix}2x+y\\y\end{pmatrix}.
$$

Uma matriz de duas linhas e duas colunas transforma $(x,y)$ na soma de $x$ vezes a primeira coluna e $y$ vezes a segunda. Isso decorre da multiplicação de cada linha pelo vetor coluna. Em particular, as imagens de $(1,0)$ e $(0,1)$ determinam a transformação inteira.

A regra preserva somas e multiplicações por escalares pela distributividade. Chama-se linear uma transformação com essas duas propriedades.

## Exemplo resolvido

Para $T(x,y)=(2x+y,y)$, as colunas são $(2,0)$ e $(1,1)$. Em $(3,-1)$, temos $3(2,0)-(1,1)=(5,-1)$. Para desfazer $(u,v)=T(x,y)$, recupere primeiro $y=v$, depois $x=(u-v)/2$.

A translação $(x,y)\mapsto(x+1,y)$ leva a origem a $(1,0)$. Nenhuma multiplicação por uma matriz de duas por duas pode fazer isso, pois a combinação com ambos os coeficientes nulos dá zero.

## Duas transformações em sequência

Seja $R(x,y)=(-y,x)$ a rotação de um quarto de volta no sentido anti-horário. O primeiro vetor da malha vai para $(0,1)$ e o segundo para $(-1,0)$. Esses são os vetores coluna da matriz de $R$.

Aplicando primeiro $T$ e depois $R$, chegamos a $R(2x+y,y)=(-y,2x+y)$. As colunas da composição são as imagens por $R$ das colunas de $A$. Por isso a matriz da última transformação aparece à esquerda no produto,

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}
\begin{pmatrix}2&1\\0&1\end{pmatrix}
=\begin{pmatrix}0&-1\\2&1\end{pmatrix}.
$$

Invertendo a ordem, $T(R(x,y))=T(-y,x)=(x-2y,x)$. O ponto $(1,0)$ vai para $(0,2)$ na primeira ordem e para $(1,1)$ na segunda.

## Quando se perde informação

Considere a projeção $P(x,y)=(x,0)$. Ela leva $(2,1)$ e $(2,9)$ ao mesmo ponto $(2,0)$. Nenhuma função aplicada a essa saída pode decidir qual das duas entradas recuperar. Na matriz, a segunda coluna é nula. Todo deslocamento vertical desaparece na multiplicação.

:::tente
Uma transformação linear leva $(1,0)$ a $(2,1)$ e $(0,1)$ a $(4,2)$. Ela admite inversa? Encontre duas entradas diferentes que justifiquem sua resposta.
:::resposta
O dobro do primeiro vetor deve ir ao dobro de sua imagem. Assim $(2,0)$ vai a $(4,2)$, o mesmo destino de $(0,1)$. Como a saída não determina a entrada, a transformação não admite inversa.
:::

## De três entradas a duas saídas

Um sistema tem três depósitos. O primeiro envia toda a produção para o galpão da esquerda, o terceiro para o da direita e o segundo envia uma unidade a cada galpão por pacote processado. Se os contadores de produção forem $x,y,z$, os totais recebidos serão

$$
T(x,y,z)=(x+y,y+z).
$$

Cada pacote do segundo depósito contribui para as duas coordenadas. A conta pode ser registrada pela matriz de duas linhas e três colunas

$$
A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}.
$$

Em $(2,3,4)$ obtemos $(5,7)$. O vetor $(3,2,5)$ produz os mesmos totais. A diferença $(1,-1,1)$ entre os dois planos não altera as saídas. Embora as quantidades físicas sejam não negativas, para estudar variações permitimos também entradas negativas e consideramos $T$ em todo $\mathbb R^3$.

### Por que as colunas determinam a regra

O conjunto $\mathbb R^n$ é formado pelas listas ordenadas de $n$ números reais. Somamos listas coordenada a coordenada e multiplicamos uma lista por um escalar multiplicando cada coordenada. Seja $e_j$ a lista com 1 na posição $j$ e zeros nas demais. Qualquer vetor se escreve de uma só maneira como

$$
x=x_1e_1+\cdots+x_ne_n.
$$

Uma transformação $T:\mathbb R^n\to\mathbb R^m$ é linear quando $T(u+v)=T(u)+T(v)$ e $T(cu)=cT(u)$ para todos os vetores e escalares. Aplicando essas regras à decomposição, obtemos $T(x)=\sum_j x_jT(e_j)$. Organize os vetores $T(e_j)$ em colunas. O resultado é uma matriz $A$ de $m$ linhas e $n$ colunas. Sua entrada $a_{ij}$ mede quanto uma unidade da entrada $j$ contribui para a saída $i$.

Reciprocamente, qualquer matriz desse tamanho define uma transformação linear. A coordenada $i$ da saída vale $\sum_{j=1}^n a_{ij}x_j$. Trocar $x_j$ por $u_j+v_j$ separa essa soma em duas pela distributividade. Trocar por $cu_j$ permite pôr $c$ em evidência. São exatamente as duas condições de linearidade.

:::tente
Uma transformação linear de $\mathbb R^2$ em $\mathbb R^3$ envia $(1,0)$ a $(1,2,0)$ e $(0,1)$ a $(-1,0,3)$. Escreva a matriz e calcule a saída de $(4,-2)$.
:::resposta
As duas colunas são as imagens indicadas. As três linhas da matriz são $(1,-1)$, $(2,0)$ e $(0,3)$. A regra é $(x,y)\mapsto(x-y,2x,3y)$. Em $(4,-2)$ dá $(6,8,-6)$, o mesmo que $4(1,2,0)-2(-1,0,3)$.
:::

## Núcleo, imagem e todas as soluções de um sistema

O **núcleo** de $T$ é o conjunto de vetores enviados ao vetor zero. A **imagem** é o conjunto dos vetores que aparecem como saída. Ambos contêm zero e são fechados para somas e multiplicações por escalares. Por exemplo, se $T(u)=T(v)=0$, então $T(cu+dv)=c\,0+d\,0=0$. Analogamente, a combinação de duas saídas $cT(u)+dT(v)$ é a saída de $cu+dv$. Conjuntos de vetores com essas propriedades são chamados **subespaços**.

No sistema dos galpões, resolver $x+y=0$ e $y+z=0$ dá $x=z=-y$. Assim, o núcleo consiste nos múltiplos de $(1,-1,1)$. Já qualquer par $(p,q)$ tem pelo menos uma origem, por exemplo $(p,0,q)$. A imagem é todo o plano $\mathbb R^2$. Dizemos que a transformação é sobrejetora.

Se $Ax_0=b$, então

$$
Ax=b\ \Longleftrightarrow\ A(x-x_0)=0.
$$

Subtrair duas soluções produz um vetor do núcleo. Somar a $x_0$ qualquer vetor do núcleo produz outra solução. Logo todas as entradas dos galpões que fornecem $(5,7)$ são $(5,0,7)+t(1,-1,1)$. Para as quantidades físicas, impomos $5+t\ge0$, $-t\ge0$ e $7+t\ge0$, ou seja, $-5\le t\le0$. Para pacotes inteiros, restam seis escolhas.

Uma transformação é injetora quando entradas diferentes nunca dão a mesma saída. A equivalência anterior mostra que isso ocorre exatamente quando o núcleo contém apenas zero. A imagem, por sua vez, reúne todas as combinações lineares das colunas. Decidir se $Ax=b$ tem solução é decidir se $b$ pode ser formado com essas colunas.

:::tente
Para $S(x,y)=(x+y,2x+2y)$, caracterize o núcleo e a imagem. Resolva $S(x,y)=(3,6)$ e $S(x,y)=(3,7)$.
:::resposta
O núcleo é dado por $y=-x$, ou seja, pelos múltiplos de $(1,-1)$. A saída tem a forma $(t,2t)$ e todo par assim aparece tomando $(x,y)=(t,0)$. Para $(3,6)$ as soluções são $(3,0)+s(1,-1)$. A saída $(3,7)$ não pertence à reta da imagem, logo não tem origem.
:::

## Contar as dimensões que chegam à saída

Uma lista de vetores **gera** um espaço se todo vetor dele for combinação linear da lista. A lista é **linearmente independente** se a única combinação que dá zero tiver todos os coeficientes nulos. Uma lista que gera o espaço e é independente é uma **base**. A independência garante a unicidade dos coeficientes, pois subtrair duas representações do mesmo vetor daria uma combinação nula.

Para ver por que uma base tem tamanho bem determinado, comece com $m$ geradores e uma lista independente de $r$ vetores. O primeiro vetor independente é combinação dos geradores com pelo menos um coeficiente não nulo. Resolva essa igualdade para o gerador correspondente e troque-o pelo novo vetor. A lista de $m$ ainda gera o espaço. Ao inserir o próximo vetor independente, pelo menos um dos geradores antigos precisa entrar com coeficiente não nulo, pois os vetores independentes já inseridos não bastam para gerá-lo. Cada troca consome um gerador antigo. Assim $r\le m$. Aplicado a duas bases nos dois sentidos, o argumento mostra que têm o mesmo número de vetores, a **dimensão**.

Em $\mathbb R^n$, as $n$ listas $e_j$ formam uma base. Em qualquer subespaço, comece com a lista vazia e acrescente vetores que não sejam combinações dos anteriores, até que não restem outros. Cada inclusão mantém a independência, pois uma dependência nova permitiria isolar o último vetor. O procedimento termina após no máximo $n$ inclusões pelo argumento das trocas. A base do subespaço zero é vazia.

### Teorema do núcleo e da imagem

Tome uma base $u_1,\ldots,u_k$ do núcleo de $T:\mathbb R^n\to\mathbb R^m$. Acrescente vetores $v_1,\ldots,v_{n-k}$ até formar uma base do domínio. Ao aplicar $T$ à decomposição de qualquer entrada, as parcelas em $u_i$ somem. Portanto $T(v_1),\ldots,T(v_{n-k})$ geram a imagem.

Se uma combinação dessas imagens fosse zero, a mesma combinação dos $v_j$ pertenceria ao núcleo e poderia ser escrita usando os $u_i$. Subtraindo as duas escritas, teríamos uma combinação nula da base inteira. Todos os coeficientes precisam ser zero. Assim as imagens também são independentes e formam uma base da imagem. Concluímos que

$$
\dim(\ker T)+\dim(\operatorname{Im}T)=n.
$$

A dimensão da imagem chama-se **posto**. Nos galpões, uma direção desaparece e duas chegam à saída. Para $n>m$, a imagem tem dimensão no máximo $m$ e alguma direção necessariamente desaparece. Para $n<m$, é impossível alcançar todas as saídas. Em uma matriz quadrada, núcleo trivial, posto máximo e existência de uma transformação inversa são condições equivalentes. Se cada saída tem uma única origem, a inversa é linear porque a origem de $cu+dv$ é a combinação das origens de $u$ e $v$ com os mesmos coeficientes.

:::tente
Uma matriz de três linhas e cinco colunas tem imagem de dimensão 2. Quantas direções independentes há no núcleo? Para uma saída escolhida arbitrariamente há sempre uma entrada?
:::resposta
O domínio é $\mathbb R^5$. Pelo teorema, o núcleo tem dimensão $5-2=3$. A imagem é um plano passando pela origem dentro de $\mathbb R^3$. Saídas fora dele não têm entrada. Para cada saída do plano, somar qualquer elemento do núcleo a uma solução fornece todas as demais.
:::

## Composição e escolha das coordenadas

Se $A$ recebe $n$ coordenadas e devolve $m$, a próxima matriz $B$ precisa ter $m$ colunas. Se ela devolve $p$ coordenadas, o produto $BA$ terá $p$ linhas e $n$ colunas. A coluna $j$ do produto é $B(Ae_j)$. Sua entrada $i$ resulta da soma $\sum_{k=1}^m b_{ik}a_{kj}$. É a origem da regra de linha por coluna. Nos galpões, somar as duas saídas com a matriz de uma linha $(1,1)$ produz $(1,2,1)$. Um pacote do segundo depósito conta duas unidades no total.

Também podemos descrever a mesma transformação em outra base. Tome a troca de coordenadas $S(x,y)=(y,x)$. Nos vetores $u=(1,1)$ e $v=(1,-1)$, temos $S(u)=u$ e $S(v)=-v$. Qualquer ponto é $\alpha u+\beta v$, com $\alpha=(x+y)/2$ e $\beta=(x-y)/2$. Nessas coordenadas basta trocar o sinal de $\beta$.

Se $P$ tem as colunas da nova base escritas na base antiga, $P$ converte coordenadas novas em antigas. Para uma transformação de matriz quadrada $A$ na base antiga, a matriz na nova base é $P^{-1}AP$. Da direita para a esquerda, convertemos a entrada, aplicamos a transformação e voltamos à nova base. No exemplo, a matriz de troca se torna diagonal, com entradas 1 e $-1$.

:::tente
Represente $(5,1)$ na base $u,v$, aplique a matriz diagonal do exemplo e volte às coordenadas usuais. Que ponto aparece?
:::resposta
As coordenadas novas são $((5+1)/2,(5-1)/2)=(3,2)$. A matriz diagonal dá $(3,-2)$. Voltando, $3(1,1)-2(1,-1)=(1,5)$. O resultado coincide com a troca direta das coordenadas.
:::
