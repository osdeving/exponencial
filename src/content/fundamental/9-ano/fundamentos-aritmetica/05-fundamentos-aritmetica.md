---
id: fundamentos-aritmetica-05
topicId: fundamentos-aritmetica
title: MDC, MMC e cancelamento
difficulty: Médio
estimatedMinutes: 44
order: 5
summary: Divisores e múltiplos comuns
status: ready
goals:
  - O máximo divisor comum
  - Números primos entre si
  - O mínimo múltiplo comum
prerequisites:
  - fundamentos-aritmetica-04
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.03.01
  - NUM.03.05
  - NUM.03.06
---
## O máximo divisor comum

Dois arquivos, de 84 e 54 bytes, podem ser repartidos em 14 e 9 blocos de 6 bytes, respectivamente. Determinar o maior tamanho possível de bloco, sem sobras, equivale a determinar o maior divisor comum de 84 e 54.

**Definição 1.** Sejam $a,b$ dois números naturais, pelo menos um deles diferente de zero. Chama-se *máximo divisor comum* de $a,b$, e indica-se por $\operatorname{mdc}(a,b)$, o maior dos seus divisores comuns positivos.

Há pelo menos um divisor comum, a unidade. Há somente um número finito deles, pois nenhum excede o número positivo que divide. Em particular, $\operatorname{mdc}(a,0)=a$ para $a>0$. A definição acima exclui o par $(0,0)$, pois todo natural positivo divide zero.

**Proposição 1.** Se $b>0$ e $r$ é o resto da divisão de $a$ por $b$, então

$$
\operatorname{mdc}(a,b)=\operatorname{mdc}(b,r).
$$

*Demonstração.* Seja $a=bq+r$. Todo divisor comum de $a,b$ divide $r=a-bq$. Reciprocamente, todo divisor comum de $b,r$ divide $a=bq+r$. Os dois pares têm, pois, os mesmos divisores comuns e, em particular, o mesmo máximo divisor comum.

**Exemplo.** Efetuemos as divisões sucessivas

$$
\begin{gathered}
84=54\cdot1+30,\quad 54=30\cdot1+24,\\
30=24\cdot1+6,\quad 24=6\cdot4.
\end{gathered}
$$

Aplicando a proposição 1 a cada divisão, obtemos $\operatorname{mdc}(84,54)=\operatorname{mdc}(6,0)=6$.

Em geral, como os restos diminuem de pelo menos uma unidade a cada divisão, chega-se a um resto nulo. Se $(g,0)$ é o último par, os divisores comuns dos números dados são precisamente os divisores de $g$. Provamos assim, além de ser $g$ o maior deles, que *todo divisor comum divide o MDC*.

Voltemos ao exemplo. Das igualdades anteriores obtemos

$$
\begin{gathered}
6=30-24=30-(54-30)\\
=2(84-54)-54=2\cdot84-3\cdot54.
\end{gathered}
$$

Esta última igualdade, por si só, mostra que todo divisor comum de 84 e 54 divide 6.

Mais geralmente, se $a,b$ não são ambos nulos, cada divisão do algoritmo conserva a possibilidade de escrever seus termos como combinações inteiras de $a,b$. Por exemplo, se os dois termos forem $sa+tb$ e $ua+vb$, subtrair $q$ vezes o segundo do primeiro produz $(s-qu)a+(t-qv)b$. Como os números iniciais já têm essa forma, o último termo não nulo também a tem. Obtemos a **identidade de Bézout**,

$$
\operatorname{mdc}(a,b)=sa+tb
$$

para certos inteiros $s,t$. Para provar que um candidato positivo $g$ é o MDC, basta então verificar duas coisas. Ele deve dividir os dois números e deve poder ser escrito como combinação inteira deles. A primeira condição faz dele um divisor comum. A segunda obriga qualquer divisor comum a dividir $g$.

## Números primos entre si

**Definição 2.** Um natural $p>1$ é *primo* quando seus únicos divisores positivos são 1 e $p$. Um natural maior que 1 que admite outro divisor positivo chama-se *composto*. Assim, 2 e 3 são primos, ao passo que $14=2\cdot7$ e $9=3\cdot3$ são compostos. Zero e 1 não pertencem a nenhuma dessas duas categorias.

**Definição 3.** Dois naturais são *primos entre si*, ou *coprimos*, quando seu máximo divisor comum é 1.

Os números 14 e 9, ambos compostos, são primos entre si. De fato, substituindo 84 por $6\cdot14$ e 54 por $6\cdot9$ na última igualdade do exemplo anterior e cancelando o fator 6, obtemos

$$
1=2\cdot14-3\cdot9.
$$

Todo divisor positivo comum a 14 e 9 divide, portanto, 1.

**Proposição 2.** Se $u,v$ são naturais positivos primos entre si e $v\mid uk$, com $k$ inteiro, então $v\mid k$.

