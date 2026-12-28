---
id: fractions-equivalence
topicId: fractions
title: Equivalência e Comparação de Frações
difficulty: Médio
estimatedMinutes: 17
order: 3
summary: Mostrar quando frações representam a mesma quantidade e como comparar valores.
status: ready
goals:
  - Reconhecer frações equivalentes
  - Comparar frações com segurança
  - Usar simplificação como ferramenta
prerequisites:
  - fractions-intro
tags:
canonicalIds:
  - NUM.06.09
  - NUM.06.10
  - NUM.06.11
  - NUM.06.12
---
# Equivalência e Comparação de Frações

As medidas $1/2$ metro, $2/4$ de metro e $50/100$ de metro coincidem na régua. Mudar a graduação altera quantas unidades pequenas contamos para chegar à marca. O comprimento medido permanece o mesmo.

## O efeito de subdividir cada parte

Uma barra de chocolate tem seis fileiras com três quadradinhos iguais em cada uma. Comer quatro fileiras significa comer doze dos dezoito quadradinhos. A mesma parte da barra ficou registrada como $4/6$ ou $12/18$.

Subdividir cada parte em $k$ porções iguais multiplica por $k$ tanto o número de partes tomadas quanto o total de partes. Para $b>0$ e $k$ inteiro positivo, obtemos

$$
\frac{ak}{bk}=\frac ab\cdot\frac kk=\frac ab.
$$

A igualdade também vale para $k$ inteiro negativo, pois $k/k=1$ sempre que $k\ne0$. Com $k=0$ a nova fração seria indefinida.

### Mudar a graduação sem mudar a medida

Na primeira barra do modelo, marque $3/4$. A segunda barra divide cada quarto em três. Antes de tocar no controle de subdivisão, preveja onde terminará a tinta se cada quarto for dividido em cinco.

:::modelo equivalencia

A extremidade pintada deve continuar na marca de três quartos. Com cinco subdivisões, há vinte partes no total e quinze pintadas. Se mudássemos somente o denominador de 4 para 20 e mantivéssemos o numerador 3, o trecho colorido encolheria para um quinto do original.

:::tente
Tente obter $10/15$ na segunda barra começando por uma fração irredutível na primeira. Que fator deve ser escolhido e como encontrá-lo sem testar um de cada vez?
:::resposta
Queremos o maior número pelo qual seja possível dividir simultaneamente 10 e 15. É 5, pois os divisores de 10 são 1, 2, 5 e 10, e o maior que também divide 15 é 5. Escolha $2/3$ e cinco subdivisões.
:::

## Como saber que a simplificação terminou

Na direção inversa, agrupamos quadradinhos. Em $12/18$, agrupar de dois em dois dá $6/9$. Agrupar de três em três dá então $2/3$. Nenhum inteiro maior que um divide simultaneamente 2 e 3. Chegamos à forma **irredutível**.

Poderíamos ter usado diretamente o máximo divisor comum de 12 e 18, que é 6. Se depois de dividir os dois por 6 ainda sobrasse algum divisor comum $m>1$, então $6m$ dividiria os dois números iniciais. Isso contrariaria a escolha de 6 como maior divisor comum.

:::tente
A fração $(12+5)/(18+5)$ é igual a $2/3$? Explique em que passagem seria incorreto cancelar o 6.
:::resposta
Só as parcelas 12 e 18 são múltiplas de 6. Os dois termos da fração inteira são 17 e 23. Em sessenta e nove avos, $17/23=51/69$ e $2/3=46/69$. Se a fração fosse $(12+6)/(18+6)$, poderíamos dividir todas as parcelas por 6 e obter $(2+1)/(3+1)=3/4$.
:::

## Comparar pelo tamanho ou pela contagem

Se os denominadores são iguais e positivos, ganha quem tem mais partes. Assim $7/10>4/10$. Se os numeradores são iguais e positivos, ganha quem conta as partes maiores. Assim $3/5>3/8$. O sinal do numerador importa. Com zero, $0/5=0/8$. Tomando os opostos, $-3/5<-3/8$.

Quando os dois termos variam, procure uma graduação comum. Para $2/4$, $8/3$, $7/5$ e $1/10$, podemos usar 60. De fato, ele acomoda os fatores $4$, $3$ e $5$ e também é divisível por 10. Dividir 60 por cada denominador dá o fator de conversão.

| Fração | Fator | Em sexagésimos |
| --- | --- | --- |
| $2/4$ | $15$ | $30/60$ |
| $8/3$ | $20$ | $160/60$ |
| $7/5$ | $12$ | $84/60$ |
| $1/10$ | $6$ | $6/60$ |

Agora basta ordenar os numeradores. Em ordem crescente ficam $1/10$, $2/4$, $7/5$ e $8/3$. Uma conferência rápida é observar que as duas primeiras são menores que um, que a terceira fica entre um e dois e que a última ultrapassa dois.

:::tente
Ordene $4/9$, $7/12$ e $5/10$ usando a metade como referência, sem procurar o MMC.
:::resposta
Duas cópias de $4/9$ somam $8/9$, menos que um. Duas cópias de $7/12$ somam $14/12$, mais que um. Assim $4/9<5/10<7/12$.
:::
