---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-05
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Funções seno, cosseno e tangente
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Interpretar a tangente como inclinação e relacioná-la ao seno e ao cosseno.
status: ready
goals:
  - Interpretar a tangente como inclinação e relacioná-la ao seno e ao cosseno
prerequisites:
tags:
  - tri-02-05
canonicalIds:
  - TRI.02.05
---
## A sombra de um ponto que gira

Imagine um pino preso à borda de uma roda de raio 1. Antes de girar, o pino está à direita do centro, na altura do eixo. Acompanhe apenas a altura do pino em relação ao centro enquanto a roda dá uma volta no sentido positivo. Ela começa em zero, sobe até 1, desce até $-1$ e retorna a zero. Se acompanhássemos a posição horizontal, a leitura começaria em 1.

Cada ângulo de giro corresponde a uma altura bem determinada. Isso permite tratar o seno como uma função do ângulo. A mesma construção dá a função cosseno ao acompanhar a posição horizontal. Para a terceira razão, pense na inclinação de um raio prolongado.

O número real $t$ determina um ponto $(\cos t,\sin t)$ no círculo unitário. A inclinação da reta que liga o centro ao ponto é a razão entre variação vertical e horizontal. Logo $\tan t=\sin t/\cos t$ quando $\cos t\ne0$.

Prolongue essa reta até $x=1$. Sua ordenada ali vale $\tan t$, pois a variação horizontal é uma unidade. Embora seno e cosseno fiquem entre $-1$ e $1$, a ordenada do prolongamento pode ser tão grande quanto se queira.

### Do ponto à inclinação

Se o ponto é $(-3/5,4/5)$, temos $\cos t=-3/5$ e $\sin t=4/5$. A divisão dá $\tan t=(4/5)(-5/3)=-4/3$. O valor negativo indica uma reta que desce da esquerda para a direita.

Quando a reta é vertical, ela não encontra a linha $x=1$. A tangente é indefinida nesses ângulos.

### Uma reta, dois pontos

Para estudar a reta de inclinação 2, escreva $y=2x$. As interseções com o círculo unitário satisfazem $x^2+(2x)^2=1$. Como $5x^2=1$, há dois valores possíveis de $x$ e, para cada um, a equação da reta fornece o respectivo $y$. Os pontos são

$$
\left(\frac1{\sqrt5},\frac2{\sqrt5}\right)
\quad\text{e}\quad
\left(-\frac1{\sqrt5},-\frac2{\sqrt5}\right).
$$

Dividindo a segunda coordenada pela primeira, obtemos 2 nas duas vezes. Uma rotação de meia-volta muda ambos os sinais e, por isso, preserva a inclinação.

:::tente
Em qual quadrante pode estar um ponto de tangente negativa e seno negativo?
:::resposta
O seno negativo indica a metade inferior. Se o quociente da ordenada pela abscissa é negativo, a abscissa tem de ser positiva. O ponto está no quarto quadrante.
:::
