---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-08
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Negação de enunciados
difficulty: Médio
estimatedMinutes: 12
order: 8
summary: Negar uma afirmação preservando as fronteiras do domínio.
status: ready
goals:
  - Negar uma afirmação preservando as fronteiras do domínio
prerequisites:
tags:
  - set-01-08
  - opcional
  - avancado
canonicalIds:
  - SET.01.08
---
# Negação de enunciados

Dizer que nem todos passaram significa que pelo menos um não passou. Por isso $\neg\forall x\,P(x)$ equivale a $\exists x\,\neg P(x)$. Dizer que nenhum passou significa que todos falharam, de modo que $\neg\exists x\,P(x)$ equivale a $\forall x\,\neg P(x)$.

Para negar uma conjunção, basta uma falha. Para negar uma disjunção, ambas as alternativas precisam falhar.

## Exemplo resolvido

A frase “todo valor registrado está entre 2 e 8, inclusive” falha se existe um registro $x$ com $x<2$ ou $x>8$. Os valores 2 e 8 satisfazem a frase original, por isso ficam de fora da negação.

Trocar “todo” por “nenhum” é excessivo. A lista $(2,10)$ já invalida a frase, embora contenha um dado no intervalo.
