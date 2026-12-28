---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-03
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Variáveis, constantes, parâmetros e incógnitas
difficulty: Médio
estimatedMinutes: 13
order: 3
summary: Distinguir o papel de uma letra pelo que está fixado.
status: ready
goals:
  - Distinguir o papel de uma letra pelo que está fixado
prerequisites:
tags:
  - set-01-03
canonicalIds:
  - SET.01.03
---
# Variáveis, constantes, parâmetros e incógnitas

Uma gráfica cobra 12 reais de preparação e 2 por folha. Em $C(n)=12+2n$, os dois preços são constantes e $n$ é a variável. Ao perguntar quantas folhas custam 50 reais, passamos a procurar uma incógnita.

Na família $C(n)=b+an$, os parâmetros $a,b$ escolhem uma tabela de preços. Cada um fica fixo enquanto se percorrem as linhas dessa tabela.

## Exemplo resolvido

Para o preço inicial, $12+2n=50$ dá $2n=38$ e $n=19$. Para uma segunda gráfica que cobre 3 por folha e 12 de preparação, $3n=38$ não tem solução inteira. O domínio importa até numa conta simples.

Na equação $ax=b$, escrever $x=b/a$ pressupõe $a\ne0$. Quando $a=0$, o valor de $b$ decide entre nenhuma solução e todas as soluções.

## Descobrir os parâmetros a partir de duas medições

Uma gráfica omite a taxa fixa e o preço por página. Sabemos apenas que dez páginas custam 32 reais e vinte e cinco custam 62. Admitindo que a tabela siga a lei $C(n)=b+an$ para todos os pedidos, temos

$$
b+10a=32,\qquad b+25a=62.
$$

A segunda conta cobra quinze páginas a mais e a mesma preparação. Subtraindo o primeiro preço do segundo, obtemos $15a=30$, logo $a=2$. Na primeira conta, $b+20=32$, o que dá $b=12$.

Agora $a$ e $b$ passaram a ser as incógnitas e os dois valores de $n$ foram dados. As letras conservaram o significado físico. Foi a pergunta que mudou.

## O que os dados permitem concluir

Se só tivéssemos o primeiro preço, $a=3$ e $b=2$ também serviriam. Para cada valor escolhido de $a$, a igualdade $b=32-10a$ dá um candidato. Uma nova medição com a mesma quantidade de páginas e o mesmo preço repetiria a informação. Se o preço fosse diferente, ela seria incompatível com uma tabela fixa.

Dois pedidos de tamanhos diferentes determinam o preço por página porque, ao subtrair, o coeficiente de $a$ é a diferença dos tamanhos. Só podemos dividir por essa diferença quando ela é diferente de zero. A previsão para outros pedidos ainda depende da hipótese sobre a tabela. Um desconto a partir de cinquenta páginas mudaria a lei.

:::tente
Na mesma gráfica, mantenha $a$ e $b$ fixos e compare $C(n+1)$ com $C(n)$. O que um preço adicional que varia com $n$ diria sobre o modelo?
:::resposta
De $C(n+1)=b+an+a$ tiramos $C(n)=b+an$ e sobra sempre $a$. Se a diferença entre pedidos consecutivos variar, uma única lei desse tipo não descreverá todos os preços observados.
:::