*Demonstração.* Pela identidade de Bézout, há inteiros $s,t$ tais que $1=su+tv$. Multiplicando por $k$, vem

$$
k=s(uk)+t(vk).
$$

O primeiro termo à direita é divisível por $v$, por hipótese, e o segundo também o é, por conter o fator $v$. Logo $v\mid k$.

Esta proposição, conhecida como *lema dos coprimos*, não vale sem a hipótese relativa ao MDC. Por exemplo, $6\mid4\cdot3$ e, no entanto, $6\nmid3$.

## O mínimo múltiplo comum

Sejam agora 84 e 54 os tamanhos, em bytes, dos registros de dois arquivos. Lendo 54 registros do primeiro e 84 do segundo, leremos o mesmo número de bytes em ambos. Procuremos a menor quantidade positiva de bytes que corresponde a registros completos em ambos os arquivos.

**Definição 4.** Dados dois naturais positivos $a,b$, chama-se *mínimo múltiplo comum* de $a,b$, e indica-se por $\operatorname{mmc}(a,b)$, o menor de seus múltiplos comuns positivos. O produto $ab$ é um deles.

**Proposição 3.** Se $a,b$ são naturais positivos, então

$$
\operatorname{mdc}(a,b)\cdot\operatorname{mmc}(a,b)=ab.
$$

*Demonstração.* Seja $g=\operatorname{mdc}(a,b)$. Ponhamos $a=gu$ e $b=gv$. Os números $u,v$ são primos entre si, pois, se admitissem um divisor comum $h>1$, teríamos em $gh$ um divisor comum de $a,b$ maior que $g$.

Seja $M$ um múltiplo comum positivo de $a,b$. Então $M=ax=by$, com $x,y$ naturais positivos. Daí $gux=gvy$ e, cancelado $g$, $ux=vy$. Como $v\mid ux$, a proposição 2 nos dá $v\mid x$. Fazendo $x=vk$, obtemos

$$
M=avk=guvk.
$$

Assim, todo múltiplo comum positivo de $a,b$ é múltiplo de $guv$. Mas o próprio $guv$ é múltiplo comum, pois $guv=av=bu$. Logo o menor deles é $guv$. Multiplicando por $g$, obtemos $g(guv)=(gu)(gv)=ab$, como queríamos demonstrar.

### Quando um fator comum pode ser retirado

Da igualdade $kx=ky$, podemos retirar qualquer fator $k\ne0$. Numa divisibilidade $b\mid ax$, a retirada de $a$ depende do que ele tem em comum com $b$. Para $a,b$ positivos, escreva $g=\operatorname{mdc}(a,b)$, $a=gu$ e $b=gv$. Então

$$
b\mid ax\quad\Longleftrightarrow\quad v\mid ux
\quad\Longleftrightarrow\quad v\mid x.
$$

A primeira passagem cancela $g$ na igualdade $gux=gvk$. Na segunda, usamos o lema dos coprimos num sentido e, no outro, multiplicamos por $u$. O divisor que podemos exigir de $x$ é, portanto, $b/g$.

:::tente
Determine todos os inteiros $x$ para os quais $18\mid12x$. Seria correto concluir que $18\mid x$?
:::resposta
Como $\operatorname{mdc}(18,12)=6$, a condição equivale a $3\mid2x$. Os números 3 e 2 são primos entre si, logo $3\mid x$. Reciprocamente, $x=3k$ dá $12x=36k=18(2k)$. Portanto as soluções são exatamente os múltiplos de 3. O próprio $x=3$ mostra que exigir $18\mid x$ excluiria soluções.
:::

## Existência e unicidade da fatoração em primos

Comece por $60=6\cdot10$. Decompondo 6 e 10 obtemos $2\cdot3\cdot2\cdot5$. Começar por $60=4\cdot15$ dá $2\cdot2\cdot3\cdot5$. O que impede uma terceira escolha inicial de produzir uma lista genuinamente diferente?

Primeiro provemos a existência. Para $n\ge2$, afirmamos que todos os inteiros de 2 até $n$ admitem fatoração em primos. O caso $n=2$ está resolvido. Suponha a afirmação válida até $n$. Se $n+1$ for primo, ele próprio é a lista, de comprimento um. Caso contrário, $n+1=ab$ com $2\le a,b\le n$. A hipótese fornece as fatorações de ambos. Junte as duas listas. Esta é uma aplicação da indução a uma afirmação que guarda todos os casos anteriores.

Para a unicidade, precisamos de uma consequência do lema dos coprimos. Se um primo $p$ divide $uv$ e não divide $u$, o único divisor comum positivo de $p$ e $u$ é 1. Pelo lema, $p$ divide $v$. Repetindo o argumento, um primo que divide um produto finito de inteiros positivos divide pelo menos um fator.

