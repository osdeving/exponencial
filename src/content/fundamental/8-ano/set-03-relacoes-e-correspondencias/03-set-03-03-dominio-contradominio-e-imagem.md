---
id: set-03-relacoes-e-correspondencias-set-03-03
topicId: set-03-relacoes-e-correspondencias
title: Domínio, contradomínio e imagem
difficulty: Médio
estimatedMinutes: 12
order: 3
summary: Distinguir os valores de saída admitidos dos efetivamente atingidos.
status: ready
goals:
  - Distinguir os valores de saída admitidos dos efetivamente atingidos
prerequisites:
tags:
  - set-03-03
  - ponte
canonicalIds:
  - SET.03.03
---
# Domínio, contradomínio e imagem

Uma função $f:A\to B$ atribui a cada entrada do domínio $A$ exatamente uma saída no contradomínio $B$. A imagem $f(A)$ é o conjunto das saídas obtidas. Necessariamente $f(A)\subseteq B$.

A função é sobrejetora se essa inclusão é igualdade e injetora se entradas distintas sempre têm saídas distintas.

## Exemplo resolvido

Para $f:\{-2,-1,0,1,2\}\to\{0,1,2,3,4\}$ com $f(x)=x^2$, obtemos na ordem $4,1,0,1,4$. A imagem é $\{0,1,4\}$. O 3 é saída admitida, mas nunca produzida.

Restringir o contradomínio à imagem torna a função sobrejetora. Continuam, porém, as coincidências de $-2$ com 2 e de $-1$ com 1.
