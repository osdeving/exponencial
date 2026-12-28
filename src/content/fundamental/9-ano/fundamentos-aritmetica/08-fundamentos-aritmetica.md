---
id: fundamentos-aritmetica-08
topicId: fundamentos-aritmetica
title: Potências e produtos repetidos
difficulty: Médio
estimatedMinutes: 25
order: 8
summary: A potência como uma regra de repetição
status: ready
goals:
  - Definição de potência
  - Propriedades das potências
  - O expoente zero
prerequisites:
  - fundamentos-aritmetica-07
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.10.01
  - NUM.10.02
  - NUM.10.03
  - NUM.10.04
---
## Definição de potência

Um protocolo aceita três símbolos distintos por posição. Para uma posição há três mensagens. Ao acrescentar uma posição a uma mensagem pronta, você pode escolher qualquer um dos três símbolos. Duas mensagens diferentes continuam diferentes depois desse acréscimo. Toda mensagem maior pode ser decomposta de uma só maneira, separando o último símbolo. Por isso, a contagem passa de 3 para 9, depois para 27.

Substitua 3 por uma base racional $a$. Mesmo quando $a$ é negativo e já não conta opções, a regra de multiplicar continua fazendo sentido. Para inteiros $n\ge1$, definimos

$$
P(1)=a,\qquad P(n+1)=P(n)\cdot a.
$$

Essa definição é **recursiva**. O valor inicial está fixado e cada passo determina um único valor seguinte. De fato, duas sequências que satisfaçam a definição coincidem para $n=1$. Se coincidem para $n$, a multiplicação de ambos os termos pelo mesmo $a$ dá termos iguais para $n+1$. Pela indução, coincidem para todo natural positivo. Escrevemos $a^n$ em lugar de $P(n)$.

Um programa pode começar com `valor = a` e executar `valor = valor * a` enquanto avança um contador. Imagine multiplicações exatas, sem arredondamento nem limite de armazenamento.

## Propriedades das potências

**Proposição 1.** Se $a$ é racional e $m,n$ são inteiros positivos, então $a^{m+n}=a^ma^n$.

*Demonstração.* Fixe $m$. Para $n=1$, a igualdade é a própria definição. Se já vale para $n$, então

$$
\begin{aligned}
a^{m+(n+1)}&=a^{(m+n)+1}\\
&=a^{m+n}a\\
&=(a^ma^n)a\\
&=a^m(a^na)=a^ma^{n+1}.
\end{aligned}
$$

Usamos a associatividade da soma, a definição de potência, a hipótese de indução e a associatividade do produto. Nenhum fator precisou trocar de posição. Pelo mesmo motivo, $n$ blocos de $m$ fatores iguais produzem $(a^m)^n=a^{mn}$.

Já em $(ab)^2=abab=aabb$, o segundo fator teve de passar pelo terceiro. Usamos que $ba=ab$. Repetindo essa troca até reunir todos os fatores $a$ à esquerda e os fatores $b$ à direita, obtemos $(ab)^n=a^nb^n$ para racionais $a,b$ e $n\ge1$.

## O expoente zero

Para incluir $n=0$ na definição recursiva, precisamos de um valor inicial $u$ que, depois de uma multiplicação por $a$, produza $a$. A equação é $ua=a$. Se $a\ne0$, compare com $1a=a$ e cancele $a$. A única escolha é $a^0=1$.

A escolha funciona. Um bloco de zero fatores deixa intacto qualquer outro bloco, pois $1a^m=a^m$. Para $a\ne0$ e $m\ge n\ge0$, agora podemos escrever $a^m=a^{m-n}a^n$. Dividindo pelo fator não nulo $a^n$, deduzimos a regra do quociente, inclusive para $m=n$.

Se $a=0$, a equação $ua=a$ torna-se $u\cdot0=0$, satisfeita por qualquer racional. Ela deixa de determinar um valor único. Por isso, nesta definição aritmética, reservamos a regra $a^0=1$ às bases não nulas. Na contagem de mensagens, em contrapartida, existe uma única sequência de comprimento zero, a sequência vazia, mesmo com um alfabeto vazio. Essa interpretação explica a convenção $0^0=1$ usada em certos problemas combinatórios.

### O que permanece verdadeiro em cada passagem pelo laço

Fixemos $a\ne0$. Inicie o contador $k$ em zero e o acumulador $v$ em 1. A cada passagem, multiplique $v$ por $a$ e aumente $k$ de uma unidade. A igualdade $v=a^k$ é um **invariante**. Vale no início e, se vale antes de uma passagem, o novo valor é $a^ka=a^{k+1}$. Ao parar com $k=n$, o acumulador contém $a^n$. A prova por indução explica a correção do programa para qualquer quantidade de repetições.

:::tente
Um programador inicia $v=a$ e $k=0$. Enquanto $k<n$, multiplica $v$ por $a$ e soma 1 a $k$. Qual é o valor ao final? Dê duas maneiras de corrigir a rotina para $n\ge1$.
:::resposta
A igualdade inicial é $v=a^{k+1}$. Cada passagem preserva essa igualdade, pois o expoente e o contador avançam uma unidade. Ao final teremos $a^{n+1}$. Podemos iniciar $v=1$ e manter $k=0$, ou conservar $v=a$ e começar em $k=1$. No segundo caso, se $n=1$, nenhuma multiplicação adicional será feita.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 181–202, e cap. V, pp. 224–238.
