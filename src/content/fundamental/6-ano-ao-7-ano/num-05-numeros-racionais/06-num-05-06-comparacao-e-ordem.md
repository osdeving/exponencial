---
id: num-05-numeros-racionais-num-05-06
topicId: num-05-numeros-racionais
title: Comparação e ordem
difficulty: Médio
estimatedMinutes: 16
order: 6
summary: Comparar frações respeitando o sinal dos denominadores.
status: ready
goals:
  - Comparar frações respeitando o sinal dos denominadores
prerequisites:
tags:
  - num-05-06
canonicalIds:
  - NUM.05.06
---
# Comparação e ordem

Dois alunos acertaram $7$ de $8$ questões e $8$ de $10$ questões, respectivamente. O segundo acertou mais questões. Para comparar o **aproveitamento**, porém, cada prova inteira vale uma unidade. Uma questão da primeira prova representa uma parcela maior dessa unidade.

Uma maneira de decidir é comparar quanto faltou para cada aluno completar a prova. Ao primeiro faltou $1/8$. Ao segundo, $2/10=1/5$. Cortando uma mesma unidade em oito pedaços iguais, cada pedaço é menor do que se a cortássemos em cinco. Assim, o primeiro perdeu a parcela menor e obteve a maior taxa de acerto.

## A unidade de comparação

Na reta numérica, o maior número é o que fica mais à direita. Quando os denominadores são iguais e positivos, avançar uma unidade no numerador significa dar um passo de tamanho positivo. Basta então comparar numeradores.

Para aproveitar essa ideia no exemplo inicial, podemos medir as provas em quadragésimos. Cada oitavo contém cinco quadragésimos e cada décimo contém quatro. Logo

$$
\frac78=\frac{35}{40}>\frac{32}{40}=\frac8{10}.
$$

Ainda ganhamos uma informação. A vantagem foi de $3/40$ da prova, isto é, $7{,}5$ pontos percentuais.

:::tente
Sem fazer a divisão decimal, decida entre $19/20$ e $24/25$. Qual das duas está mais perto de $1$? De quanto é a vantagem?
:::resposta
Faltam, respectivamente, $1/20$ e $1/25$. A segunda está mais perto. Em centésimos as faltas são $5/100$ e $4/100$. A vantagem é de um centésimo.
:::

## De onde vêm os produtos cruzados

Escreva $a/b$ e $c/d$ com $b,d>0$. O produto $bd$ é múltiplo de ambos os denominadores. Mesmo quando existe um denominador comum menor, esse produto serve.

$$
\frac ab-\frac cd=\frac{ad-bc}{bd}.
$$

A diferença é positiva, nula ou negativa conforme o sinal de $ad-bc$, pois dividir por $bd>0$ preserva o sinal. Assim $a/b<c/d$ exatamente quando $ad<bc$. Se os produtos forem iguais, as frações representam o mesmo ponto.

Para comparar $-5/7$ e $-7/10$ obtemos $-50$ e $-49$. O primeiro fica à esquerda do segundo. Em septuagésimos são vizinhos, portanto a distância é $1/70$.

## O perigo de esquecer o sinal

Aplique o teste sem cuidar dos sinais a $1/(-2)$ e $1/3$. Os produtos saem $3$ e $-2$. Seguir a ordem deles daria a um número negativo um valor maior do que a um positivo. O denominador comum obtido dessa vez é $-6$. Dividir a diferença dos produtos por ele inverte o sinal.

Por isso convém passar o sinal de menos ao numerador logo no início. Multiplicando os dois termos da primeira fração por $-1$, obtemos $-1/2$. Os produtos agora são $-3$ e $2$, na ordem correta.

:::tente
Para que inteiros $n$ se tem $2/7<n/14<1/2$? Como muda a resposta se as duas desigualdades admitirem igualdade?
:::resposta
Em quatorze avos, os extremos são $4/14$ e $7/14$. Logo $4<n<7$, o que dá $5$ e $6$. Com as igualdades permitidas entram também $4$ e $7$. O conjunto de respostas só fica finito porque exigimos $n$ inteiro.
:::
