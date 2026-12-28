---
id: integers-problems
topicId: integers
title: Problemas com Inteiros
difficulty: Médio
estimatedMinutes: 23
order: 3
summary: Modela problemas de temperatura, saldo, altitude e variações positivas ou negativas.
status: ready
goals:
  - Modelar problemas
  - Escolher operação correta
  - Interpretar resultados
prerequisites:
tags:
canonicalIds:
  - NUM.04.07
---
Às seis da manhã a temperatura era de $-4\,^\circ\text C$. Ao meio-dia havia subido nove graus. Partindo de quatro graus abaixo de zero, os primeiros quatro graus de aumento levam a zero. Ainda faltam cinco dos nove graus. A temperatura final é de $5\,^\circ\text C$.

Na frase “a temperatura subiu nove graus”, o nove mede uma variação. Na frase “a temperatura subiu para nove graus”, o nove indica a leitura final. Com a mesma temperatura inicial, a segunda frase descreveria um aumento de treze graus.

## A relação entre três quantidades

Chamemos de $I$ o valor inicial, de $F$ o valor final e de $V$ a variação com sinal. Pelo significado de uma variação, temos $F=I+V$. Subtraindo $I$ dos dois membros, obtemos $V=F-I$. Subtraindo $V$ na igualdade inicial, temos $I=F-V$. Podemos usar qualquer uma das três escritas, conforme o dado que estiver faltando.

| Dado procurado | Informações | Conta |
| --- | --- | --- |
| Temperatura final | começou em $-4$ e aumentou $9$ | $-4+9=5$ |
| Variação | passou de $-6$ para $2$ | $2-(-6)=8$ |
| Temperatura inicial | terminou em $-3$ após queda de $7$ | $-3-(-7)=4$ |

Se uma temperatura passar de $2$ para $-6$, a variação será $-8$. A distância entre as marcas do termômetro continua sendo oito graus. A ordem das leituras decide o sinal da variação.

## Um saldo negativo depois de um pagamento

Uma pessoa tinha $30$ reais e pagou uma conta de $48$ reais, usando também o limite da conta bancária. O lançamento tem sinal negativo. O saldo passa a $30+(-48)=-18$ reais. São necessários dezoito reais para retornar a zero e outros trinta para recuperar o saldo original.

Se o extrato mostrar apenas o pagamento de $48$ reais e o saldo final de $-18$ reais, a conta inversa recupera o saldo anterior, $-18-(-48)=30$. O primeiro sinal negativo pertence ao saldo final. O segundo sinal de menos indica a operação que desfaz o lançamento.

## Posição, deslocamento e percurso

Um submarino estava $120$ metros abaixo do nível do mar. Tomando o nível do mar como zero e o sentido para cima como positivo, sua posição era $-120$ metros. Depois subiu $35$ metros e desceu $18$. A posição final foi

$$
-120+35-18=-85-18=-103.
$$

Ele ficou a $103$ metros de profundidade. Seu deslocamento foi $35-18=17$ metros para cima. A distância percorrida verticalmente foi $35+18=53$ metros, pois o trecho de descida também conta para o percurso. Os três resultados respondem a perguntas distintas.

## A ordem das mudanças

Ana começou um jogo com zero ponto. Ganhou $12$ pontos, perdeu $5$, ganhou $8$ e perdeu $3$. Os saldos parciais foram $12,7,15,12$. Para obter apenas o resultado final, podemos reunir os ganhos e as perdas.

$$
(12+8)+\big((-5)+(-3)\big)=20-8=12.
$$

Reordenar as parcelas conserva o total, mas altera os saldos intermediários. Se houvesse uma regra de eliminação ao ficar com pontuação negativa, seria necessário acompanhar as jogadas na ordem em que ocorreram.

:::tente
Um elevador passa do andar $-3$ para o $4$ e depois volta ao $-1$. Supondo que o térreo seja o andar zero, quantos níveis percorreu e qual foi o deslocamento total?
:::resposta
Na subida foram $4-(-3)=7$ níveis. Na descida foram cinco. O percurso somou doze níveis. O deslocamento foi de $7-5=2$ níveis para cima, também obtido por $-1-(-3)=2$.
:::

## Prática guiada

1. A temperatura era $-7^\circ C$ e subiu $12^\circ C$. Qual ficou?
2. O saldo de uma conta era de $-15$ reais. Após um depósito de $40$ reais, qual passou a ser o saldo?
3. Um elevador estava no andar $-2$ e subiu 6 andares. Em que andar chegou?
4. Um time perdeu 3 pontos e depois ganhou 8. Qual foi a variação total?
5. Um mergulhador saiu de $-30$ m e chegou a $-12$ m. Ele subiu ou desceu? Quantos metros?

## Desigualdades e os inteiros que uma conta permite

Um processo começa com saldo de 11 unidades e perde 3 por minuto. Uma proteção entra em ação quando o saldo fica estritamente abaixo de $-4$. Se o contador só marca minutos completos, a primeira ativação ocorre no sexto minuto. No quinto, o saldo é exatamente $-4$.

Podemos obter o instante sem calcular uma linha por minuto. Seja $n$ o número de minutos completos, com $n\ge0$ inteiro. Queremos

$$
11-3n<-4.
$$

Somar $3n$ aos dois lados conserva a ordem, pois os dois pontos da reta andam a mesma distância no mesmo sentido. Assim $11<-4+3n$. Somando 4, vem $15<3n$. Dividir por 3 mantém a ordem porque três passos de igual tamanho cobrem uma distância positiva se e somente se cada passo tem tamanho positivo. Obtemos $5<n$, portanto $n\ge6$ nos inteiros.

Existe outro caminho. Subtrair 11 dá $-3n<-15$. Multiplicar por $-1$ transforma cada ponto da reta no seu simétrico em relação à origem. O que estava à esquerda passa para a direita. De fato, para $a<b$, a diferença $(-a)-(-b)=b-a$ é positiva. Logo $-a>-b$. Aplicando isso à conta, $3n>15$. Dividir por um negativo reúne essa inversão com uma mudança de escala positiva.

:::tente
A proteção foi reprogramada para disparar com saldo menor ou igual a $-4$. Quais minutos deixam o sistema ainda sem disparo? E se a perda passasse a 4 unidades por minuto?
:::resposta
Com perda 3, exigir $11-3n>-4$ dá $n<5$. Os minutos possíveis são $0,1,2,3,4$. Com perda 4, temos $4n<15$. O maior inteiro admissível é 3. Em $n=4$ já restam $-5$ unidades.
:::
