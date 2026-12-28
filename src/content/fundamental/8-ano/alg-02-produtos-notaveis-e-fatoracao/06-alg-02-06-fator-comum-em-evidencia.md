---
id: alg-02-produtos-notaveis-e-fatoracao-alg-02-06
topicId: alg-02-produtos-notaveis-e-fatoracao
title: Fator comum em evidência
difficulty: Médio
estimatedMinutes: 12
order: 6
summary: A distributividade lida da soma para o produto.
status: ready
goals:
  - Extrair o MDC dos coeficientes e as menores potências comuns
  - Fatorar sem eliminar soluções nulas
prerequisites:
tags:
  - alg-02-06
canonicalIds:
  - ALG.02.06
---
Em $7\cdot19+7\cdot81$, contar os grupos de sete de uma vez dá $7(19+81)=700$. A identidade $uv+uw=u(v+w)$ vale inclusive para $u=0$. Fatorar apenas reescreve a expressão. Nenhuma parcela foi dividida por uma incógnita.

## O maior fator comum dos monômios

Considere $12x^3y-18x^2y^2$. Os coeficientes têm máximo divisor comum $6$. Os expoentes de $x$ têm mínimo $2$, e os de $y$, mínimo $1$. Assim, o fator comum é $6x^2y$. Os fatores que faltam em cada parcela são $2x$ e $-3y$, o que dá $6x^2y(2x-3y)$.

Em $x^2+x$ é preciso conservar o $1$ dentro dos parênteses. Desenvolvendo $x(x+1)$ reaparece $x$ na segunda parcela. Escrever $x(x)$ eliminaria essa parcela.

## Por que usar o menor expoente

Imagine que cada monômio seja escrito como um produto de fatores. O primeiro termo de $12x^3y-18x^2y^2$ tem três cópias de $x$. O segundo só dispõe de duas. Podemos retirar uma cópia de cada termo ou duas de cada termo. Retirar três de ambos introduziria um quociente pelo próprio $x$ no segundo termo e excluiria a entrada zero. Para manter uma fatoração em polinômios, o limite é o menor dos expoentes.

O mesmo raciocínio explica a ausência de uma letra no fator comum. Em $8a^2b+12a$, o segundo monômio não tem nenhuma cópia de $b$. Retirando $4a$, obtemos $4a(2ab+3)$. É possível escolher apenas $2a$ e obter $2a(4ab+6)$. A igualdade continua válida e ainda há um fator 2 que se pode retirar.

## Um fator comum que se anula

Na equação $x^2=5x$, dividir imediatamente por $x$ daria $x=5$. E se $x$ valesse zero? Nesse ponto, a divisão proposta seria impossível, mas a igualdade inicial seria verdadeira.

Passe tudo para um lado subtraindo $5x$. De $x^2-5x=0$ resulta $x(x-5)=0$. Se $x=0$ já temos solução. Se $x\ne0$, agora podemos dividir por ele e obter $x-5=0$. Os dois valores 0 e 5 satisfazem a equação original.

## Quando os expoentes não são inteiros positivos

Se $x>0$, a escrita $x^{1/2}$ indica $\sqrt x$ e $x^{-1/2}$ indica $1/\sqrt x$. Assim a propriedade distributiva também permite escrever

$$
x^{1/2}+2x^{-1/2}=x^{-1/2}(x+2).
$$

Para conferir a primeira parcela, observe que $x/\sqrt x=\sqrt x$ porque $x=(\sqrt x)^2$ e a raiz é não nula. Desta vez a restrição a valores positivos já estava presente na expressão inicial. A fatoração não a altera.

:::tente
O fator $x-2$ é comum às duas parcelas de $(x-2)^2+3(x-2)$. Como transformar essa soma em produto e conferir o resultado sem cancelar nada?
:::resposta
Ponha $x-2$ em evidência. O que sobra é $(x-2)+3=x+1$. Distribuindo $(x-2)$ sobre $(x-2)+3$, recuperamos a soma, mesmo quando $x=2$.
:::
