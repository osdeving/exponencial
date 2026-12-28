---
id: fundamentos-aritmetica-06
topicId: fundamentos-aritmetica
title: A construção dos números racionais
difficulty: Médio
estimatedMinutes: 30
order: 6
summary: Quando duas frações são o mesmo número?
status: ready
goals:
  - A divisão em ℤ
  - A construção dos números racionais
  - Representação irredutível e relação de ordem
prerequisites:
  - fundamentos-aritmetica-05
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.05.01
  - NUM.05.06
  - NUM.06.09
  - NUM.06.10
  - NUM.06.11
---
## A divisão em ℤ

Um lote de 30 peças custa 20 reais. Dois lotes custam 40 reais e contêm 60 peças. O preço por peça continua o mesmo. Mas onde guardar esse preço exato? Nenhum inteiro de reais multiplicado por 30 resulta em 20. E arredondar cada peça para 67 centavos levaria o lote a R\$ 20,10.

Dados dois inteiros $a$ e $b$, com $b\ne0$, a equação $bx=a$ tem solução inteira se, e somente se, $b$ divide $a$. Nesse caso a solução é única, em virtude da lei do cancelamento. Por exemplo, em $30x=60$ tem-se $x=2$. Já em $30x=20$, $x$ deveria estar estritamente entre 0 e 1.

Propomo-nos ampliar o conjunto dos inteiros de tal maneira que também esta última equação admita solução. Registremos, por ora, os dados de cada divisão. O par $(a,b)$ representa o pedido de encontrar uma quantidade $x$ tal que $bx=a$. Usamos inteiros $a,b$ e exigimos $b\ne0$. O par $(20,30)$ é um desses pedidos.

Se $bx=a$ e $dx=c$ tivessem a mesma solução, multiplicar a primeira equação por $d$ e a segunda por $b$ daria $ad=bc$. Ora, a condição $ad=bc$ tem sentido em $\mathbb Z$, ainda que nenhuma das divisões se possa efetuar nesse conjunto.

**Definição 1.** Dados os pares de inteiros $(a,b)$ e $(c,d)$, com $b$ e $d$ não nulos, diremos que o primeiro é equivalente ao segundo quando $ad=bc$. Em símbolos,

$$
(a,b)\sim(c,d)\quad\Longleftrightarrow\quad ad=bc.
$$

**Exemplo.** No caso dos lotes, $20\cdot60=30\cdot40=1200$. Essa conta justifica a intuição de escala sem calcular preço algum. Mais adiante vamos verificar que os valores construídos assim realmente resolvem as equações.

## A construção dos números racionais

**Proposição 1.** A relação $\sim$ é reflexiva, simétrica e transitiva. Uma relação com essas três propriedades chama-se *relação de equivalência*.

*Demonstração.* Todo par equivale a si mesmo, pois $ab=ba$. Se $ad=bc$, podemos inverter a comparação porque $cb=da$. São a **reflexividade** e a **simetria**.

Para a **transitividade**, tome três pares com denominadores não nulos. Se $(a,b)\sim(c,d)$ e $(c,d)\sim(e,f)$, então $ad=bc$ e $cf=de$. Multiplique a primeira igualdade por $f$ e use a segunda.

$$
adf=bcf=bde.
$$

Reagrupando, $d(af)=d(be)$. Como $d\ne0$, o cancelamento em $\mathbb Z$ dá $af=be$. Os extremos são equivalentes.

**Definição 2.** Chamamos a família de todos os pares equivalentes a $(a,b)$ de **classe de equivalência**. Um número racional é uma dessas classes. Escrevemos $\frac ab$ para a classe e $\mathbb Q$ para o conjunto delas. Assim $(2,3)$, $(4,6)$ e $(-2,-3)$ são registros diferentes de um só número.

O inteiro $n$ entra nessa construção como $\frac n1$. Essa representação preserva distinções, pois $(m,1)\sim(n,1)$ equivale a $m=n$. O zero corresponde a todos e somente os pares $(0,b)$ com $b\ne0$.

## Representação irredutível e relação de ordem

Imagine uma tabela indexada por frações. Você grava um valor na chave $(20,30)$ e tenta recuperá-lo com $(2,3)$. Se o programa compara os dois campos literalmente, a consulta falha.

### Uma chave para cada racional

Se $k\ne0$, os pares $(a,b)$ e $(ka,kb)$ são equivalentes, pois $a(kb)=b(ka)$. Para obter um denominador positivo, tome $k=-1$ quando $b<0$. Com $b>0$, divida os dois campos por $g=\operatorname{mdc}(|a|,b)$. A fração reduzida representa o mesmo número, pois multiplicá-la por $g/g$ recupera a primeira representação. Se os novos campos tivessem um divisor comum maior que 1, seu produto por $g$ ultrapassaria o MDC original. Quando $a=0$, o MDC é $b$ e o resultado é $(0,1)$.

**Proposição 2.** Todo racional tem uma única representação irredutível com denominador positivo.

