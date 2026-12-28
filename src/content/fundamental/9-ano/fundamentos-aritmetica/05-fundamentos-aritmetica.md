---
id: fundamentos-aritmetica-05
topicId: fundamentos-aritmetica
title: MDC, MMC e cancelamento
difficulty: Médio
estimatedMinutes: 30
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

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. II, pp. 31–79, e cap. III, pp. 101–117.
