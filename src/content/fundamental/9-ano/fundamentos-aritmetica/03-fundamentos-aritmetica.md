---
id: fundamentos-aritmetica-03
topicId: fundamentos-aritmetica
title: Inteiros como pares de naturais
difficulty: Difícil
estimatedMinutes: 35
order: 3
summary: Construção do conjunto dos números inteiros
status: ready
goals:
  - Diferenças de naturais e classes de equivalência
  - Adição, subtração e ordem em ℤ
  - Multiplicação de inteiros e regra dos sinais
prerequisites:
  - fundamentos-aritmetica-02
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.04.02
  - NUM.04.04
  - NUM.04.05
  - SET.03.01
---
## Diferenças de naturais e classes de equivalência

Se quisermos subtrair 5 de 8, procuraremos o natural $x$ tal que $5+x=8$. A solução é $x=3$. Já a subtração de 8 de 5 nos levaria à igualdade $8+x=5$, impossível em $\mathbb N$, pois exigiria $8\le5$.

Interessa-nos ampliar o conjunto dos naturais de modo que a subtração seja sempre possível. Para isso, consideremos inicialmente duas diferenças que têm sentido em $\mathbb N$, por exemplo, $8-5$ e $12-9$. Ambas valem 3. Notemos que $8+9=12+5$, igualdade em que só figuram adições.

A observação é geral. Se $a=b+t$ e $c=d+u$, então $a+d=(b+d)+t$ e $c+b=(b+d)+u$. Pela lei do cancelamento, $a+d=c+b$ se, e somente se, $t=u$. Ora, a comparação das somas pode ser feita mesmo quando $a<b$ ou $c<d$. Esse fato sugere a construção que segue.

**Definição 1.** Diremos que dois pares ordenados de naturais $(a,b)$ e $(c,d)$ são *equivalentes* quando $a+d=c+b$. Em símbolos,

$$
(a,b)\sim(c,d)\quad\Longleftrightarrow\quad a+d=c+b.
$$

Assim, $(2,5)\sim(6,9)$, pois $2+9=6+5$. Num programa de controle de estoque, esses pares poderiam indicar, respectivamente, entradas e saídas de mercadoria. Quatro entradas e quatro saídas a mais em nada alteram o saldo.

Essa relação é *reflexiva*, pois $a+b=a+b$, e *simétrica*, pois de $a+d=c+b$ resulta $c+b=a+d$. É ainda *transitiva*. Com efeito, suponhamos que $(a,b)\sim(c,d)$ e $(c,d)\sim(e,f)$. Somando membro a membro $a+d=c+b$ e $c+f=e+d$, obtemos, após reagrupamento,

$$
(a+f)+(c+d)=(e+b)+(c+d).
$$

Logo $a+f=e+b$, isto é, $(a,b)\sim(e,f)$.

Às relações que gozam dessas três propriedades dá-se o nome de **relações de equivalência**. A *classe de equivalência* de $(a,b)$, que indicaremos por $[a,b]$, é o conjunto de todos os pares equivalentes a $(a,b)$. Dois pares equivalentes determinam a mesma classe pela simetria e pela transitividade. Reciprocamente, se as classes coincidem, cada par pertence à classe do outro, pois pertence à sua própria classe.

**Definição 2.** Cada uma dessas classes é um *número inteiro*. O conjunto de todas elas será indicado por $\mathbb Z$. Ao natural $n$ associamos o inteiro $[n,0]$. Naturais distintos dão origem a inteiros distintos, pois $[n,0]=[m,0]$ equivale a $n=m$.

### O representante com uma coordenada nula

No par $(2,5)$ podemos retirar duas unidades de cada coordenada, pois $2+3=0+5$. Resta $(0,3)$. A redução do par $(6,9)$ leva ao mesmo resultado.

Em geral, a comparação dos naturais $a,b$ dá duas possibilidades. Se $a=b+t$, então $[a,b]=[t,0]$. Se $b=a+t$, então $[a,b]=[0,t]$. Em ambos os casos, a igualdade das classes se verifica somando em cruz. Chamaremos o par com uma coordenada nula de **par reduzido**.

Dois pares reduzidos da forma $(t,0)$ e $(u,0)$ só são equivalentes se $t=u$. O mesmo vale para $(0,t)$ e $(0,u)$. Entre as duas formas, $[t,0]=[0,u]$ exige $t+u=0$, donde $t=u=0$. Cada classe tem, pois, um único par reduzido. As igualdades $a=b+t$ e $b=a+t$ mostram ainda como obter o par original, somando o mesmo natural às duas coordenadas do reduzido.

## Adição, subtração e ordem em ℤ

