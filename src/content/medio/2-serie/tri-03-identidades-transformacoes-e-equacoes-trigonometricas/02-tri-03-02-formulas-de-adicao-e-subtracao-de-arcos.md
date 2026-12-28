---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-02
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Fórmulas de adição e subtração de arcos
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Deduzir o seno e o cosseno da soma pela rotação de dois eixos.
status: ready
goals:
  - Deduzir o seno e o cosseno da soma pela rotação de dois eixos
prerequisites:
tags:
  - tri-03-02
canonicalIds:
  - TRI.03.02
---
## Fórmulas de adição e subtração de arcos

Um giro de ângulo $a$ leva a direção horizontal unitária a $(\cos a,\sin a)$. A direção vertical, um quarto de volta adiante, vai a $(-\sin a,\cos a)$.

O ponto de ângulo $b$ tem deslocamento horizontal $\cos b$ e vertical $\sin b$. Girar esses dois deslocamentos e reuni-los conduz ao ponto de ângulo $a+b$. Somando as componentes, obtemos

$\cos(a+b)=\cos a\cos b-\sin a\sin b$

$\sin(a+b)=\sin a\cos b+\cos a\sin b$.

Para a diferença, troque $b$ por $-b$. O seno de $b$ troca de sinal e o cosseno permanece. Dividir a segunda igualdade pela primeira e simplificar por $\cos a\cos b$ dá $\tan(a+b)=(\tan a+\tan b)/(1-\tan a\tan b)$ sempre que as três tangentes existem.

### Um valor exato para 15 graus

Decomponha $15^\circ=45^\circ-30^\circ$. O seno é $(\sqrt2/2)(\sqrt3/2)-(\sqrt2/2)(1/2)$. Reunindo sobre o mesmo denominador, obtemos $(\sqrt6-\sqrt2)/4$.

O seno não distribui sobre a soma. Em $30^\circ+30^\circ$, a soma dos senos é $1$, mas o seno de $60^\circ$ é $\sqrt3/2$.
