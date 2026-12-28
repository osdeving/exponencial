---
id: fundamentos-aritmetica-02
topicId: fundamentos-aritmetica
title: As leis da soma e da multiplicação
difficulty: Médio
estimatedMinutes: 30
order: 2
summary: Propriedades das operações em ℕ
status: ready
goals:
  - Propriedades da adição
  - Relação de ordem em ℕ
  - Multiplicação e distributividade
prerequisites:
  - fundamentos-aritmetica-01
tags:
  - aritmética
  - investigação
canonicalIds:
  - NUM.02.01
  - NUM.02.03
  - NUM.02.07
  - NUM.01.03
---
## Propriedades da adição

Pela definição de adição, sabemos que $8+2$ é o sucessor do sucessor de 8. Para calcular $2+8$, a mesma definição manda tomar oito vezes o sucessor, a partir de 2. A igualdade dos resultados, tão familiar a quem efetua a conta, constitui um fato a demonstrar.

Recordemos as igualdades que definem a soma.

$$
a+0=a,\qquad a+S(b)=S(a+b).
$$

Ambas dizem respeito à segunda parcela. Antes de permutarmos as parcelas, convém estabelecer duas igualdades análogas, relativas à primeira.

**Lema.** Quaisquer que sejam os naturais $a,b$, tem-se

$$
0+b=b,\qquad S(a)+b=S(a+b).
$$

*Demonstração.* Para $b=0$, a primeira igualdade se reduz a $0+0=0$. Admitindo $0+b=b$, vem $0+S(b)=S(0+b)=S(b)$. Fica provada, por indução, a primeira parte do lema.

Quanto à segunda, fixemos $a$. Para $b=0$, ambos os membros valem $S(a)$. Supondo $S(a)+b=S(a+b)$, obtemos, sucessivamente,

$$
\begin{aligned}
S(a)+S(b)&=S(S(a)+b)\\
&=S(S(a+b))\\
&=S(a+S(b)).
\end{aligned}
$$

A primeira e a última igualdades decorrem da definição. A intermediária se deve à hipótese de indução.

**Proposição 1.** A adição de naturais é comutativa e associativa. Isto é,

$$
a+b=b+a,\qquad (a+b)+c=a+(b+c).
$$

*Demonstração.* Para a comutatividade, fixemos $a$ e façamos indução sobre $b$. Pelo lema, $a+0=a=0+a$. Admitindo $a+b=b+a$ e recorrendo novamente ao lema, temos

$$
a+S(b)=S(a+b)=S(b+a)=S(b)+a.
$$

Para a associatividade, façamos indução sobre $c$. Se $c=0$, os dois membros valem $a+b$. Admitida a igualdade para $c$, vem

$$
\begin{aligned}
(a+b)+S(c)&=S((a+b)+c)\\
&=S(a+(b+c))\\
&=a+S(b+c)=a+(b+S(c)).
\end{aligned}
$$

Em virtude da associatividade, podemos escrever $a+b+c$ sem receio de ambiguidade. Da comutatividade segue que a lei do cancelamento se aplica também quando a parcela comum ocupa o primeiro lugar.

## Relação de ordem em ℕ

Para exprimir que 5 é menor que 8 basta observar que $5+3=8$. De um modo geral, podemos comparar dois naturais procurando uma parcela que, somada a um deles, dê o outro.

**Definição 1.** Dados os naturais $a,b$, dizemos que $a$ é menor que ou igual a $b$, e escrevemos $a\le b$, se existe um natural $t$ tal que $a+t=b$. Pela lei do cancelamento, tal $t$, quando existe, é único. Se $t\ne0$, escrevemos $a<b$.

Observemos preliminarmente que, se $u+v=0$, então $u=v=0$. Com efeito, se fosse $v\ne0$, poderíamos escrever $v=S(w)$. Daí $u+v=S(u+w)$, em contradição com o terceiro axioma de Peano. Portanto $v=0$ e, por conseguinte, $u=u+0=0$.

A relação assim definida é *reflexiva*, pois $a+0=a$. É também *transitiva*. De $a+u=b$ e $b+v=c$ resulta $a+(u+v)=c$, ou seja, $a\le c$.

Por fim, se $a\le b$ e $b\le a$, temos $a+u=b$ e $b+v=a$. Logo $a+(u+v)=a+0$. Cancelando $a$, obtemos $u+v=0$. Pela observação anterior, $u=v=0$, donde $a=b$. Esta propriedade se chama *antissimetria*.

**Proposição 2.** Dados dois naturais $a,b$, tem-se $a\le b$ ou $b\le a$.