*Demonstração.* A redução acima garante a existência. Para provar a unicidade, suponha que $a/b=c/d$ sejam duas dessas representações. Se um numerador é nulo, o outro também o é e ambas se reduzem a $0/1$. Caso contrário, a igualdade $ad=bc$ mostra que $b\mid ad$. Como $b$ e $|a|$ são coprimos, o lema dos coprimos dá $b\mid d$. O sinal de $a$ não altera a divisibilidade, pois podemos trocar o sinal do quociente. Analogamente $d\mid b$. Sendo positivos, os denominadores satisfazem $b\le d$ e $d\le b$, portanto $b=d$. O cancelamento na igualdade $ab=bc$ dá $a=c$.

### Comparação em uma escala comum

Dois pares também podem ser comparados sem redução. Com $b,d>0$, transforme-os em $(ad,bd)$ e $(bc,bd)$. Na escala comum de $bd$ partes por unidade, basta comparar as contagens $ad$ e $bc$. Podemos definir assim a ordem dos racionais.

Por exemplo, $\frac{5}{8}<\frac{2}{3}$, pois na escala de 24 partes os numeradores são 15 e 16. Se escolher outras representações com denominadores positivos, leve as quatro frações a um denominador comum pelo produto dos denominadores. Os numeradores de representações equivalentes ficam iguais e a comparação anterior só foi multiplicada por fatores positivos. A ordem, portanto, depende apenas dos valores.

O denominador positivo é indispensável nessa comparação direta. Considere $1/(-2)$ e $1/3$. Ordenar os produtos cruzados $3$ e $-2$ como se os dois denominadores fossem positivos colocaria a fração negativa acima da positiva. Escrevendo $(-1)/2$ e $1/3$, comparamos $-3$ e 2 na escala de sextos e obtemos a ordem correta.

:::tente
Uma rotina guarda as chaves $(-18,-27)$, $(14,21)$ e $(-10,15)$. Quantos números racionais diferentes ela deve reconhecer? Explique por que a rotina não pode aceitar também $(0,0)$.
:::resposta
As duas primeiras chaves se reduzem a $(2,3)$ e a terceira a $(-2,3)$. São dois números. Se admitíssemos $(0,0)$, o teste de produtos cruzados diria que esse par equivale a qualquer outro, pois $0\cdot b=0\cdot a$. A transitividade exigiria então que $(1,1)$ e $(2,1)$ fossem equivalentes, embora $1\ne2$.
:::

## Distância entre racionais

As frações $2/3$ e $5/8$ parecem próximas. Para dizer quanto, conte vinte e quatro avos. A primeira corresponde a dezesseis passos e a segunda a quinze. A distância é um passo, $1/24$, quer se meça da primeira marca para a segunda, quer se faça o caminho inverso.

Para $x=a/b$ e $y=c/d$, escolhemos $b,d>0$ e medimos em passos de $1/(bd)$. O valor absoluto de um inteiro $m$, escrito $|m|$, é $m$ se $m\ge0$ e $-m$ no caso contrário. A distância é o racional

$$
D(x,y)=\frac{|ad-bc|}{bd}.
$$

O número de passos pode mudar com a escala. Troque, por exemplo, $a/b$ por $ka/(kb)$, com $k$ inteiro positivo. O numerador novo será $|k(ad-bc)|=k|ad-bc|$ e o denominador também ficará multiplicado por $k$. Isso resolve a questão para quaisquer representações, pois ambas são ampliações de uma mesma fração irredutível. O argumento vale também na segunda entrada.

### Três condições para uma métrica

Uma distância deve ser não negativa e anular-se exatamente quando os dois pontos coincidem. Isso decorre de $|ad-bc|=0$ equivaler a $ad=bc$. Deve também ser simétrica. Ao trocar os pontos, o inteiro dentro do módulo muda de sinal e o módulo permanece o mesmo.

Por fim, uma passagem por um terceiro ponto não deve encurtar o caminho direto. Escreva três racionais $x,y,z$ na escala comum de denominador $L>0$, com numeradores $p,q,r$. Para inteiros $u,v$, de $-|u|\le u\le |u|$ e da desigualdade análoga para $v$, segue por adição que $|u+v|\le |u|+|v|$. Aplicando ao percurso,

$$
|p-r|=|(p-q)+(q-r)|\le |p-q|+|q-r|.
$$

Dividindo por $L$, vem a **desigualdade triangular**, $D(x,z)\le D(x,y)+D(y,z)$. Uma função de dois pontos com essas propriedades se chama métrica. Na reta a igualdade ocorre quando $y$ está entre $x$ e $z$, incluindo as extremidades. Nesse caso os dois deslocamentos têm o mesmo sentido ou um é zero. Se tiverem sinais opostos e nenhum for nulo, uma parte do percurso é desfeita.

:::tente
Duas medições estão a no máximo $1/20$ e $1/30$ de uma mesma referência. Qual a maior distância possível entre elas? Construa um exemplo que a atinja.
:::resposta
Passar pela referência dá o limite $1/20+1/30=3/60+2/60=1/12$. Escolha a referência zero e as posições $-3/60$ e $2/60$. A referência fica entre elas e a distância é exatamente $5/60$.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 179–202.
