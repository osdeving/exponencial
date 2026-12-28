---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-05
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Raízes racionais
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Como restringir a busca de raízes racionais a uma lista de candidatos.
status: ready
goals:
  - Deduzir as condições de divisibilidade de uma raiz racional
  - Listar e verificar candidatos na forma reduzida
prerequisites:
tags:
  - alg-08-05
canonicalIds:
  - ALG.08.05
---
Seja $P(x)=a_nx^n+\cdots+a_1x+a_0$, de grau $n\ge1$, com coeficientes inteiros e $a_0\ne0$. Se $p/q$ é raiz, escrito em termos primos entre si e com $q>0$, então $p$ divide $a_0$ e $q$ divide $a_n$.

Multiplique $P(p/q)=0$ por $q^n$. Exceto $a_0q^n$, todos os termos contêm $p$. Assim $p$ divide $a_0q^n$. Como nenhum fator primo de $p$ aparece em $q$, todas as suas potências primas devem vir de $a_0$. Olhando a outra ponta, $q$ divide $a_np^n$ e portanto divide $a_n$.

## Um candidato não inteiro

Para $2x^2+x-1$, o numerador deve ser $\pm1$ e o denominador $1$ ou $2$. Testando $1/2$, obtemos $1/2+1/2-1=0$. A fatoração $(2x-1)(x+1)$ fornece ainda a raiz $-1$.

A lista contém candidatos, não garantias. Em $x^2-2$, nenhum dentre $\pm1,\pm2$ funciona. Se $a_0=0$, extraia primeiro o fator $x$ e registre a raiz zero.

## Uma busca que termina

Examine $P(x)=2x^3-x^2-4x+2$. Os divisores positivos do termo constante são $1$ e $2$. Para o denominador também dispomos de $1$ e $2$. Das combinações possíveis, $2/2$ repete $1$ e nem está na forma irredutível. Com os sinais, sobram $\pm1,\pm2,\pm1/2$.

Antes de testar as seis possibilidades, veja que os dois primeiros termos admitem o fator $x^2$ e os outros dois admitem $-2$.

$$
P(x)=x^2(2x-1)-2(2x-1)=(2x-1)(x^2-2).
$$

A raiz racional é $1/2$. As outras duas raízes reais existem, embora não figurem na lista. De fato, se $\sqrt2$ ou $-\sqrt2$ fosse racional, seria raiz racional de $x^2-2$, caso já excluído pelos testes anteriores.

Quando o coeficiente líder é $1$, o denominador positivo deve dividir $1$, portanto toda raiz racional é inteira. Isso torna especialmente curto o exame de $x^3-x+1$. Os únicos candidatos são $1$ e $-1$, e em ambos a expressão vale $1$. Concluímos que não há raízes racionais. O exame por divisibilidade nada decide sobre raízes irracionais.

:::tente
Pode $3/4$ ser raiz de $6x^3+ax^2+bx+9$, com $a,b$ inteiros?
:::resposta
Não. Embora $3$ divida $9$, o denominador $4$ não divide $6$. Usamos aqui a informação de que $3/4$ já está em forma irredutível.
:::

## A regra de sinais de Descartes

No polinômio $P(x)=x^3-6x^2+11x-6$, a lista de sinais em ordem decrescente de grau é $+,-,+,-$. Há três mudanças. O produto $(x-1)(x-2)(x-3)$ confirma que há três raízes positivas. No entanto, $x^2-x+1$ tem duas mudanças e nenhuma raiz real, pois $(x-1/2)^2+3/4>0$.

A **regra de Descartes** diz que o número de raízes positivas de um polinômio real não nulo, contadas com multiplicidade, é o número de mudanças de sinal dos coeficientes ou um número menor que ele por um inteiro par. Ignoram-se os coeficientes nulos. Uma raiz que permite retirar o fator $x-r$ duas vezes entra duas vezes na contagem.

