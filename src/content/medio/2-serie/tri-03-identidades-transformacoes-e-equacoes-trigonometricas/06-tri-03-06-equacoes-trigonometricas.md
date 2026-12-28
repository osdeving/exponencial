---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-06
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Equações trigonométricas
difficulty: Médio
estimatedMinutes: 15
order: 6
summary: Encontrar todas as soluções de uma equação trigonométrica e filtrar por intervalo.
status: ready
goals:
  - Encontrar todas as soluções de uma equação trigonométrica e filtrar por intervalo
prerequisites:
tags:
  - tri-03-06
canonicalIds:
  - TRI.03.06
---
## Encontrar todas as direções possíveis

Considere uma roda de raio 1 centrada na origem. Pede-se um ponto cuja altura seja $1/2$. Um deles corresponde a $30^\circ$, mas outro ponto, à esquerda do eixo vertical, está à mesma altura. Refletindo a primeira posição nesse eixo chegamos a $180^\circ-30^\circ=150^\circ$. As demais maneiras de atingir essa altura dão voltas inteiras antes ou depois de alcançar uma dessas posições.

Resolver $\sin t=c$ equivale a cortar o círculo unitário pela horizontal de altura $c$. Fora de $[-1,1]$ não há encontro. Para $\alpha=\arcsin c$, as soluções são $t=\alpha+2k\pi$ ou $t=\pi-\alpha+2k\pi$, com $k$ inteiro. Nos extremos $c=\pm1$, as famílias coincidem.

Para $\cos t=c$, a reflexão horizontal dá $t=\pm\arccos c+2k\pi$. Para $\tan t=c$, uma inclinação se repete a cada meia-volta e $t=\arctan c+k\pi$.

### Duas voltas no argumento

Resolva $\sin(2x)=1/2$ com $0\le x<2\pi$. O argumento $2x$ percorre $[0,4\pi)$. Seus valores possíveis são $\pi/6,5\pi/6,13\pi/6,17\pi/6$. Divida cada um por dois. Obtemos $x=\pi/12,5\pi/12,13\pi/12,17\pi/12$.

Não divida uma equação por $\sin x$ sem separar o caso em que ele é zero. Na igualdade $\sin x\cos x=\sin x$, por exemplo, essa divisão perderia $x=\pi$.

### Uma etapa algébrica antes da leitura do círculo

Para resolver $2\cos^2x-\cos x=0$ em $[0,2\pi)$, trate $\cos x$ como um único número repetido em dois termos. Coloque-o em evidência.

$$
\cos x\,(2\cos x-1)=0.
$$

O produto de dois números reais só é zero se pelo menos um deles for zero. O primeiro fator pede os dois pontos do eixo vertical, com ângulos $\pi/2$ e $3\pi/2$. Para o segundo, de $2\cos x=1$ resulta $\cos x=1/2$. A vertical de abscissa $1/2$ corta o círculo nas direções $\pi/3$ e $5\pi/3$. Há quatro soluções.

A substituição na expressão original é simples. Quando o cosseno vale zero, os dois termos se anulam. Quando vale $1/2$, temos $2(1/2)^2-1/2=0$. A conferência mostra que as candidatas funcionam. O que garante que nenhuma ficou de fora foi a divisão em dois casos pelo produto nulo, seguida da leitura de todos os pontos do círculo em cada caso.

:::tente
Resolva $2\cos^2 x=1$ em $0\le x<2\pi$. O que se perderia ao tirar a raiz positiva dos dois lados sem o módulo?
:::resposta
Temos $|\cos x|=\sqrt2/2$. Para o sinal positivo obtemos $\pi/4$ e $7\pi/4$. Para o negativo, $3\pi/4$ e $5\pi/4$. Ignorar o módulo eliminaria estas duas últimas soluções.
:::

## Soluções aproximadas pelo gráfico e por bisseção

