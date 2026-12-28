---
id: age-05-vetores-age-05-03
topicId: age-05-vetores
title: Módulo, direção e sentido
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Comparar módulo, direção e sentido de dois vetores não nulos.
status: ready
goals:
  - Comparar módulo, direção e sentido de dois vetores não nulos
prerequisites:
tags:
  - age-05-03
canonicalIds:
  - AGE.05.03
---
## Módulo, direção e sentido

O módulo é o comprimento da seta. A direção é a da reta que a contém, considerada também em todas as suas paralelas. O sentido distingue as duas orientações possíveis nessa direção.

Para $v=(a,b)$, Pitágoras fornece $\lVert v\rVert=\sqrt{a^2+b^2}$. Para obter uma seta unitária na mesma direção e sentido, divida cada componente pelo módulo. O quadrado do novo comprimento vale $(a^2+b^2)/(a^2+b^2)=1$.

### Mesma direção, sentidos opostos

Tome $v=(3,-4)$ e $w=(-6,8)$. O módulo de $v$ é $5$. Como $w=-2v$, seu módulo é $10$ e o sentido se inverte. O vetor unitário de mesmo sentido de $v$ é $(3/5,-4/5)$.

O vetor nulo não tem direção ou sentido definidos. Tentar normalizá-lo exigiria dividir por zero.

### O ângulo de uma direção orientada

Uma seta começa na origem e termina em $(-3,3)$. As duas componentes têm o mesmo valor absoluto. O triângulo retângulo formado com a horizontal tem catetos iguais, portanto seus ângulos agudos medem $45^\circ$. A seta aponta para a esquerda e para cima. Medindo a partir do semieixo positivo de $x$ no sentido anti-horário, encontramos $180^\circ-45^\circ=135^\circ$.

A seta $(3,-3)$ também tem razão entre componentes igual a $-1$. No entanto, aponta para a direita e para baixo. Seu ângulo no intervalo de $0^\circ$ a menos de $360^\circ$ é $315^\circ$. A tangente sozinha, aqui $-1$, não distingue as duas orientações. Os sinais das componentes permitem escolher o quadrante correto.

Podemos reconstruir um vetor de módulo $L>0$ quando conhecemos o ângulo $\theta$ medido nessa convenção. No círculo de raio $1$, o ponto correspondente ao ângulo tem coordenadas $(\cos\theta,\sin\theta)$. Ampliar o raio até $L$ multiplica ambas as coordenadas por $L$. Assim, as componentes são $L\cos\theta$ e $L\sin\theta$. A fórmula inclui os casos verticais, nos quais a divisão pela componente horizontal seria impossível.

:::tente
Um vetor de módulo $6$ forma ângulo de $120^\circ$ com o semieixo positivo de $x$, no sentido anti-horário. Quais são as componentes?
:::resposta
O cosseno vale $-1/2$ e o seno, $\sqrt3/2$. O par é $(-3,3\sqrt3)$. Seu módulo é $\sqrt{9+27}=6$, com os sinais esperados no segundo quadrante.
:::
