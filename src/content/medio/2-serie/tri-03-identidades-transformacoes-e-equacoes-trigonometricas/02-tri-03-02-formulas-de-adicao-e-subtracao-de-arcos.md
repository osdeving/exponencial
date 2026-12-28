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
## Duas rotações sucessivas

Conhecemos o seno e o cosseno de $45^\circ$ e de $30^\circ$. Para chegar a $75^\circ$ podemos começar com um raio horizontal, girá-lo $30^\circ$ e depois mais $45^\circ$. O segundo giro muda a direção em que medimos cada uma das duas projeções do primeiro.

Imagine dois passos consecutivos de um caminho. O primeiro é horizontal, o outro vertical. Se todo o caminho gira sem se deformar, cada passo mantém o comprimento e gira pelo mesmo ângulo. O ponto de chegada é obtido somando os deslocamentos girados. Usaremos esse fato com os passos que levam ao ponto do círculo de ângulo $b$.

Um giro de ângulo $a$ leva a direção horizontal unitária a $(\cos a,\sin a)$. A direção vertical, um quarto de volta adiante, vai a $(-\sin a,\cos a)$.

O ponto de ângulo $b$ tem deslocamento horizontal $\cos b$ e vertical $\sin b$. Girar esses dois deslocamentos e reuni-los conduz ao ponto de ângulo $a+b$. Somando as componentes, obtemos

$\cos(a+b)=\cos a\cos b-\sin a\sin b$

$\sin(a+b)=\sin a\cos b+\cos a\sin b$.

Para a diferença, troque $b$ por $-b$. O seno de $b$ troca de sinal e o cosseno permanece. Dividir a segunda igualdade pela primeira e simplificar por $\cos a\cos b$ dá $\tan(a+b)=(\tan a+\tan b)/(1-\tan a\tan b)$ sempre que as três tangentes existem.

### Um valor exato para 15 graus

Decomponha $15^\circ=45^\circ-30^\circ$. O seno é $(\sqrt2/2)(\sqrt3/2)-(\sqrt2/2)(1/2)$. Reunindo sobre o mesmo denominador, obtemos $(\sqrt6-\sqrt2)/4$.

O seno não distribui sobre a soma. Em $30^\circ+30^\circ$, a soma dos senos é $1$, mas o seno de $60^\circ$ é $\sqrt3/2$.

### Reconstituir uma das fórmulas

A projeção vertical do primeiro passo girado é $\cos b\sin a$. A do segundo é $\sin b\cos a$. Para $a=45^\circ$ e $b=30^\circ$, a soma resulta em

$$
\sin75^\circ
=\frac{\sqrt3}{2}\frac{\sqrt2}{2}
 +\frac12\frac{\sqrt2}{2}
=\frac{\sqrt6+\sqrt2}{4}.
$$

Compare com o seno de $15^\circ$. Somente a segunda parcela mudou de sinal. Isso ocorre porque trocar $b$ por $-b$ inverte a componente vertical do caminho original e conserva a horizontal.

:::tente
O que ocorre na fórmula da tangente da soma quando $a=b=45^\circ$?
:::resposta
O denominador torna-se $1-1\cdot1=0$. As tangentes individuais existem, mas a soma dos ângulos vale $90^\circ$, direção vertical que não admite tangente.
:::
