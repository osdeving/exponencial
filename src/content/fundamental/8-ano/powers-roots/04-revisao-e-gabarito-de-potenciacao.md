---
id: powers-chapter-review
topicId: powers-roots
title: Revisão de potenciação
difficulty: Difícil
estimatedMinutes: 28
order: 4
summary: Reunir fatores, comparar potências e distinguir um erro na escolha da regra de um erro de cálculo.
status: ready
goals:
  - Identificar a operação entre potências
  - Preservar as restrições na simplificação
  - Conferir cálculos por caminhos diferentes
prerequisites:
  - Potências e Propriedades
  - Notação Científica
tags:
  - revisao
  - potenciacao
  - notacao-cientifica
canonicalIds:
  - NUM.10.01
  - NUM.10.02
  - NUM.10.03
  - NUM.10.04
  - NUM.10.05
  - NUM.10.06
  - NUM.10.07
  - NUM.10.08
  - NUM.10.09
  - NUM.10.10
  - NUM.10.11
  - NUM.10.12
---
## Em que linha a conta mudou?

Considere a expressão

$$
E=\frac{(-2)^4\cdot 2^{-1}}{2^2}.
$$

Primeiro trate o sinal. Há quatro fatores negativos, portanto $(-2)^4=2^4$. Agora todos os fatores têm base $2$, não nula. O expoente do numerador é $4+(-1)=3$. Para dividir por $2^2$, retire dois fatores. Assim $E=2^{3-2}=2$.

Uma conferência por outro caminho dá $(16\cdot1/2)/4=8/4=2$. Se alguém escreve corretamente $2^{3-2}$ e responde $4$, é possível refazer só a conta final. Já começar por $(-2)^4=-16$ exige rever quais fatores estão dentro dos parênteses.

### Quando os expoentes não podem ser somados

Compare $3^4\cdot3^2$ com $3^4+3^2$. No primeiro caso há uma cadeia de seis fatores. No segundo, duas parcelas. A distributiva permite colocar o fator comum em evidência.

$$
3^4+3^2=3^2(3^2+1)=9\cdot10=90.
$$

O $1$ aparece porque $3^2/3^2=1$. O produto original, em contraste, vale $3^6=729$.

### Uma simplificação pode esconder uma restrição

Para $x\ne0$, temos $(x^3)^2/x^4=x^{6-4}=x^2$. O segundo membro está definido também em $x=0$, mas a fração original não está. Registre a restrição junto da resposta.

Se apenas uma parte da base estiver elevada, preserve o resto da expressão. Por exemplo, $2x^3$ significa duas vezes o cubo de $x$, enquanto $(2x)^3=2^3x^3=8x^3$. Para $x=1$, obtemos $2$ e $8$, um teste curto que afasta a igualdade proposta.

### Comparar sem calcular tudo

Qual é maior, $8^5$ ou $4^8$? Reescreva as bases. Como $8=2^3$ e $4=2^2$, comparamos $2^{15}$ com $2^{16}$. A segunda potência tem um fator $2$ a mais e vale o dobro da primeira.

O argumento usa uma base maior que $1$. Para uma base positiva menor que $1$, cada novo fator reduz o produto. Assim $(1/2)^5<(1/2)^4$. Com base negativa, verifique o sinal antes de comparar os módulos.

### Potências de dez como unidades

Divida $6\cdot10^{-3}$ por $2\cdot10^{-5}$. A divisão dos coeficientes dá $3$. A subtração dos expoentes dá $-3-(-5)=2$. Logo a primeira quantidade é $3\cdot10^2=300$ vezes a segunda. Para conferir, multiplique $300$ pelo divisor. O resultado é $600\cdot10^{-5}=6\cdot10^{-3}$.

### Quando duas bases crescem juntas

Para comparar $2^{30}$ e $3^{20}$, não precisamos escrevê-las como potências inteiras de uma mesma base. Podemos procurar um expoente comum. Como 30 e 20 são múltiplos de 10,

$$
2^{30}=(2^3)^{10}=8^{10},\qquad
3^{20}=(3^2)^{10}=9^{10}.
$$

A segunda potência é maior. Se dividirmos a segunda pela primeira, o quociente será $(9/8)^{10}$, um produto de dez fatores maiores que 1. Esse raciocínio evita calcular dois números de muitos algarismos.

:::tente
Quem é maior, $2^{-30}$ ou $3^{-20}$?
:::resposta
A primeira potência. Para $0<u<v$, a diferença $1/u-1/v=(v-u)/(uv)$ é positiva. Ao tomar os recíprocos dos dois números positivos que acabamos de comparar, a ordem se inverte.
:::
