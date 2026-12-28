---
id: set-01-linguagem-matematica-e-estruturas-logicas-set-01-09
topicId: set-01-linguagem-matematica-e-estruturas-logicas
title: Contraexemplos e verificação de validade
difficulty: Médio
estimatedMinutes: 25
order: 9
summary: Verificar se um exemplo atende à hipótese e contraria a conclusão.
status: ready
goals:
  - Verificar se um exemplo atende à hipótese e contraria a conclusão
prerequisites:
tags:
  - set-01-09
canonicalIds:
  - SET.01.09
---
# Contraexemplos e verificação de validade

Um contraexemplo a “todo $x$ com $P(x)$ satisfaz $Q(x)$” deve satisfazer $P$ e violar $Q$. Uma única entrada basta, pois a afirmação inclui essa entrada.

Testar casos favoráveis prova uma afirmação universal apenas se cobrir todo o domínio ou se um argumento reduzir a questão aos casos testados.

## Exemplo resolvido

Considere a conjectura de que $n^2+n+1$ é primo para todo natural positivo. Para 1 e 2 obtemos 3 e 7. Para 3 obtemos 13. Mas para 4 o resultado é $21=3\cdot7$. A afirmação cai no quarto teste.

Já para a paridade de $n^2+n$ há uma divisão exaustiva. Ou $n$ é par ou seu sucessor é par. O produto $n(n+1)$ é sempre par.

## Testar uma dedução pela tabela

Uma rotina deve devolver zero sempre que a entrada estiver vazia. Ela devolveu zero. Podemos concluir que a entrada estava vazia? Chame de $P$ a afirmação “a entrada estava vazia” e de $Q$ a afirmação “a saída foi zero”. As premissas são $P\Rightarrow Q$ e $Q$. A conclusão proposta é $P$.

| $P$ | $Q$ | $P\Rightarrow Q$ | As duas premissas valem? |
| --- | --- | --- | --- |
| V | V | V | Sim |
| V | F | F | Não |
| F | V | V | Sim |
| F | F | V | Não |

Só a primeira e a terceira linhas precisam de exame. Na terceira a conclusão é falsa. Basta pensar numa rotina que soma uma lista de inteiros. A lista $(3,-3)$ tem soma zero e contém dois elementos. O erro se chama **afirmação do consequente**.

Um argumento é válido quando em toda linha em que as premissas são verdadeiras a conclusão também é. Se em lugar de $Q$ soubéssemos $P$, as premissas $P\Rightarrow Q$ e $P$ deixariam apenas a primeira linha e poderíamos concluir $Q$. Esse raciocínio é o *modus ponens*.

## Condições que um contraexemplo precisa respeitar

Considere a afirmação “se $a$ e $b$ são positivos e $a<b$, então $a^2<b^2$”. Escolher $a=-3$ e $b=2$ inverte a conclusão, mas desrespeita a primeira hipótese. Sob as hipóteses dadas, os fatores de $(b-a)(b+a)$ são ambos positivos. Seu produto é $b^2-a^2$, logo a afirmação é verdadeira.

:::tente
Com a regra da rotina ainda em vigor, a saída foi 5. É possível concluir algo sobre a lista? Localize na tabela a única linha que permite a conclusão.
:::resposta
Agora $Q$ é falsa. Restam a segunda e a quarta linhas. A segunda violaria a regra, por isso só sobra a quarta. A lista não estava vazia. Essa dedução, de $P\Rightarrow Q$ e $\neg Q$ para $\neg P$, é o *modus tollens*.
:::

## Encadear inferências sem perder as hipóteses

Uma rotina processa um arquivo. Sabemos que o arquivo veio do servidor principal ou de uma réplica, talvez de ambos. Se veio do principal, traz assinatura. Se veio da réplica, acompanha um comprovante. A presença de assinatura ou de comprovante aciona uma verificação. Se a verificação detecta um erro, o arquivo é rejeitado.

