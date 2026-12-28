---
id: set-03-relacoes-e-correspondencias-set-03-02
topicId: set-03-relacoes-e-correspondencias
title: Relação binária
difficulty: Médio
estimatedMinutes: 16
order: 2
summary: Construir uma relação a partir de uma condição sobre pares.
status: ready
goals:
  - Construir uma relação a partir de uma condição sobre pares
prerequisites:
tags:
  - set-03-02
canonicalIds:
  - SET.03.02
---
# Relação binária

Uma relação binária de $A$ em $B$ é um subconjunto $R$ de $A\times B$. Escrever $aRb$ significa que $(a,b)\in R$. Podemos pensar numa tabela em que cada célula aceita sim ou não.

## Exemplo resolvido

Em $A=\{1,2\}$ e $B=\{2,3,4\}$, ponha $aRb$ quando $a$ divide $b$. O 1 divide os três elementos e o 2 divide apenas 2 e 4. Resultam cinco pares, faltando só $(2,3)$ no produto.

Para uma função $A\to B$, cada linha precisa ter exatamente um sim. A relação de divisibilidade do exemplo dá várias escolhas a uma mesma entrada.

## Ler a relação nos dois sentidos

Organize o exemplo numa tabela. As linhas indicam possíveis divisores, e as colunas, os números a dividir.

| Divisor | 2 | 3 | 4 |
| --- | --- | --- | --- |
| 1 | Sim | Sim | Sim |
| 2 | Sim | Não | Sim |

Ao percorrer a segunda linha, descobrimos quais números de $B$ são múltiplos de 2. Ao percorrer a coluna do 4, descobrimos quais elementos de $A$ o dividem. A mesma informação responde a duas perguntas diferentes.

A **relação inversa** $R^{-1}$ troca a ordem em cada par. Se $(2,4)\in R$, então $(4,2)\in R^{-1}$. O segundo registro se lê “4 é múltiplo de 2”. A tabela inversa troca linhas por colunas. Fazer a troca duas vezes recupera todos os pares originais.

## Propriedades de uma relação num mesmo conjunto

Tome agora $S=\{1,2,3,4,6\}$ e compare seus elementos por divisibilidade. Cada $a$ divide a si próprio, pois $a=1a$. A relação é **reflexiva**. Se $a$ divide $b$ e $b$ divide $c$, existem inteiros $k,m$ tais que $b=ka$ e $c=mb$. Substituindo, $c=(mk)a$. Temos **transitividade**.

A simetria falha. O 2 divide 4 e 4 não divide 2. Já se dois positivos se dividem mutuamente, cada um deve ser no máximo igual ao outro, pois o quociente é um inteiro positivo. Logo são iguais. Essa última propriedade chama-se **antissimetria**. Reflexividade, antissimetria e transitividade definem uma ordem parcial. Ela é parcial neste exemplo porque 2 e 3 são incomparáveis.

:::tente
Na relação “tem o mesmo resto na divisão por 3” em $S$, quais elementos se relacionam com 1? Verifique se a relação é simétrica e se é antissimétrica.
:::resposta
Os elementos 1 e 4 deixam resto 1. Se dois restos são iguais a ordem da comparação não importa, então a relação é simétrica. Temos $1R4$ e $4R1$ com $1\ne4$, o que refuta a antissimetria.
:::