Suponhamos que, além das duas entradas e cinco saídas consideradas anteriormente, tenham ocorrido quatro entradas e uma saída. Reunindo os registros, obtemos seis entradas e seis saídas. O saldo é nulo. De maneira geral, poremos

$$
[a,b]+[c,d]=[a+c,b+d].
$$

Surge uma questão que não se apresentava na adição de naturais. Cada parcela admite uma infinidade de representações. É preciso provar que a soma independe da representação escolhida para as parcelas.

Se $[a,b]=[u,v]$, temos $a+v=u+b$. Adicionando $c+d$ a ambos os membros e reagrupando, vem

$$
(a+c)+(v+d)=(u+c)+(b+d).
$$

Logo $[a+c,b+d]=[u+c,v+d]$. A troca de representante da segunda parcela se justifica do mesmo modo. Dizemos, por isso, que a adição está *bem definida*.

A associatividade e a comutatividade decorrem das propriedades correspondentes da soma das coordenadas. Como $[a,0]+[c,0]=[a+c,0]$, a adição entre naturais fica preservada. Passaremos a escrever simplesmente $n$ em lugar de $[n,0]$. Em particular, $0=[0,0]$ é o elemento neutro da adição.

**Proposição 1.** A cada inteiro $x$ corresponde um único inteiro $y$ tal que $x+y=0$.

*Demonstração.* Sendo $x=[a,b]$, basta tomar $y=[b,a]$, pois $[a+b,b+a]=[0,0]$. Se também $x+z=0$, então

$$
y=y+0=y+(x+z)=(y+x)+z=0+z=z.
$$

O inteiro $y$ chama-se **oposto** de $x$ e indica-se por $-x$. Como $x$ é, por sua vez, o oposto de $y$, segue-se que $-(-x)=x$.

Definimos $u-v=u+(-v)$. De fato, $(u+(-v))+v=u$. Se $z+v=u$, somando $-v$ a ambos os membros obtemos $z=u+(-v)$. A subtração resolve, portanto, o problema proposto no início. Temos $5-8=[5,8]=[0,3]=-3$ e, em geral, $a-b=[a,b]$ para $a,b$ naturais.

Dados dois inteiros $x,y$, escrevemos $x\le y$ se $y=x+t$ para algum natural $t$, e $x<y$ se, além disso, $t\ne0$. A comparação é sempre possível. Com efeito, reduzindo o par que representa $y-x$, obtemos $[t,0]$ ou $[0,t]$. No primeiro caso, $y=x+t$. No segundo, $x=y+t$.

Dois inteiros opostos $[t,0]$ e $[0,t]$ têm o mesmo *valor absoluto*, a saber, o natural $t$. Indicamos o valor absoluto de $x$ por $|x|$. Essa definição é legítima pela unicidade do par reduzido.

A reflexividade corresponde a tomar $t=0$. A transitividade resulta de $y=x+t$ e $z=y+u$ implicarem $z=x+(t+u)$. Para a antissimetria, se $y=x+t$ e $x=y+u$, segue $x=x+(t+u)$. Somando $-x$, obtemos $t+u=0$, donde $t=u=0$ e $x=y$.

## Multiplicação de inteiros e regra dos sinais

Procuremos definir o produto de inteiros de modo que ele coincida com o produto já conhecido quando os fatores forem naturais e que se conservem as duas leis distributivas. Veremos que essas exigências determinam a regra dos sinais.

Com efeito, a distributividade exige que $x\cdot0=x(0+0)=x\cdot0+x\cdot0$. Somando o oposto de $x\cdot0$ aos dois membros, obtemos $x\cdot0=0$. Analogamente, $0\cdot x=0$. Ora,

$$
xy+x(-y)=x(y+(-y))=0.
$$

Pela unicidade do oposto, $x(-y)=-(xy)$. A outra distributiva dá $(-x)y=-(xy)$. Aplicando sucessivamente as duas igualdades, resulta

$$
(-x)(-y)=-((-x)y)=-(-(xy))=xy.
$$

Até aqui estabelecemos condições necessárias. Resta saber se é possível satisfazê-las. Como $[a,b]=a-b$ e $[c,d]=c-d$, a distributividade e as regras que acabamos de deduzir exigem que o produto seja $(ac+bd)-(ad+bc)$. Somos, pois, levados à seguinte definição.

**Definição 3.** O produto de dois inteiros $[a,b]$ e $[c,d]$ é o inteiro

$$
[a,b][c,d]=[ac+bd,ad+bc].
$$