Suponha que $p_1\cdots p_s=q_1\cdots q_t$ sejam duas fatorações em primos do mesmo número. O primo $p_1$ divide algum $q_j$. Os únicos divisores positivos deste são 1 e o próprio $q_j$. Portanto $p_1=q_j$. Coloque esse fator na frente do segundo produto e cancele-o. Podemos continuar enquanto houver fatores nas duas listas. Se só uma acabasse, teríamos de um lado 1, o produto sem fatores, e do outro um produto de inteiros pelo menos iguais a 2. Impossível. As listas coincidem até a ordem. Esse é o **teorema fundamental da aritmética**.

No caso de $60=2^2\cdot3\cdot5$, todo divisor $d$ aparece em $60=dk$. Ao fatorar $d$ e $k$, cada expoente de $d$ precisa caber no correspondente expoente de 60. Reciprocamente, escolhidos expoentes dentro desses limites, os fatores que sobram formam $k$. Há três escolhas para o expoente de 2 e duas para cada um dos outros. A unicidade assegura que as $3\cdot2\cdot2=12$ escolhas dão doze divisores distintos.

:::tente
Um natural tem exatamente três divisores positivos. Determine a forma que ele precisa ter e verifique a volta.
:::resposta
O número 1 tem um só divisor. Para qualquer outro natural positivo, o número de divisores é o produto dos fatores $a_i+1$, onde $a_i$ são os expoentes positivos da fatoração. Cada fator é pelo menos 2. Como o produto é o primo 3, só pode haver um fator, com $a_1+1=3$. O número é $p^2$, com $p$ primo. Seus divisores são $1,p,p^2$. Zero tem infinitos divisores positivos e tampouco serve.
:::

## Equações diofantinas lineares

Um pedido de 96 peças pode ser entregue em caixas de 18 e de 30 peças, todas cheias. Procuramos $18x+30y=96$ com $x,y$ inteiros não negativos. A restrição sobre os inteiros faz diferença. Uma resposta como $x=96/18$ e $y=0$ exigiria abrir uma caixa.

Se o pedido fosse de 95, nenhuma combinação serviria, pois o lado esquerdo é múltiplo de 6. Para 96, dividir por 6 dá $3x+5y=16$. Encontramos $x=2,y=2$. Trocar três caixas de 30 por cinco de 18 não altera a quantidade. Isso sugere examinar

$$
x=2+5t,\qquad y=2-3t,\qquad t\in\mathbb Z.
$$

De fato, subtraindo $3\cdot2+5\cdot2=16$ da equação reduzida, obtemos $3(x-2)=-5(y-2)$. O 5 divide $3(x-2)$ e é primo com 3. Logo $x-2=5t$. Substituindo, vem $y-2=-3t$. Assim encontramos todas as soluções inteiras. A condição $x\ge0$ obriga $t\ge0$ para $t$ inteiro, e $y\ge0$ obriga $t\le0$. Há uma única embalagem possível.

### Um critério que já produz a primeira solução

Sejam $a,b$ inteiros não nulos e $g=\operatorname{mdc}(|a|,|b|)$. Para a equação $ax+by=c$ admitir solução inteira, $g$ precisa dividir $c$. A condição basta. Por Bézout, ajustando os sinais dos coeficientes se necessário, há inteiros $u,v$ com $au+bv=g$. Se $c=kg$, tome $x_0=ku,\ y_0=kv$.

Escreva $A=a/g$ e $B=b/g$. Subtraindo a solução conhecida de qualquer outra, $A(x-x_0)=-B(y-y_0)$. Como $|A|,|B|$ são coprimos, $B$ divide $x-x_0$. Portanto todas as soluções, sem exceção, são

$$
(x,y)=(x_0+Bt,\ y_0-At),\quad t\in\mathbb Z.
$$

A substituição cancela os termos em $t$, provando também que todas servem. Se apenas $a$ se anula, basta resolver $by=c$, deixando $x$ livre. O caso em que só $b$ se anula é análogo. Se ambos se anulam, todo par serve para $c=0$ e nenhum para $c\ne0$.

:::tente
Uma loja forma pacotes de 8 e de 14 unidades. Encontre todas as maneiras de separar 100 unidades em pacotes completos. Por que o critério do MDC sozinho não resolveria um pedido de 10 unidades?
:::resposta
Reduzindo $8x+14y=100$, vem $4x+7y=50$. O par $(9,2)$ serve. As soluções são $(9+7t,2-4t)$. A não negatividade obriga $-1\le t\le0$ nos inteiros. Restam $(2,6)$ e $(9,2)$. Já 10 é múltiplo de 2 e admite, por exemplo, $8\cdot3+14(-1)=10$. Para pacotes reais o de 14 não cabe e 10 não é múltiplo de 8. O critério decide a existência de soluções inteiras, sem impor o sinal.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. II, pp. 31–79, e cap. III, pp. 101–117.
