---
id: fun-04-funcoes-modulo-racional-e-potencia-fun-04-05
topicId: fun-04-funcoes-modulo-racional-e-potencia
title: Funções potência básicas
difficulty: Médio
estimatedMinutes: 12
order: 5
summary: Simetria, domínio e escala de potências com expoente inteiro.
status: ready
goals:
  - Prever simetrias a partir da paridade do expoente
  - Calcular o fator que multiplica a saída ao dobrar a entrada
prerequisites:
tags:
  - fun-04-05
canonicalIds:
  - FUN.04.05
---
Compare $(-2)^2=4$ com $(-2)^3=-8$. Na função potência $f(x)=x^n$ o expoente é fixo. Para $n$ inteiro positivo o domínio é real e $(-x)^n=(-1)^nx^n$.

Se $n$ é par, os valores em $x$ e $-x$ coincidem e o gráfico é simétrico em relação ao eixo vertical. Se é ímpar, os valores são opostos e há simetria em relação à origem. Com $n$ negativo, $x^n=1/x^{-n}$ exclui o zero e preserva a regra de simetria.

## Dobrar a entrada

Ao passar de $x$ a $2x$, o novo valor é $(2x)^n=2^nx^n$. Na área de um quadrado o fator é $4$ e no volume de um cubo, $8$. Já para $n=-2$, o resultado fica dividido por $4$.

Expoente maior nem sempre dá valor maior. Para $x=1/2$, temos $x^3=1/8$ e $x^2=1/4$. Multiplicar por um fator entre zero e um diminui um produto positivo.

## Comparar duas entradas mantendo o expoente

Fixe um inteiro $n\ge1$ e tome $0<u<v$. Passe de $u^n$ para $v^n$ trocando em cada passo um dos fatores $u$ por $v$. Cada troca aumenta o produto, pois os demais fatores são positivos. Também $0^n=0<v^n$. Portanto $x^n$ cresce no conjunto dos reais não negativos.

Para decidir o que ocorre à esquerda de zero, compare $-3$ e $-2$. O primeiro tem maior módulo. Se $n$ é par, seu valor elevado a $n$ será maior. Se $n$ é ímpar, ao produto de maior módulo corresponde o valor mais negativo. Esse raciocínio se aplica a quaisquer duas entradas negativas. Explica por que $x^4$ decresce até zero e depois cresce, enquanto $x^5$ cresce na reta inteira.

Com expoente negativo, por exemplo $-2$, tomamos o recíproco de $x^2$. Quando $0<u<v$, de $u^2<v^2$ resulta $1/u^2>1/v^2$, como se vê dividindo a primeira desigualdade por $u^2v^2$. A função $1/x^2$ decresce no ramo positivo e tem saídas positivas nos dois ramos.

## O comportamento nos extremos

Para $x\ge1$ e $n$ inteiro positivo, $x^n=x\cdot x^{n-1}\ge x$. Assim, à direita, qualquer uma dessas potências ultrapassa toda altura pré-fixada. À esquerda, a paridade distingue os dois casos. Com expoente par as saídas também crescem sem limite quando $x$ se afasta da origem. Com expoente ímpar elas são cada vez mais negativas.

Na forma $f(x)=cx^n$, o fator $c$ multiplica todas as ordenadas. Por exemplo, $-2x^4$ desce sem limite nos dois extremos. Com um expoente negativo, como em $-2/x^4$, as alturas se aproximam de zero por baixo quando $|x|$ cresce.

:::tente
Uma figura quadrada perde $10\%$ do comprimento de cada lado. Quanto perde em área?
:::resposta
A razão entre os lados novo e antigo é $9/10$. Entre as áreas, é $(9/10)^2=81/100$. Restam $81\%$ da área e a perda é de $19\%$.
:::