Para contar candidatas negativas, aplique a regra a $P(-x)$. Uma raiz positiva $u$ dessa expressão corresponde a uma raiz $-u$ do polinômio inicial. Antes de contar, retire eventuais fatores $x$, que dão a raiz zero e não alteram a sequência de coeficientes não nulos.

Em $F(x)=x^4-3x^2+2$ temos duas mudanças, pois os coeficientes não nulos são $1,-3,2$. Também $F(-x)=F(x)$. Assim podemos ter duas ou nenhuma de cada sinal. A fatoração $(x^2-1)(x^2-2)$ decide o caso, fornecendo $\pm1$ e $\pm\sqrt2$.

:::tente
Sem resolver a equação, determine quantas raízes positivas e negativas, com multiplicidade, tem $x^3+2x^2-5x-6$, sabendo que $-1$ é raiz.
:::resposta
Em $P(x)$ há uma mudança, logo existe exatamente uma raiz positiva. Em $P(-x)=-x^3+2x^2+5x-6$ há duas mudanças, logo o número de raízes negativas é dois ou zero. A informação sobre $-1$ exclui zero. Como conferência, $P(x)=(x+1)(x+3)(x-2)$.
:::

## Por que as mudanças dão um limite e uma paridade

Comece por um polinômio $Q$ de coeficientes $q_0,q_1,\ldots,q_m$ escritos do maior grau ao menor. Suponha $q_0q_m\ne0$. Ao multiplicar por $x-r$, com $r>0$, os novos coeficientes em ordem são

$$
q_0,\ q_1-rq_0,\ \ldots,\ q_m-rq_{m-1},\ -rq_m.
$$

Marque na lista antiga o primeiro coeficiente e cada coeficiente não nulo que inicia um novo grupo de sinais iguais. Na posição marcada $i>0$, o coeficiente anterior imediato ou é zero ou tem sinal oposto ao de $q_i$. Em ambos os casos $q_i-rq_{i-1}$ conserva o sinal de $q_i$.

Lendo só as posições marcadas na lista nova, recuperamos todas as mudanças antigas. Ainda há o último termo $-rq_m$, de sinal oposto ao do último grupo. Entre dois termos marcados de sinais opostos tem de ocorrer pelo menos uma mudança, mesmo que haja outros termos entre eles. Assim a multiplicação acrescenta pelo menos uma mudança.

Cada raiz $r$ permite retirar um fator $x-r$, porque o resto da divisão vale $P(r)$, como se demonstra em [Divisão de polinômios e teorema do resto](?leitura=polynomials-division). Retirar todos os fatores positivos reduz, portanto, a contagem de mudanças em pelo menos o número de raízes retiradas.

Para ver por que a diferença é par, observe os sinais nas pontas. Eles coincidem se o número de mudanças é par e divergem se é ímpar. Cada fator $x-r$ com $r>0$ preserva o sinal inicial e troca o final. Depois de retirar todos os fatores correspondentes a raízes positivas, o polinômio restante precisa ter sinais extremos iguais. Perto de zero, seu sinal é o da constante. Para $x$ positivo muito grande, domina o termo de maior grau, pois, dividindo por essa potência de $x$, os demais termos tendem a zero. Se os sinais fossem opostos, o [teorema de Bolzano](?leitura=alg-08-equacoes-algebricas-e-polinomiais-alg-08-07) ainda daria uma raiz positiva. Logo cada raiz retirada altera a paridade uma vez e a contagem final é par.

:::tente
A regra permite três raízes positivas para $x^4-2x^3+3x^2-2x+1$? O que se pode decidir reconhecendo um quadrado?
:::resposta
Há quatro mudanças de sinal, portanto as possibilidades são quatro, duas e zero. Três está excluído. A expressão vale $(x^2-x+1)^2$. Como $x^2-x+1=(x-1/2)^2+3/4$ é sempre positivo, a possibilidade que ocorre é zero.
:::
