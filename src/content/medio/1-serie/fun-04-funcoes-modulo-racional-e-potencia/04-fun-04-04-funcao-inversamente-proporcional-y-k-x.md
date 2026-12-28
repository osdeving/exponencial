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
