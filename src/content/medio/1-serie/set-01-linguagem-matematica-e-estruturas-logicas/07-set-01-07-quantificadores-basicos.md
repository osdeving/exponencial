---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-07
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Quantificadores básicos
difficulty: Médio
estimatedMinutes: 14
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

## Fazer a escolha uma vez ou a cada pedido

Ana sabe abrir arquivos de texto. Beto sabe abrir arquivos de texto e de imagem. Caio sabe abrir arquivos de imagem e de áudio. Considere apenas esses três formatos e essas três pessoas.

Para cada formato há alguém que sabe abri-lo. Beto pode cuidar do texto e da imagem, Caio do áudio. Já a frase “existe alguém que sabe abrir todos os formatos” é falsa. Para cada candidato conseguimos indicar um formato ausente. O exemplo ajuda a ler a relação $A(p,f)$, “a pessoa $p$ abre o formato $f$”.

$$
\forall f\ \exists p\ A(p,f)
\qquad
\exists p\ \forall f\ A(p,f)
$$

Na primeira escrita a escolha de pessoa pode depender do formato. Na segunda, teríamos de entregar um único nome antes de conhecer o formato. Se a segunda condição valesse, a primeira também valeria, pois poderíamos repetir o mesmo nome em todas as respostas. O exemplo refuta a volta.

## Uma testemunha basta para existir

Afirmar que existe um inteiro cujo quadrado vale 9 pede uma testemunha. O 3 serve. Afirmar que existe **um único** exige também excluir todas as outras. Aqui $-3$ impede a unicidade. Nos naturais, a resposta muda. A fatoração $x^2-9=(x-3)(x+3)$ mostra que só $3$ ou $-3$ poderiam servir, e só o primeiro pertence ao conjunto.

:::tente
Para cada inteiro $a$ existe um único inteiro $b$ tal que $a+b=7$? E existe um único $b$ que sirva simultaneamente para todo $a$?
:::resposta
Escolha $b=7-a$. A substituição prova a existência e subtrair $a$ dos dois lados obriga esse valor, o que prova a unicidade. Um único $b$ para todos não funciona. Com $a=0$ seria necessário $b=7$ e com $a=1$ seria necessário $b=6$.
:::