Por exemplo, $[0,3][0,2]=[6,0]$. Verifiquemos que o produto está bem definido. Todo representante de uma classe se obtém de seu par reduzido adicionando um mesmo natural às duas coordenadas. Ora, substituindo $(a,b)$ por $(a+t,b+t)$, as duas coordenadas do produto aumentam da mesma quantidade $tc+td$. A classe do resultado permanece, portanto, a mesma. Como a fórmula é simétrica em relação aos fatores, fica igualmente justificada a troca do segundo representante, bem como a comutatividade.

Temos $[a,0][c,0]=[ac,0]$ e $[1,0][a,b]=[a,b]$. Para verificar a distributividade, calculemos as coordenadas de $[a,b]([c,d]+[e,f])$. São elas

$$
\begin{aligned}
a(c+e)+b(d+f)&=(ac+bd)+(ae+bf),\\
a(d+f)+b(c+e)&=(ad+bc)+(af+be).
\end{aligned}
$$

São precisamente as coordenadas da soma dos dois produtos. A comutatividade dá a outra distributiva.

Para a associatividade, escreva cada fator não nulo como um natural positivo ou como seu oposto. Em qualquer dos agrupamentos de três fatores, os valores absolutos se multiplicam e o resultado é negativo se há um ou três fatores negativos, pelas regras de sinais. A associatividade nos naturais garante a igualdade dos valores absolutos. Se um fator for zero, ambos os produtos serão nulos.

**Proposição 2.** Se $x<y$, então $kx<ky$ para $k>0$ e $kx>ky$ para $k<0$.

*Demonstração.* Escrevamos $y=x+t$, com $t$ natural positivo. Se $k>0$, também $kt>0$, pois, sendo $t=S(u)$, temos $kt=ku+k$. Logo $ky=kx+kt>kx$. Se $k<0$, o inteiro $-k$ é positivo e $kx=ky+(-k)t>ky$.

**Corolário.** Se $kx=ky$ e $k\ne0$, então $x=y$. Com efeito, se um dos inteiros fosse menor que o outro, a proposição anterior daria produtos estritamente diferentes, qualquer que fosse o sinal de $k$. Em particular, de $kx=0=k\cdot0$ com $k\ne0$ segue $x=0$. Assim, o produto de dois inteiros não nulos também é não nulo.

:::tente
Calcule $[2,5][4,1]$ usando diretamente os pares. Depois substitua ambos pelos pares reduzidos e mostre por que os resultados representam o mesmo inteiro.
:::resposta
O primeiro cálculo dá $[2\cdot4+5\cdot1,2\cdot1+5\cdot4]=[13,22]$. Reduzindo antes, temos $[0,3][3,0]=[0,9]$. Os resultados coincidem porque $13+9=0+22$. O produto representa $-9$, como se esperava de $(-3)\cdot3$.
:::

## O que muda se a contagem começar em um

O saldo $-3$ pode ser representado por um crédito de 0 e débito de 3, ou por crédito de 1 e débito de 4. Se alguém só admite pares de inteiros positivos, o segundo registro está disponível e o primeiro não. Ainda assim, os dois modelos descrevem exatamente os mesmos saldos.

Escreva $[a,b]$ para a classe dos pares equivalentes a $(a,b)$. A igualdade $[a,b]=[c,d]$ significa $a+d=b+c$. Para passar do modelo com zero ao de coordenadas positivas, escolha

$$
F([a,b])=[a+1,b+1].
$$

Se $a+d=b+c$, somar 2 dá $(a+1)+(d+1)=(b+1)+(c+1)$. Podemos também cancelar esse 2. Assim a regra independe do representante e não funde saldos distintos. A volta retira uma unidade de cada coordenada, o que sempre é possível no modelo positivo. Por exemplo, $[1,1]$ representa o saldo zero, embora não use a coordenada zero.

A soma de duas classes já convertidas dá $[a+c+2,b+d+2]$. Converter a soma dá $[a+c+1,b+d+1]$. A diferença nos registros é a adição de um mesmo crédito e de um mesmo débito, logo as duas classes coincidem. No produto, desenvolver $(a+1)(c+1)+(b+1)(d+1)$ acrescenta $a+b+c+d+2$ a $ac+bd$. Na outra coordenada, $(a+1)(d+1)+(b+1)(c+1)$ acrescenta o mesmo valor a $ad+bc$. O produto também é preservado.

:::tente
Se só forem admitidas coordenadas positivas, como escolher um único representante para o saldo registrado por $(7,12)$? Por que não podem aparecer dois pares distintos com a menor coordenada igual a 1?
:::resposta
Retire 6 de ambos os registros. Obtemos $(1,6)$. Subtrair 1 das duas coordenadas de qualquer representante com mínimo 1 produz um par de mínimo zero no modelo anterior. Como esse par reduzido é único, ao acrescentar 1 de volta também obtemos um único par.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. III, pp. 88–101, e apêndice II, pp. 162–169.
