---
id: num-05-numeros-racionais-num-05-02
topicId: num-05-numeros-racionais
title: Representação fracionária e decimal
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Passar da escrita decimal à fração e voltar.
status: ready
goals:
  - Passar da escrita decimal à fração e voltar
prerequisites:
tags:
  - num-05-02
canonicalIds:
  - NUM.05.02
---
# Representação fracionária e decimal

Compare $0{,}5$ e $0{,}05$. O algarismo visível é o mesmo, mas seu valor depende da posição. Na primeira escrita contamos cinco décimos. Na segunda, cinco centésimos. Para visualizar a diferença, pense numa régua de um metro. As duas medidas correspondem a 50 cm e 5 cm.

## Por que se conta o número de casas

A primeira casa depois da vírgula vale um décimo da unidade. Cada casa seguinte vale um décimo da anterior. Assim,

$$
2{,}307=2+\frac3{10}+\frac0{100}+\frac7{1000}.
$$

Vejamos a conta na unidade mais fina que aparece. As duas unidades contêm 2000 milésimos. Os três décimos contêm 300 milésimos. Somando os sete milésimos finais, obtemos $2307/1000$.

Suprimir a vírgula equivale aqui a multiplicar o número por 1000. Para recuperar seu valor é preciso dividir por 1000. Para uma escrita de $k$ casas, o mesmo argumento fornece o denominador $10^k$.

**Atenção ao sinal.** A escrita $-2{,}307$ indica o oposto do número inteiro e de sua parte decimal tomados juntos. Vale $-2307/1000$. A conta $-2+307/1000$ daria $-1{,}693$.

## Da fração à escrita decimal

No sentido inverso, $7/8$ pede que repartamos sete unidades em oito porções. Como não dá uma unidade inteira a cada porção, trocamos as sete unidades por setenta décimos.

| Quantidade disponível | Cota para cada uma das 8 porções | Sobra |
| --- | --- | --- |
| 70 décimos | 8 décimos | 6 décimos |
| 60 centésimos | 7 centésimos | 4 centésimos |
| 40 milésimos | 5 milésimos | zero |

Cada sobra foi trocada por dez vezes mais partes de tamanho dez vezes menor. É essa troca que justifica o zero que se costuma baixar no algoritmo da divisão.

A cota foi $0{,}875$. Multiplicá-la por 8 devolve 7. Havia outro caminho. Como $8\cdot125=1000$, bastava escrever $7/8=875/1000$.

:::tente
Qual escrita é maior, $0{,}375$ ou $3/8$? Faça a comparação primeiro por divisão e depois por uma mudança de denominador.
:::resposta
Na divisão de 30 por 8 obtemos 3 e resto 6. De 60 por 8 obtemos 7 e resto 4. De 40 por 8 obtemos 5 e resto zero. Logo $3/8=0{,}375$. Pelo outro caminho, $3\cdot125=375$ e $8\cdot125=1000$.
:::

## Um zero que se pode retirar

$0{,}470=470/1000=47/100=0{,}47$. Como numerador e denominador eram múltiplos de dez, a simplificação retirou o zero final. Em $0{,}407$ o numerador 407 não é divisível por dez. Apagar o zero entre 4 e 7 mudaria o valor de posição do 7.

Há frações para as quais a divisão nunca chega a resto zero. Se tentarmos $1/3$, sobram sempre uma unidade da ordem em que estamos trabalhando. A sequência dos restos permitirá decidir se precisamos continuar a conta.
