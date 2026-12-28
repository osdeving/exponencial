---
id: proportion-rule
topicId: ratio-proportion-percentage
title: Proporção e Regra de Três
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Formaliza proporcionalidade direta e inversa em problemas simples.
status: ready
goals:
  - Resolver regra de três
  - Montar proporções
  - Conferir unidades
prerequisites:
  - Razão
  - Frações equivalentes
  - Multiplicação e divisão
tags:
canonicalIds:
  - NUM.08.03
  - NUM.08.04
  - NUM.08.05
  - NUM.08.06
  - NUM.08.07
  - NUM.08.08
  - NUM.08.09
---
Três cadernos iguais custam $24$ reais. Para calcular quanto custam cinco, uma primeira solução é descobrir o preço de um caderno. Dividir $24$ por três dá oito reais por unidade. Multiplicando por cinco obtemos $40$ reais.

Usamos uma hipótese sobre a venda. O preço por unidade deveria permanecer o mesmo para as duas quantidades. Com um desconto a partir do quarto caderno, a primeira informação já não seria suficiente.

## A igualdade que permite calcular a quarta quantidade

Chamando de $x$ o preço dos cinco cadernos, a igualdade dos preços por unidade se escreve

$$
\frac{24}{3}=\frac{x}{5}.
$$

Uma igualdade entre razões recebe o nome de **proporção**. Multiplique os dois membros por $3\cdot5$. À esquerda, o fator três desfaz a divisão por três. À direita, o fator cinco desfaz a divisão por cinco. Sobram $24\cdot5=3x$, logo $120=3x$ e $x=40$.

Em geral, para $b\ne0$ e $d\ne0$,

$$
\frac ab=\frac cd\quad\Longleftrightarrow\quad ad=bc.
$$

Para ir da esquerda à direita multiplicamos por $bd$. Para voltar, dividimos pelo mesmo produto, que sabemos ser diferente de zero. Essa é a justificativa da multiplicação em cruz. Podemos assim conferir $5/8=15/24$ pelos produtos $5\cdot24=8\cdot15=120$.

## Quando conservar o quociente

Se cada quilo de maçãs custa seis reais, sem taxa fixa nem descontos, todo peso $x$ em quilos determina o preço $y=6x$ em reais.

| Massa em quilos | Preço em reais | Preço por quilo |
| --- | --- | --- |
| $1$ | $6$ | $6$ |
| $2$ | $12$ | $6$ |
| $3$ | $18$ | $6$ |
| $4$ | $24$ | $6$ |

Duas grandezas positivas são **diretamente proporcionais** quando o quociente $y/x$ permanece constante. Se a constante é $k$, temos $y=kx$. Duplicar a entrada fornece $k(2x)=2(kx)$, o dobro da saída original. O mesmo raciocínio vale para qualquer fator positivo.

Se a loja cobrar quatro reais pela entrega, o preço passa a $6x+4$. Um quilo entregue custa dez reais e dois quilos custam dezesseis. O preço ainda aumenta com o peso, mas a razão deixa de ser constante. Por isso observar apenas se ambas as grandezas aumentam pode levar a uma regra de três indevida.

## Quando conservar o produto

Duas pessoas fazem um serviço em doze horas. Se a tarefa puder ser dividida igualmente e todos trabalharem no mesmo ritmo, o serviço exige $2\cdot12=24$ horas de trabalho individual. Com quatro pessoas, essas mesmas $24$ horas de trabalho cabem em $24/4=6$ horas de relógio.

A relação entre o número de pessoas $x$ e o tempo $y$ é de **proporcionalidade inversa**. O produto $xy$ se mantém constante. Se multiplicarmos $x$ por três, precisamos dividir $y$ por três para conservar o produto.

Considere um lote de peças que três máquinas idênticas produzem em vinte horas, sem interrupções. Mantendo o ritmo e repartindo o lote igualmente entre cinco máquinas, o tempo $t$ deve satisfazer $5t=3\cdot20$. São necessárias $60/5=12$ horas. Se uma etapa do serviço só pudesse ser executada por uma máquina de cada vez, precisaríamos estudar essa etapa em separado.

:::tente
Uma caixa tem $30$ litros. Ao retirar $x$ litros, sobram $y$ litros. Como $y$ diminui quando $x$ aumenta, podemos concluir que há proporcionalidade inversa?
:::resposta
Não. Ao retirar cinco litros, sobram $25$ e o produto é $125$. Ao retirar dez, sobram $20$ e o produto é $200$. Neste problema o que se conserva é a soma $x+y=30$. Não cabe a regra de três inversa.
:::

## Exercícios sugeridos

1. Verifique se $\frac{6}{9}$ e $\frac{10}{15}$ formam uma proporção.
2. Se $4$ kg de arroz custam $28$ reais, quanto custam $7$ kg?
3. Um carro percorre $180$ km em $3$ horas. Mantendo a velocidade, quantos quilômetros percorre em $5$ horas?
4. Se $6$ operários terminam uma obra em $10$ dias, em quantos dias $3$ operários terminariam, no mesmo ritmo?
5. Crie um problema de regra de três direta e resolva.
6. Crie um problema de regra de três inversa e resolva.