*Demonstração.* Fixemos $a$ e façamos indução sobre $b$. Como $0+a=a$, temos $0\le a$. Admitamos agora que $a$ e $b$ sejam comparáveis.

Se $a+t=b$, temos $a+S(t)=S(b)$, logo $a\le S(b)$. Se $b+t=a$, distinguimos dois casos. Sendo $t=0$, resulta $a=b\le S(b)$. Sendo $t=S(u)$, resulta $a=b+S(u)=S(b)+u$, isto é, $S(b)\le a$. Em qualquer caso, $a$ e $S(b)$ são comparáveis.

### O que acontece quando somamos a mesma parcela?

Se $a+t=b$, então $(a+c)+t=b+c$, pois podemos permutar $c$ e $t$ na soma. Logo $a\le b$ implica $a+c\le b+c$. A recíproca também vale. Se $(a+c)+t=b+c$, reagrupamos como $(a+t)+c=b+c$ e cancelamos $c$. Sobra $a+t=b$. O mesmo $t$ serve nos dois sentidos. Em particular, se a desigualdade era estrita, permanece estrita.

## Multiplicação e distributividade

Se cada registro de um arquivo ocupa 4 bytes, três registros ocupam $4+4+4$ bytes. A inclusão de mais um registro faz aumentar de 4 o total precedente. É essa maneira de formar uma soma de parcelas iguais que conduz à definição do produto.

**Definição 2.** Para cada natural $a$, define-se o produto $a\cdot b$, também indicado por $ab$, mediante as condições

$$
a\cdot0=0,\qquad a\cdot S(b)=ab+a.
$$

Assim, $a\cdot1=0+a=a$. A igualdade $0\cdot b=0$ obtém-se por indução, pois $0\cdot0=0$ e $0\cdot S(b)=0\cdot b+0$. Do mesmo modo, $1\cdot b=b$, uma vez que $1\cdot0=0$ e, se $1\cdot b=b$, então $1\cdot S(b)=b+1=S(b)$.

**Proposição 3.** A multiplicação é distributiva em relação à adição, tanto à esquerda como à direita.

$$
a(b+c)=ab+ac,\qquad (a+b)c=ac+bc.
$$

*Demonstração.* Façamos indução sobre $c$. Para $c=0$, os dois membros da primeira igualdade valem $ab$ e os da segunda valem zero. Admitidas as igualdades para $c$, temos

$$
\begin{aligned}
a(b+S(c))&=a\cdot S(b+c)\\
&=a(b+c)+a\\
&=(ab+ac)+a=ab+a\cdot S(c).
\end{aligned}
$$

Por outro lado,

$$
\begin{aligned}
(a+b)S(c)&=(a+b)c+(a+b)\\
&=(ac+bc)+(a+b)\\
&=(ac+a)+(bc+b)\\
&=aS(c)+bS(c).
\end{aligned}
$$

Na penúltima passagem usamos a comutatividade e a associatividade da adição. Demonstramos separadamente as duas distributivas porque ainda não estabelecemos a comutatividade do produto.

**Proposição 4.** A multiplicação de naturais é comutativa e associativa.

*Demonstração.* Já sabemos que $a\cdot0=0\cdot a$. Se $ab=ba$, então, pela segunda distributiva,

$$
aS(b)=ab+a=ba+1\cdot a=(b+1)a=S(b)a.
$$

Assim, $ab=ba$ para todo $b$. Quanto à associatividade, temos $(ab)0=a(b\cdot0)=0$. Admitindo $(ab)c=a(bc)$, a primeira distributiva nos dá

$$
(ab)S(c)=(ab)c+ab=a(bc)+ab=a(bc+b)=a(bS(c)).
$$

Segue a igualdade para todo natural $c$.

:::tente
Sem recorrer à subtração, prove que $a<b$ equivale a $S(a)\le b$. Pode haver algum natural estritamente entre $a$ e $S(a)$?
:::resposta
Se $a<b$, escreva $b=a+t$ com $t\ne0$. Como $t=S(u)$, vem $b=a+S(u)=S(a)+u$. Logo $S(a)\le b$. No sentido contrário, de $b=S(a)+u$ obtemos $b=a+S(u)$, e $S(u)\ne0$. Um natural $c$ entre $a$ e $S(a)$ satisfaria ao mesmo tempo $S(a)\le c$ e $c<S(a)$, o que é impossível pela antissimetria.
:::

**Leitura de apoio**

Hygino H. Domingues. Fundamentos de aritmética. São Paulo, Atual, 1991. Cap. II, pp. 19–30, e apêndice I, pp. 80–87.
