---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-07
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Quantificadores básicos
difficulty: Médio
estimatedMinutes: 12
order: 7
summary: Distinguir uma escolha comum de uma escolha que depende da entrada.
status: ready
goals:
  - Distinguir uma escolha comum de uma escolha que depende da entrada
prerequisites:
tags:
  - set-01-07
  - opcional
  - avancado
canonicalIds:
  - SET.01.07
---
# Quantificadores básicos

$\forall$ lê-se “para todo” e $\exists$ lê-se “existe pelo menos um”. A posição de cada escolha limita o que já se sabe ao fazê-la.

Na afirmação $\forall n\in\mathbb Z,\ \exists m\in\mathbb Z,\ m>n$, escolhemos $m$ depois de conhecer $n$. A fórmula $m=n+1$ prova a afirmação inteira.

## Exemplo resolvido

Invertendo a ordem, $\exists m\in\mathbb Z,\ \forall n\in\mathbb Z,\ m>n$ exige um valor fixo. Dado qualquer candidato $m$, basta escolher $n=m$ para obter a contradição $m>m$.

Em um conjunto finito, a resposta também depende da desigualdade. Em $\{1,2,3\}$ há um maior elemento, mas ele não é estritamente maior que ele próprio.
