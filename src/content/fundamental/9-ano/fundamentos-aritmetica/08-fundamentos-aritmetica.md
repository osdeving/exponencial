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

## Notação científica e tamanho de um número

Um programa precisa comparar $48\cdot10^5$ bytes e $7\cdot10^6$ bytes. Olhar só os expoentes seria arriscado. Por exemplo, $80\cdot10^5$ ultrapassaria a segunda medida, embora mantivesse o expoente 5. A solução é combinar uma regra para a posição da vírgula com uma regra para a potência.

Para $x>0$, procuramos $x=c\cdot10^k$ com $1\le c<10$ e $k$ inteiro. Para expoentes negativos, use provisoriamente $10^{-m}=1/10^m$, a definição justificada em [Expoentes negativos e fracionários](?leitura=fundamentos-aritmetica-10). Ao dividir $c$ por 10 e multiplicar a potência por 10, conservamos o valor. Assim $48\cdot10^5=4{,}8\cdot10^6$. Agora os dois números têm o mesmo expoente e $4{,}8<7$ resolve a comparação.

A normalização exige exatamente $10^k\le x<10^{k+1}$. Uma potência positiva de dez supera qualquer racional positivo fixado, pois $10^n\ge n+1$ por indução e os naturais superam qualquer fração positiva. Aplicando a mesma ideia a $1/x$, encontramos uma potência de dez abaixo de $x$. Entre esses limites inteiros há apenas um número finito de expoentes a testar. Escolha o maior que satisfaça $10^k\le x$. O próximo necessariamente passa de $x$. A escolha também prova unicidade, pois esses intervalos não se sobrepõem. Um valor negativo recebe o sinal após normalizar o módulo. Zero fica fora da regra.

:::tente
Um campo tem comprimento $3\cdot10^3$ metros e largura $4\cdot10^2$ metros. Calcule a área em notação científica e explique por que o expoente final não é 5.
:::resposta
Multiplicando, obtemos $12\cdot10^{3+2}$ metros quadrados. O coeficiente 12 está fora do intervalo permitido. Como $12=1{,}2\cdot10$, a área normalizada é $1{,}2\cdot10^6$ metros quadrados. A potência extra veio da normalização do coeficiente.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. IV, pp. 181–202, e cap. V, pp. 224–238.
