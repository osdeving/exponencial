---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-05
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Raízes racionais
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Como restringir a busca de raízes racionais a uma lista de candidatos.
status: ready
goals:
  - Deduzir as condições de divisibilidade de uma raiz racional
  - Listar e verificar candidatos na forma reduzida
prerequisites:
tags:
  - alg-08-05
canonicalIds:
  - ALG.08.05
---
Seja $P(x)=a_nx^n+\cdots+a_1x+a_0$, de grau $n\ge1$, com coeficientes inteiros e $a_0\ne0$. Se $p/q$ é raiz, escrito em termos primos entre si e com $q>0$, então $p$ divide $a_0$ e $q$ divide $a_n$.

Multiplique $P(p/q)=0$ por $q^n$. Exceto $a_0q^n$, todos os termos contêm $p$. Assim $p$ divide $a_0q^n$. Como nenhum fator primo de $p$ aparece em $q$, todas as suas potências primas devem vir de $a_0$. Olhando a outra ponta, $q$ divide $a_np^n$ e portanto divide $a_n$.

## Um candidato não inteiro

Para $2x^2+x-1$, o numerador deve ser $\pm1$ e o denominador $1$ ou $2$. Testando $1/2$, obtemos $1/2+1/2-1=0$. A fatoração $(2x-1)(x+1)$ fornece ainda a raiz $-1$.

A lista contém candidatos, não garantias. Em $x^2-2$, nenhum dentre $\pm1,\pm2$ funciona. Se $a_0=0$, extraia primeiro o fator $x$ e registre a raiz zero.
