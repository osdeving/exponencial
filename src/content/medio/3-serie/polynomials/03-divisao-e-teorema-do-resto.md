---
id: polynomials-division
topicId: polynomials
title: Divisão de Polinômios e Teorema do Resto
difficulty: Difícil
estimatedMinutes: 22
order: 3
summary: Divisão euclidiana, teorema do resto e dispositivo de Briot-Ruffini.
status: ready
goals:
  - Executar divisão algébrica
  - Aplicar teorema do resto
  - Relacionar com raízes
prerequisites:
tags:
canonicalIds:
  - ALG.07.05
  - ALG.07.06
  - ALG.07.07
  - ALG.07.08
  - ALG.07.11
---
Para polinômios reais $P,D$ com $D$ não nulo, procuramos $P=DQ+R$ com $R=0$ ou grau de $R$ menor que o de $D$. Dividir o termo líder do dividendo pelo do divisor dá o próximo termo do quociente. Subtraindo o múltiplo correspondente de $D$, o grau cai. O processo termina porque graus não negativos não podem diminuir indefinidamente.

Se duas divisões servissem, teríamos $D(Q_1-Q_2)=R_2-R_1$. Um produto não nulo à esquerda teria grau pelo menos igual ao de $D$, impossível à direita. Portanto o quociente e o resto são únicos.

## Divisão por um fator linear

Divida $P(x)=2x^3-3x+5$ por $x-2$. O primeiro termo do quociente é $2x^2$. Subtraia $2x^2(x-2)$ e restará $4x^2-3x+5$. Subtraia agora $4x(x-2)$ para obter $5x+5$. Por fim, retire $5(x-2)$ e restará $15$.

O dispositivo de Briot-Ruffini abrevia essas subtrações. Escreva os coeficientes $2,0,-3,5$ e baixe o primeiro. Multiplique cada resultado por $2$ e some o próximo coeficiente. Obtemos $2,4,5,15$. Os três primeiros dão $Q(x)=2x^2+4x+5$ e o último é o resto. O sinal positivo da soma surge ao subtrair o termo $-2$ multiplicado pelo coeficiente recém-encontrado.

Ao dividir por $x-r$, o resto é constante. Avaliando $P(x)=(x-r)Q(x)+R$ em $x=r$, vem $R=P(r)$, o teorema do resto. Em particular, $x-r$ divide $P$ se e somente se $P(r)=0$, conhecido como teorema de D’Alembert.

Omitir o zero de $x^2$ na lista faria o dispositivo operar sobre $2x^2-3x+5$. Uma posição vazia também contém informação.

## Fator comum pelo algoritmo de Euclides

Entre os divisores comuns de dois polinômios reais não simultaneamente nulos, escolhemos o de maior grau e ajustamos seu coeficiente líder para $1$. Essa normalização torna único o máximo divisor comum, ou MDC.

Se $P=DQ+R$, todo divisor comum de $P$ e $D$ divide $R=P-DQ$. Pela mesma igualdade, todo divisor de $D$ e $R$ também divide $P$. Assim os pares $(P,D)$ e $(D,R)$ têm os mesmos divisores comuns.

Considere $P=x^3-1$ e $D=x^2-1$. Subtraindo $xD$, obtemos $R=x-1$. Agora $D=(x+1)(x-1)$ deixa resto zero na divisão por $R$. O último resto não nulo foi $x-1$, que já é mônico. É o MDC.

Em geral repetimos as divisões enquanto houver resto não nulo. Os graus dos restos caem estritamente. Ao atingir o par $(G,0)$, todos os divisores comuns são divisores de $G$, e o maior grau possível é o de $G$. Dois divisores desse grau diferem apenas por um fator constante. Colocar o coeficiente líder igual a um elimina essa ambiguidade.

## Um resto de primeiro grau

Ao dividir $P(x)=x^5+2x^2+1$ por $x^2-1$, o resto tem a forma $ux+v$, incluindo a possibilidade de um ou dos dois coeficientes serem nulos. Podemos descobri-lo mesmo sem conhecer o quociente.

Em $x=1$ e $x=-1$ o divisor se anula. Então a identidade da divisão fornece $u+v=P(1)=4$ e $-u+v=P(-1)=2$. Somando, obtemos $2v=6$ e $v=3$. Substituindo na primeira igualdade, $u=1$. Assim o resto é $x+3$.

A conferência exige apenas verificar que $P(x)-(x+3)$ é múltiplo do divisor. De fato, $x^5-x+2x^2-2=x(x^4-1)+2(x^2-1)$ e $x^4-1=(x^2-1)(x^2+1)$.

:::tente
Por que esse procedimento não fornece imediatamente o resto da divisão por $(x-1)^2$?
:::resposta
O divisor tem uma só raiz distinta. Substituir $x=1$ dá apenas $u+v=P(1)$. Repetir a substituição não cria uma segunda equação. A divisão usual continua válida e determina o resto.
:::
