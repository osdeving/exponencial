---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-04
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Função inversamente proporcional y=k/x
difficulty: Médio
estimatedMinutes: 12
order: 4
summary: Proporcionalidade inversa como conservação de um produto.
status: ready
goals:
  - Verificar quando o produto das grandezas é constante
  - Analisar os sinais e o domínio de uma razão inversa
prerequisites:
tags:
  - fun-04-04
canonicalIds:
  - FUN.04.04
---
Para um percurso de $120$ km a velocidade constante, fazer $60$ km por hora exige $2$ horas. A $40$ km por hora, são $3$ horas. Em cada par, o produto da velocidade pelo tempo é o mesmo.

Se $xy=k$ com $k\ne0$ constante, então $y=k/x$, com $x\ne0$. Substituir $x$ por $cx$, para $c\ne0$, troca $y$ por $y/c$. Esse é o sentido da proporcionalidade inversa.

## Os dois ramos do gráfico

No gráfico completo de $y=12/x$, os pares $(2,6)$ e $(4,3)$ ficam no primeiro quadrante. Os pares $(-2,-6)$ e $(-4,-3)$ ficam no terceiro. Nenhum eixo é atingido porque o produto não é zero. No problema do percurso só o ramo positivo faz sentido.

Uma função decrescente pode não ser inversamente proporcional. Em $y=10-x$, os produtos em $x=1$ e $x=2$ valem $9$ e $16$.

## O comportamento perto dos eixos

Compare os valores de $12/x$ em $x=1$, $x=1/10$ e $x=1/100$. As saídas são $12$, $120$ e $1200$. Podemos superar qualquer altura positiva $H$ escolhendo $0<x<12/H$. Já para deixar a ordenada positiva menor que $1/100$, basta tomar $x>1200$. Por isso dizemos que os dois eixos são **assíntotas** da curva, uma hipérbole. O gráfico se aproxima indefinidamente dessas retas.

## Comparar sem desenhar

Para entradas $u<v$ no mesmo lado de zero, temos $uv>0$. Logo

$$
\frac{k}{v}-\frac{k}{u}=\frac{k(u-v)}{uv}
$$

tem sinal contrário ao de $k$. Se $k>0$, a função decresce em cada ramo. Se $k<0$, cresce em cada ramo, e os pontos do gráfico ficam no segundo e no quarto quadrantes.

Faz diferença especificar o ramo. Para $k=12$, a entrada $-1$ é menor que $1$ e a saída $-12$ é menor que $12$. Portanto o decrescimento não vale para todo par de entradas do domínio.

## Quando as assíntotas saem dos eixos

Considere a função racional $f(x)=(2x+1)/(x-3)$. Para separar a parte que não depende de $x$, escreva $2x+1=2(x-3)+7$. A divisão fornece

$$
f(x)=2+\frac{7}{x-3},\qquad x\ne3.
$$

O gráfico de $7/x$ foi deslocado três unidades para a direita e duas para cima. Ao nos aproximarmos de $3$ por lados opostos, a parcela $7/(x-3)$ assume valores arbitrariamente grandes em módulo, com sinais opostos. Quando $|x|$ cresce sem limite, a mesma parcela se aproxima de zero. As assíntotas são, portanto, $x=3$ e $y=2$.

Em $(x^2-9)/(x-3)$ a situação é outra. O denominador também zera em $3$, mas a expressão coincide com $x+3$ nas demais entradas. O gráfico é uma reta com o ponto $(3,6)$ retirado. Um denominador nulo, por si só, não estabelece a existência de uma assíntota vertical.

:::tente
A velocidade de um percurso fixo aumenta $25\%$. De quantos por cento diminui o tempo, supondo constante a nova velocidade?
:::resposta
A velocidade é multiplicada por $5/4$. Para que o produto se mantenha, o tempo é multiplicado por $4/5$. A redução é de $1/5$, ou $20\%$.
:::

## Assíntotas verticais e fatores repetidos

Um programa que só procure zeros do denominador confundiria uma assíntota vertical com um ponto removido do gráfico. Considere

