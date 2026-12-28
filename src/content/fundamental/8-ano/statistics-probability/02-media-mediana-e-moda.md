---
id: stats-average
topicId: statistics-probability
title: Média, Mediana e Moda
difficulty: Médio
estimatedMinutes: 17
order: 2
summary: Apresenta medidas-resumo de conjuntos de dados.
status: ready
goals:
  - Calcular média
  - Encontrar mediana
  - Reconhecer moda
prerequisites:
  - Tabelas e gráficos
  - Divisão
  - Ordem crescente
tags:
canonicalIds:
  - DAT.02.01
  - DAT.02.02
  - DAT.02.03
  - DAT.02.04
  - DAT.02.05
  - DAT.02.06
  - DAT.02.07
  - DAT.02.10
---
## Repartir, ordenar ou contar

Cinco estudantes resolveram 6, 7, 7, 8 e 10 questões. Se as 38 questões tivessem sido divididas igualmente entre eles, quantas caberiam a cada um? A divisão $38/5=7{,}6$ dá a **média aritmética**. Nenhum estudante resolveu uma fração de questão. O decimal descreve quanto corresponderia a cada pessoa numa repartição igual.

Podemos entender o cálculo tomando 7 como ponto de partida. Cinco estudantes com sete acertos cada somariam 35. Na lista real, o primeiro tem um a menos, o quarto tem um a mais e o último tem três a mais. O saldo é de três acertos. Reparti-lo por cinco acrescenta $3/5$ a 7 e voltamos a $7{,}6$.

Em geral, se os $n$ valores fossem substituídos pela média $m$, o total permaneceria o mesmo. Da igualdade $nm=x_1+\cdots+x_n$ vem a regra de somar e dividir por $n$, para $n>0$.

Se a lista original vier em uma tabela de frequências, cada valor entra na soma tantas vezes quantas apareceu. Para as cinco notas, $(6+2\cdot7+8+10)/5=7{,}6$. Dividir por quatro, o número de valores diferentes, esqueceria que o 7 pertence a duas observações.

## A posição do meio

Na lista ordenada $6,7,7,8,10$, retire mentalmente os dois extremos, 6 e 10. Retire em seguida 7 e 8. O valor que sobrou, 7, é a **mediana**. Pelo menos metade dos dados é menor ou igual a 7 e pelo menos metade é maior ou igual a 7. Os empates explicam por que as duas afirmações podem valer juntas.

Com uma quantidade par de dados sobram dois valores. Para $4,6,8,10$ os dois centrais são 6 e 8. Qualquer ponto entre eles divide os dados em duas metades. Por convenção usamos o ponto médio, $(6+8)/2=7$. Se os valores chegassem na ordem $6,4,8,10$, tomar os dois do meio antes de ordenar daria $(4+8)/2=6$, outro resultado.

## A resposta mais frequente

Na primeira lista, 7 aparece duas vezes e cada outro número aparece uma única vez. Dizemos que 7 é a **moda**. Na lista $1,2,2,3,3,4$, há duas modas, 2 e 3. Quando todos têm a mesma frequência, adotamos a convenção escolar de dizer que a série é amodal.

Essa medida também funciona para categorias. Se uma loja vendeu três camisetas P, sete M e quatro G, a moda é M. Não precisamos atribuir números aos tamanhos.

## O efeito de um valor extremo

Considere os tempos de espera $2,3,3,4,18$ em minutos. A média é $30/5=6$ minutos. A mediana e a moda valem 3. Quatro das cinco pessoas esperaram menos que a média. A espera longa elevou o total e, com ele, a média. A mediana descreve o centro da fila ordenada pelos tempos.

:::tente
Se corrigirmos a última espera de 18 para 8 minutos, quais das três medidas mudam? Faça a conta sem repetir a soma inteira.
:::resposta
O total cai 10 minutos, logo a média perde $10/5=2$ minutos e passa de 6 a 4. O termo central continua 3 e a única repetição continua sendo a do 3. Mediana e moda permanecem iguais.
:::

## Exercícios sugeridos

1. Calcule média, mediana e moda de $5, 6, 6, 7, 9$.
2. Calcule média e mediana de $2, 4, 8, 10$.
3. Em $1, 2, 2, 3, 3, 4$, há uma única moda? Explique.
4. Um aluno tirou $4$, $9$ e $10$. Qual foi a média?
5. Crie um conjunto em que a média seja maior que a mediana por causa de um valor extremo.
