---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-02
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Equações irracionais
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Condições para elevar os dois membros de uma equação ao quadrado.
status: ready
goals:
  - Registrar as restrições de sinal antes de elevar ao quadrado
  - Eliminar candidatos que falham na equação inicial
prerequisites:
tags:
  - alg-08-02
canonicalIds:
  - ALG.08.02
---
A equação $\sqrt{A(x)}=B(x)$ exige, além da existência das expressões, $B(x)\ge0$. Cumprida essa condição, ela equivale a $A(x)=B(x)^2$. A volta se justifica por $\sqrt{B(x)^2}=|B(x)|=B(x)$.

Sem o controle do sinal, o quadrado pode apagar uma diferença. Por exemplo, $2^2=(-2)^2$ embora $2\ne-2$.

## Uma raiz aparente

Resolva $\sqrt{x+2}=x$. O lado direito exige $x\ge0$. Elevando ao quadrado obtemos $x+2=x^2$, ou $(x-2)(x+1)=0$. Dos candidatos $2$ e $-1$, o segundo está fora da condição. O primeiro confere, pois $\sqrt4=2$.

Com mais de um radical, isole um por vez e registre as condições de sinal antes de cada elevação ao quadrado. A substituição final deve ser feita na equação original.
