---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-08
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Funções trigonométricas inversas
difficulty: Médio
estimatedMinutes: 15
order: 8
summary: Distinguir o valor principal de uma função inversa das demais soluções.
status: ready
goals:
  - Distinguir o valor principal de uma função inversa das demais soluções
prerequisites:
tags:
  - tri-02-08
  - intermediario
  - avancado
canonicalIds:
  - TRI.02.08
---
## Recuperar o ângulo a partir de uma medida

Uma diagonal avança 4 unidades na horizontal e sobe 3. A hipotenusa mede 5, portanto o seno do ângulo de subida é $3/5$. Precisamos recuperar o ângulo. Se ele é agudo, podemos olhar apenas o arco do primeiro quadrante, onde a altura aumenta continuamente de 0 até 1. Nesse arco há uma única resposta. No círculo completo há também um ponto com a mesma altura à esquerda da origem.

Não existe uma inversa do seno em toda a reta, pois vários ângulos produzem o mesmo número. Restringimos o seno ao intervalo $[-\pi/2,\pi/2]$, em que a ordenada cresce de $-1$ até $1$. O **arco seno** devolve o único ângulo nesse intervalo com o seno indicado.

Para o arco cosseno usamos $[0,\pi]$, onde a abscissa decresce de $1$ até $-1$. Para o arco tangente usamos $(-\pi/2,\pi/2)$, cujas inclinações cobrem todos os reais uma única vez. Os extremos ficam fora porque a tangente não existe ali.

### O caminho de volta

Calcule $\arcsin(\sin(5\pi/6))$. O seno interno é $1/2$. O ângulo em $[-\pi/2,\pi/2]$ com esse valor é $\pi/6$. Portanto o resultado é $\pi/6$, embora a entrada original tenha sido $5\pi/6$.

O arco seno devolve um ângulo. Já $1/\sin x$ é o recíproco de um número e sequer existe em $x=0$.

Na calculadora, $\arcsin(3/5)$ dá aproximadamente $36{,}87^\circ$ no modo de graus e $0{,}6435$ no modo de radianos. Os números representam a mesma direção. A conversão de radianos para graus multiplica por $180/\pi$, pois uma meia-volta mede $\pi$ radianos.

### As duas ordens de composição

A igualdade $\sin(\arcsin u)=u$ é válida para todo $u\in[-1,1]$. A função interna seleciona exatamente um ângulo cuja ordenada é $u$. Já $\arcsin(\sin t)=t$ exige que $t$ esteja no intervalo escolhido para a saída do arco seno. Fora dele, a composição devolve outro representante com a mesma ordenada.

No caso da diagonal, suponha que se peça o cosseno do ângulo dado por $\arcsin(3/5)$. Podemos evitar o arredondamento que ocorreria ao calcular o ângulo em graus. A identidade fundamental dá $\cos^2 t=1-9/25=16/25$. O ramo do arco seno fica na metade direita do círculo. Assim o cosseno procurado vale $4/5$.

:::tente
Compare $\arctan(\tan(3\pi/4))$ com $3\pi/4$.
:::resposta
A tangente vale $-1$. Entre $-\pi/2$ e $\pi/2$, a reta de inclinação $-1$ determina o ângulo $-\pi/4$. Os dois ângulos diferem de meia-volta e têm a mesma tangente.
:::
