---
id: integers-operations
topicId: integers
title: Operações com Números Inteiros
difficulty: Médio
estimatedMinutes: 22
order: 2
summary: Trabalha adição, subtração, multiplicação, divisão e potenciação com números inteiros.
status: ready
goals:
  - Somar inteiros
  - Aplicar regra de sinais
  - Resolver expressões
prerequisites:
tags:
canonicalIds:
  - NUM.04.04
  - NUM.04.05
  - NUM.04.06
---
Um saldo de nove reais diminui quatro reais e passa a cinco. Na ordem inversa dos sinais, um saldo de nove reais negativos recebe quatro reais e passa a cinco reais negativos. As contas são $9+(-4)=5$ e $(-9)+4=-5$. Nos dois casos conseguimos emparelhar quatro unidades positivas com quatro negativas. Cada par vale zero. A diferença está nas cinco unidades que restam.

Essa interpretação explica a soma de inteiros de sinais opostos. Cancelamos tantos pares quanto possível. Sobram unidades com o sinal da parcela de maior módulo, em quantidade igual à diferença dos módulos. Se os módulos forem iguais, nada sobra. Já em $(-5)+(-3)$, nenhuma unidade pode ser cancelada. Reunimos oito unidades negativas.

## Subtrair é desfazer uma soma

Para calcular $7-12$, procuramos o número que, somado a $12$, dá $7$. É $-5$, pois $-5+12=7$. De modo geral, para calcular $a-b$, precisamos de um valor que, somado a $b$, devolva $a$. O número $a+(-b)$ satisfaz exatamente essa exigência.

$$
\big(a+(-b)\big)+b=a+\big((-b)+b\big)=a+0=a.
$$

Por isso $a-b=a+(-b)$. Em $4-(-6)$, devemos somar a $4$ o oposto de $-6$. O resultado é $4+6=10$. Verifique voltando à pergunta inicial, pois $10+(-6)=4$.

## Por que o produto de dois negativos é positivo

Somar três parcelas iguais a $-4$ dá $(-4)\cdot3=-12$. Para interpretar $(-4)\cdot(-3)$, a ideia de repetir uma parcela já não basta. Queremos conservar a distributividade ao estender a multiplicação dos naturais aos inteiros.

Primeiro, qualquer produto por zero é zero. De fato, $a\cdot0=a(0+0)=a\cdot0+a\cdot0$. Subtraindo uma cópia de $a\cdot0$ dos dois membros, obtemos $0=a\cdot0$. Agora use o fato de que $3+(-3)=0$.

$$
\begin{aligned}
0&=(-4)\big(3+(-3)\big)\\
 &=(-4)\cdot3+(-4)\cdot(-3)\\
 &=-12+(-4)\cdot(-3).
\end{aligned}
$$

O produto procurado tem de anular $-12$. Portanto vale $12$. O argumento vale para quaisquer fatores. De $ab+a(-b)=a(b-b)=0$ vem $a(-b)=-(ab)$. Pela comutatividade, trocar o sinal do primeiro fator também troca o sinal do produto. Duas trocas devolvem o valor inicial.

## Quando a divisão é possível nos inteiros

O quociente $(-20)\div(-5)$ é $4$ porque $(-5)\cdot4=-20$. Já $(-20)\div5=-4$. É a multiplicação que decide o sinal da divisão. Dividir por zero é impossível. Nenhum número multiplicado por zero dá $-20$, e em $0\div0$ qualquer número satisfaria a condição, sem que houvesse um resultado único.

Mesmo com divisor não nulo, o quociente exato pode ficar fora dos inteiros. Para $7\div2$ teríamos de encontrar um inteiro cujo dobro fosse ímpar. O quociente existe nos racionais e vale $7/2$.

## Sinais em expressões e potências

Em $8-3\cdot(-2)+(-5)$, a multiplicação precede as somas e subtrações. Obtemos $8-(-6)-5=8+6-5=9$. Na expressão $(-2)^4$, os quatro fatores negativos formam dois pares positivos. Em $(-2)^3$ sobra um fator negativo, dando $-8$.

O alcance dos parênteses decide qual é a base. Em $-2^2$, o quadrado é calculado antes de se tomar o oposto, dando $-4$. Em $(-2)^2$, o produto $(-2)(-2)$ dá $4$.

:::tente
Para $x=-3$, calcule $-x^2+2x$ e $(-x)^2+2x$. Onde os resultados se separam?
:::resposta
Nos dois casos $2x=-6$. Na primeira expressão tomamos o oposto do quadrado, $-9$, e obtemos $-15$. Na segunda elevamos o oposto ao quadrado, $3^2=9$, e obtemos $3$.
:::

## Prática guiada

1. Calcule $(-8)+(+3)$.
2. Calcule $5-(-7)$.
3. Calcule $(-6)\cdot(-4)$.
4. Calcule $(-36)\div 9$.
5. Resolva $12 - 4\cdot(-3) + (-10)$.

## Somar e retirar fichas com sinal

Uma ficha positiva vale uma unidade e uma negativa vale o oposto de uma unidade. Um par com uma ficha de cada sinal vale zero. Podemos acrescentar esse par ou retirá-lo sem alterar o valor do tabuleiro.

Comece com duas positivas. Para calcular $2-(-3)$ retirando fichas, precisaríamos tirar três negativas. Não há nenhuma à vista. Adicione três pares nulos. Agora há cinco positivas e três negativas, e o saldo continua sendo 2. Retire as três negativas. Restam as cinco positivas. É por isso que subtrair $-3$ aumentou o valor em três.

:::modelo inteiros

Refaça a experiência juntando quatro pares nulos em vez de três. Depois de retirar as três negativas, ficam seis positivas e uma negativa. O resultado continua sendo cinco. A possibilidade de usar quantidades diferentes de pares nulos não torna a subtração ambígua.

Se houver $p$ positivas e $n$ negativas, juntar $k$ pares altera as contagens para $p+k$ e $n+k$. Na diferença $(p+k)-(n+k)$ as parcelas extras se anulam. Retirar $b$ negativas, depois de garantir que haja quantidade suficiente, transforma o saldo em $p-(n-b)=(p-n)+b$. A representação por [pares de naturais](?leitura=fundamentos-aritmetica-03) dá uma construção formal dessa mesma ideia.

:::tente
Partindo de duas positivas, represente a conta $2-5$ apenas juntando pares nulos e retirando positivas. Qual é a quantidade mínima de pares a acrescentar? E se, em vez de subtrair 5, você somar $-5$?
:::resposta
Faltam três positivas para podermos tirar cinco, então juntamos três pares. Depois da retirada ficam três negativas. Para somar $-5$, junte cinco negativas às duas positivas iniciais e retire dois pares nulos. Os caminhos diferem, mas os saldos coincidem em $-3$.
:::
