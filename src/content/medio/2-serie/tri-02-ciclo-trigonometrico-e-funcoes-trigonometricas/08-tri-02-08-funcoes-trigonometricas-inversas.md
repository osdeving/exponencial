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
## Funções trigonométricas inversas

Não existe uma inversa do seno em toda a reta, pois vários ângulos produzem o mesmo número. Restringimos o seno ao intervalo $[-\pi/2,\pi/2]$, em que a ordenada cresce de $-1$ até $1$. O **arco seno** devolve o único ângulo nesse intervalo com o seno indicado.

Para o arco cosseno usamos $[0,\pi]$, onde a abscissa decresce de $1$ até $-1$. Para o arco tangente usamos $(-\pi/2,\pi/2)$, cujas inclinações cobrem todos os reais uma única vez. Os extremos ficam fora porque a tangente não existe ali.

### O caminho de volta

Calcule $\arcsin(\sin(5\pi/6))$. O seno interno é $1/2$. O ângulo em $[-\pi/2,\pi/2]$ com esse valor é $\pi/6$. Portanto o resultado é $\pi/6$, embora a entrada original tenha sido $5\pi/6$.

O arco seno devolve um ângulo. Já $1/\sin x$ é o recíproco de um número e sequer existe em $x=0$.
