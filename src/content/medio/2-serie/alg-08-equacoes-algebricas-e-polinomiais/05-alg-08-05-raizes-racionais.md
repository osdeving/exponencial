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

## Uma busca que termina

Examine $P(x)=2x^3-x^2-4x+2$. Os divisores positivos do termo constante são $1$ e $2$. Para o denominador também dispomos de $1$ e $2$. Das combinações possíveis, $2/2$ repete $1$ e nem está na forma irredutível. Com os sinais, sobram $\pm1,\pm2,\pm1/2$.

Antes de testar as seis possibilidades, veja que os dois primeiros termos admitem o fator $x^2$ e os outros dois admitem $-2$.

$$
P(x)=x^2(2x-1)-2(2x-1)=(2x-1)(x^2-2).
$$

A raiz racional é $1/2$. As outras duas raízes reais existem, embora não figurem na lista. De fato, se $\sqrt2$ ou $-\sqrt2$ fosse racional, seria raiz racional de $x^2-2$, caso já excluído pelos testes anteriores.

Quando o coeficiente líder é $1$, o denominador positivo deve dividir $1$, portanto toda raiz racional é inteira. Isso torna especialmente curto o exame de $x^3-x+1$. Os únicos candidatos são $1$ e $-1$, e em ambos a expressão vale $1$. Concluímos que não há raízes racionais. O exame por divisibilidade nada decide sobre raízes irracionais.

:::tente
Pode $3/4$ ser raiz de $6x^3+ax^2+bx+9$, com $a,b$ inteiros?
:::resposta
Não. Embora $3$ divida $9$, o denominador $4$ não divide $6$. Usamos aqui a informação de que $3/4$ já está em forma irredutível.
:::
