---
id: trigonometry-angles
topicId: trigonometry
title: Ângulos Notáveis
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Organiza senos e cossenos de 30°, 45° e 60°.
status: ready
goals:
  - Deduzir valores exatos por dois desenhos
  - Relacionar seno e cosseno de ângulos complementares
prerequisites:
tags:
canonicalIds:
  - TRI.01.03
---
## Dois desenhos para obter os valores exatos

Divida um quadrado de lado 1 por uma diagonal. Cada triângulo é retângulo e tem dois catetos iguais. Seus dois ângulos agudos são iguais e somam $90^\circ$, portanto cada um mede $45^\circ$. A hipotenusa mede $\sqrt{1^2+1^2}=\sqrt2$.

Assim, $\sin45^\circ=\cos45^\circ=1/\sqrt2$. Para escrever a mesma fração com denominador inteiro, multiplique por $\sqrt2/\sqrt2$. O resultado é $\sqrt2/2$. A tangente vale $1/1=1$.

### A metade de um triângulo equilátero

Desenhe agora um equilátero de lado 2. Seus três ângulos iguais somam $180^\circ$, logo cada um mede $60^\circ$. Ligue um vértice ao meio do lado oposto. Os dois triângulos menores têm os três lados correspondentes iguais. Por congruência, a linha traçada divide o ângulo do vértice ao meio e encontra a base perpendicularmente.

Cada metade tem hipotenusa 2, cateto menor 1 e outro cateto de medida $\sqrt{2^2-1^2}=\sqrt3$. O cateto de medida 1 fica em frente ao ângulo de $30^\circ$. Assim $\sin30^\circ=1/2$. Observe o mesmo cateto a partir do ângulo de $60^\circ$. Ele agora é adjacente, de modo que $\cos60^\circ=1/2$.

| Ângulo | Seno | Cosseno | Tangente |
| --- | --- | --- | --- |
| $30^\circ$ | $1/2$ | $\sqrt3/2$ | $\sqrt3/3$ |
| $45^\circ$ | $\sqrt2/2$ | $\sqrt2/2$ | $1$ |
| $60^\circ$ | $\sqrt3/2$ | $1/2$ | $\sqrt3$ |

### Uma projeção

Uma barra de 12 cm forma $60^\circ$ com a horizontal. A projeção horizontal é o cateto adjacente. Dividindo-o pelo comprimento da barra, obtemos o cosseno de $60^\circ$. Logo a projeção mede $12\cdot(1/2)=6$ cm. A subida é maior, pois mede $12\cdot\sqrt3/2=6\sqrt3$ cm.

Somar dois ângulos de $30^\circ$ produz $60^\circ$. Somar seus senos daria $1$, valor diferente de $\sqrt3/2$. O seno de uma soma não se obtém somando os senos.

### Reconstruir um ângulo a partir dos lados

Em um triângulo retângulo os catetos medem $5$ e $5\sqrt3$. Procure o ângulo oposto ao **menor** cateto. Dividir o comprimento desse cateto pelo do adjacente dá

$$
\tan t=\frac{5}{5\sqrt3}=\frac1{\sqrt3}=\frac{\sqrt3}{3}.
$$

A tabela indica $30^\circ$. Uma conferência que dispensa a tabela consiste em calcular a hipotenusa. Seu quadrado é $25+75=100$, logo a hipotenusa mede 10. Se refletirmos o triângulo em torno do cateto maior, os dois catetos menores alinhados somam 10 e as duas hipotenusas medem 10. Aparece o equilátero da construção anterior, agora cinco vezes maior. O ângulo procurado é a metade de um dos seus ângulos.

Se o enunciado pedisse o ângulo oposto ao **maior** cateto, a divisão se inverteria e teríamos $\sqrt3$. O resultado de $60^\circ$ também se obtém subtraindo $30^\circ$ de $90^\circ$. Esse é um modo de recuperar duas linhas da tabela a partir de um único desenho.

:::tente
Um triângulo retângulo de hipotenusa 8 cm tem um ângulo de $30^\circ$. Calcule os catetos e confira o resultado sem usar trigonometria.
:::resposta
O oposto mede $8\sin30^\circ=4$ cm e o adjacente mede $8\cos30^\circ=4\sqrt3$ cm. Pelo teorema de Pitágoras, $4^2+(4\sqrt3)^2=16+48=64=8^2$.
:::