$$
f(x)=\frac{(x-1)^2(x+2)}{(x-1)(x+2)^3}.
$$

O domínio exclui $1$ e $-2$. No restante, $f(x)=(x-1)/(x+2)^2$. Perto de $1$, a altura se aproxima de zero, mas o ponto $(1,0)$ foi removido. Perto de $-2$, o numerador se aproxima de $-3$ e o denominador se aproxima de zero por valores positivos dos dois lados. As alturas tornam-se negativas com módulo arbitrariamente grande. A reta $x=-2$ é uma assíntota vertical.

Em geral, para uma raiz real $r$ do denominador de um quociente de polinômios, escreva o numerador como $(x-r)^pA(x)$ e o denominador como $(x-r)^qB(x)$, com $A(r)B(r)\ne0$. Admitimos $p=0$ se o numerador não se anula. Ao redor de $r$, a razão $A/B$ fica próxima do número não nulo $A(r)/B(r)$ pela continuidade. Portanto a potência que sobra decide o comportamento.

| Comparação | Comportamento perto de $r$ |
| --- | --- |
| $p>q$ | O limite é zero e o ponto está excluído. |
| $p=q$ | O limite é $A(r)/B(r)$ e o ponto está excluído. |
| $p<q$ | Resta no denominador a potência de ordem $q-p$. Há assíntota vertical. |

No último caso, um expoente par dá o mesmo sinal dos dois lados. Um expoente ímpar dá sinais opostos. Se o numerador for o polinômio nulo, a função vale zero em todo o seu domínio e os pontos excluídos são todos removíveis.

:::tente
Para $g(x)=(x^2-4)/(x-2)^2$, o que ocorre ao chegar a $2$ pela esquerda e pela direita?
:::resposta
Para $x\ne2$, temos $g(x)=(x+2)/(x-2)$. O numerador se aproxima de quatro. À esquerda o denominador é negativo e muito pequeno em módulo, de modo que $g(x)\to-\infty$. À direita o sinal se inverte e $g(x)\to+\infty$. Há uma assíntota vertical em $x=2$.
:::

## Assíntotas no infinito por divisão de polinômios

Divida o numerador pelo denominador como na [divisão de polinômios](?leitura=polynomials-division). Escrevendo $P=DQ+R$, obtemos

$$
\frac{P(x)}{D(x)}=Q(x)+\frac{R(x)}{D(x)}.
$$

O resto é zero ou tem grau menor que o de $D$. No segundo caso, divida numerador e denominador da parte restante por $x^d$, onde $d$ é o grau de $D$. Em cada parcela do numerador haverá uma potência de $x$ no denominador, que a faz tender a zero quando $|x|$ cresce. No denominador da fração inteira restará como limite o coeficiente líder de $D$, diferente de zero. Assim a diferença entre as alturas de $P/D$ e $Q$ tende a zero nos dois extremos.

Quando o grau de $P$ é menor, $Q=0$ e a assíntota horizontal é $y=0$. Se os graus são iguais, $Q$ é a razão dos coeficientes líderes. Se o grau de $P$ supera o de $D$ em uma unidade, $Q$ é uma reta inclinada, a **assíntota oblíqua**. Uma diferença de dois ou mais graus produz uma curva polinomial de referência, em vez de uma reta.

Por exemplo, $x^3+2x^2+1=(x^2-1)(x+2)+(x+3)$. Assim a função $(x^3+2x^2+1)/(x^2-1)$ tem assíntota oblíqua $y=x+2$ e verticais $x=\pm1$. Em $x=-3$, o resto se anula e o gráfico cruza a oblíqua. A aproximação nos extremos não proíbe cruzamentos em posições finitas.

:::tente
Descreva o comportamento de $(2x^4+x+1)/(x^2+1)$ para $|x|$ grande. Há assíntotas verticais?
:::resposta
A divisão dá $2x^2-2+(x+3)/(x^2+1)$. A última fração tende a zero nos dois extremos. A curva aproxima-se da parábola $y=2x^2-2$, sem assíntota horizontal ou oblíqua. Como $x^2+1>0$ nos reais, também não há assíntota vertical.
:::