Uma calculadora gráfica pode localizar encontros entre duas curvas mesmo quando não sabemos isolar a incógnita. Considere $\cos x=x$. Escolha **radianos**, trace $y_1=\cos x$ e $y_2=x$ e ajuste a janela para $-1\le x\le1$. Essa janela cobre todos os candidatos, pois a imagem do cosseno está entre $-1$ e 1. A interseção aparece um pouco antes de $0{,}75$.

Para conferir a leitura, calcule a diferença $f(x)=\cos x-x$. No intervalo $[-1,0]$ o cosseno é positivo e $x\le0$, logo não há solução. De 0 a 1, o cosseno decresce enquanto $x$ cresce. Assim, a diferença é estritamente decrescente e pode zerar no máximo uma vez.

| $x$ em radianos | $\cos x-x$, aproximadamente |
| --- | --- |
| 0 | 1 |
| 1 | $-0{,}459698$ |
| $0{,}5$ | $0{,}377583$ |
| $0{,}75$ | $-0{,}018311$ |
| $0{,}625$ | $0{,}185963$ |
| $0{,}6875$ | $0{,}085335$ |

A curva é contínua. Por isso, se passa de valores positivos a negativos, precisa passar pelo zero. Essa propriedade será demonstrada na aula de continuidade. Em cada linha nova, teste o meio do último intervalo e conserve a metade cujas pontas têm sinais contrários. Se o valor for exatamente zero, o trabalho termina.

Ao continuar o estreitamento ou consultar a tabela da calculadora perto do encontro, obtemos $f(0{,}73908)\approx0{,}00000859$ e $f(0{,}73909)\approx-0{,}00000815$. A solução, portanto, vale $0{,}7391$ radiano com quatro casas decimais. Para separar sinais tão próximos, mantenha casas suficientes na tela. Um zero arredondado não garante igualdade exata.

:::tente
Partindo de $[0,1]$, qual o menor número de bisseções completas que garante erro abaixo de $0{,}001$ ao usar o ponto médio do intervalo final, somente pelo comprimento?
:::resposta
Após $n$ bisseções, a largura é $1/2^n$ e a maior distância do meio às pontas é $1/2^{n+1}$. Com oito bisseções ainda temos $1/512>0{,}001$. Com nove, $1/1024<0{,}001$. Portanto nove bastam para essa garantia.
:::

## Encontrar todos os ramos e distinguir um salto

Em $\tan x=2$ para $0\le x<2\pi$, trace a tangente e a horizontal de altura 2. Separe a busca nas verticais $\pi/2$ e $3\pi/2$. O primeiro encontro fica entre $1{,}1071$ e $1{,}1072$, onde $\tan x-2$ passa de aproximadamente $-0{,}000244$ para $0{,}000256$. A raiz é $\arctan 2\approx1{,}107149$. A seguinte vem uma meia-volta depois, em $\arctan 2+\pi\approx4{,}248741$. Como cada ramo cresce e os demais trechos têm tangente negativa, são as duas soluções.

Um programa que procurasse apenas trocas de sinal também marcaria a vizinhança de $\pi/2$. A diferença é positiva logo antes e negativa logo depois dessa vertical. O trecho é interrompido, portanto não se pode usar a bisseção atravessando a assíntota. Há ainda o erro contrário. Em $1-\cos x=0$ a curva toca o eixo sem mudar de sinal. Os zeros estão nos máximos do cosseno, em $x=2k\pi$.

:::tente
Mude a calculadora para graus. Resolva $\cos x=0{,}37$ em $0^\circ\le x<360^\circ$, com precisão de um décimo de grau. Como conferir a segunda resposta sem confiar no desenho?
:::resposta
O arco cosseno produz $68{,}284\ldots^\circ$. A reflexão no eixo horizontal conserva o cosseno. A segunda direção é $360^\circ-68{,}284\ldots^\circ=291{,}715\ldots^\circ$. Arredondando apenas no fim, obtemos $68{,}3^\circ$ e $291{,}7^\circ$. Uma reta vertical de abscissa $0{,}37$ encontra o círculo nesses dois pontos.
:::