A primeira pergunta é se podemos garantir a verificação. A segunda é se podemos garantir a aceitação. Tente responder antes de traduzir.

Indique por $P,R$ as duas origens, por $A,C$ a presença de assinatura e de comprovante, por $V$ o acionamento da verificação, por $E$ a detecção de erro e por $J$ a rejeição. As premissas são

$$
\begin{gathered}
P\lor R,\quad P\Rightarrow A,\quad R\Rightarrow C,\\
(A\lor C)\Rightarrow V,\quad E\Rightarrow J.
\end{gathered}
$$

Uma tabela completa teria $2^7=128$ linhas, pois cada letra admite duas escolhas. Podemos obter uma prova bem menor seguindo as alternativas da primeira premissa.

1. Suponha temporariamente $P$. De $P\Rightarrow A$ sai $A$. Quem sabe que $A$ vale também sabe que $A\lor C$ vale. Da quarta premissa vem $V$.
2. Deixe a primeira hipótese temporária de lado e suponha $R$. A terceira premissa dá $C$. Obtemos $A\lor C$ e novamente $V$.
3. Como a primeira premissa exige pelo menos uma das duas origens e ambas levam à mesma conclusão, podemos afirmar $V$ sem escolher a origem.

Essa é uma **prova por casos**. A primeira hipótese temporária só autoriza afirmar $A$ dentro do primeiro caso. A segunda só garante $C$ dentro do segundo. A prova permite transportar $V$ para fora dos dois ramos porque ele foi obtido nos dois.

Para verificar se a aceitação é garantida, procure um caso que satisfaça todas as premissas e ainda assim produza rejeição. Tome um arquivo vindo apenas do principal, assinado e verificado, com erro detectado e rejeitado. As cinco premissas são verdadeiras. Assim, nem sequer a garantia da verificação basta para concluir a aceitação.

:::tente
O arquivo não traz assinatura e sabemos que não foi rejeitado. Quais são as conclusões sobre origem, comprovante, verificação e detecção de erro? Justifique cada uma.
:::resposta
De $P\Rightarrow A$ e $\neg A$ segue $\neg P$ por contraposição. Como $P\lor R$ exige ao menos uma origem, resta $R$. Então $C$ pela terceira premissa, $A\lor C$ pela presença do comprovante e $V$ pela quarta. De $E\Rightarrow J$ e $\neg J$ concluímos $\neg E$. Isso garante que a rotina não detectou erro. Pode haver um erro que ela não soube detectar.
:::

### Trabalhar de trás para a frente

Queremos agora provar, para quaisquer afirmações $P,Q,R,S$, que das três premissas

$$
P\Rightarrow(Q\lor R),\qquad Q\Rightarrow S,\qquad R\Rightarrow S
$$

segue $\neg S\Rightarrow\neg P$. Para provar uma implicação podemos assumir o antecedente até terminar a dedução do consequente. De fato, se o antecedente for falso, a implicação já vale. Só precisamos cuidar do caso em que ele é verdadeiro.

Assuma $\neg S$. A segunda e a terceira premissas dão, por contraposição, $\neg Q$ e $\neg R$. Reunindo-as por “e” e aplicando a lei de De Morgan, obtemos $\neg(Q\lor R)$. Usando a primeira premissa por contraposição, concluímos $\neg P$. Descarte a hipótese temporária. O resultado permanente é $\neg S\Rightarrow\neg P$.

:::tente
Na última prova, retire a premissa $R\Rightarrow S$. A conclusão ainda decorre das duas premissas restantes? Indique uma atribuição de valores lógicos ou apresente uma nova dedução.
:::resposta
Para tornar falsa a conclusão, precisamos de $S$ falsa e $P$ verdadeira. A primeira premissa exige então $Q\lor R$. Escolha $R$ verdadeira e $Q$ falsa. Assim $Q\Rightarrow S$ vale, pois seu antecedente é falso. Todas as premissas restantes foram atendidas e a conclusão falhou. A remoção destruiu a validade da dedução.
:::
