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

## Fatorar com duas bases e restrições simultâneas

Uma expressão com raízes pode ter um fator comum mesmo sem ser um polinômio. O primeiro cuidado é descrever onde cada parcela existe. Para uma base positiva, $x^{p/q}$ é a raiz positiva de ordem $q$ de $x^p$. Um expoente negativo indica um recíproco. Para raízes pares reais, a base pode ser zero quando a raiz está no numerador, mas deve ser positiva quando a raiz está no denominador. A justificativa dessas operações está em [Expoentes negativos e fracionários](?leitura=fundamentos-aritmetica-10).

Examine a soma

$$
E=x^{3/2}y^{-1/2}+x^{1/2}y^{1/2}.
$$

Precisamos de $x\ge0$ e $y>0$. Escreva a primeira parcela como $x\sqrt x/\sqrt y$ e a segunda como $\sqrt x\sqrt y$. Como $\sqrt y=y/\sqrt y$ no domínio permitido, temos

$$
E=\frac{\sqrt x}{\sqrt y}(x+y).
$$

Essa forma continua correta em $x=0$. Dividir toda a igualdade por $\sqrt x$ para descobrir o que sobra exigiria separar o caso $x=0$. Aqui verificamos a fatoração apenas distribuindo um produto.

Agora considere $x^{-1/2}y^{3/2}-x^{1/2}y^{-1/2}$. Desta vez, $x>0$ e $y>0$. A primeira parcela vale $y^2/(\sqrt x\sqrt y)$ e a segunda vale $x/(\sqrt x\sqrt y)$. O fator comum é o inverso do produto das raízes, e a diferença se reduz a $(y^2-x)/(\sqrt x\sqrt y)$. As duas condições permanecem mesmo quando $y^2=x$ anula o numerador.

:::tente
Fatore $3a^{1/2}b^{-1/2}-6a^{3/2}b^{1/2}$. O resultado permite $a=0$? Permite $b=0$?
:::resposta
O domínio é $a\ge0$ e $b>0$. Extraindo $3\sqrt a/\sqrt b$ obtemos $(3\sqrt a/\sqrt b)(1-2ab)$. A distribuição recupera a expressão original porque $a\sqrt a=a^{3/2}$ e $b/\sqrt b=\sqrt b$. Em $a=0$ a expressão vale zero. Em $b=0$ o primeiro denominador falha.
:::

## Quando uma base pode ser negativa

Para a raiz cúbica real, $\sqrt[3]{-8}=-2$. A condição que valia para uma raiz quadrada não se transfere automaticamente. Tome

$$
F=\frac{\sqrt[3]{x^2}}{\sqrt y}
+\frac{\sqrt y}{\sqrt[3]x}.
$$

Agora $x\ne0$, de qualquer sinal, e $y>0$. Escreva $u=\sqrt[3]x$ e $v=\sqrt y$. Então $u^3=x$, $v^2=y$ e $\sqrt[3]{x^2}=u^2$, pois $(u^2)^3=x^2$. Com denominador comum,

$$
F=\frac{u^2}{v}+\frac vu=\frac{u^3+v^2}{uv}
=\frac{x+y}{\sqrt[3]x\sqrt y}.
$$

A escolha $x=-8$ e $y=4$ dá $4/2+2/(-2)=1$ na expressão original e $(-8+4)/((-2)\cdot2)=1$ na forma reduzida. O exemplo mostra como trabalhar com bases negativas sem aplicar indiscriminadamente leis de expoentes que exigem base positiva.

:::tente
Em $\sqrt{u^2}/\sqrt v+\sqrt v$, com $v>0$, é sempre correto obter $(u+v)/\sqrt v$? Teste $u=-3$ e $v=4$.
:::resposta
A raiz quadrada principal de $u^2$ é $|u|$. A forma válida para todo real $u$ é $(|u|+v)/\sqrt v$. Nos valores indicados o resultado é $7/2$. A escrita sem módulo daria $1/2$. Ela só funciona sob a condição adicional $u\ge0$.
:::
