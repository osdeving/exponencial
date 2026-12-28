---
id: descriptive-graphics
topicId: descriptive-statistics
title: Gráficos e Leitura Crítica
difficulty: Médio
estimatedMinutes: 17
order: 1
summary: Verificar a escala e a população antes de comparar gráficos.
status: ready
goals:
  - Verificar a escala e a população antes de comparar gráficos
prerequisites:
tags:
canonicalIds:
  - DAT.01.01
  - DAT.01.02
  - DAT.01.03
  - DAT.01.04
  - DAT.01.05
  - DAT.01.06
  - DAT.01.07
  - DAT.01.08
  - DAT.01.09
  - DAT.01.10
---
## Que quantidade o desenho representa?

Uma escola contou quantos alunos chegaram a tempo em dois dias de aula. Na segunda-feira foram 98. Na terça, 100. O jornal dos alunos anuncia a melhora com duas colunas. A segunda tem o dobro da altura da primeira. Antes de procurar algum erro nos dados, examine a marca inicial do eixo vertical.

Um gráfico de barras compara categorias pelo comprimento das barras. A escala precisa ser comum e o zero deve aparecer quando o comprimento representa o valor. Um gráfico de linhas destaca a evolução de uma medida ao longo de uma sequência ordenada.

Num histograma com classes de larguras diferentes, é a área que deve representar a frequência. Por isso a altura é a frequência dividida pela largura.

## Exemplo resolvido

Dois valores, 98 e 100, viram barras de alturas 2 e 4 quando o eixo começa em 96. A segunda parece o dobro. Usando zero como origem, a razão real é $100/98\approx1{,}0204$. O aumento é de cerca de 2,04%.

Mesmo com escala correta, comparar totais pode esconder a população de referência. Dez falhas em mil testes e cinco em cem dão taxas de 1% e 5%.

Uma linha que acompanha uma série de temperaturas entre 27 e 29 graus pode, por sua vez, usar uma escala de 26 a 30 graus. O leitor acompanha a posição dos pontos na escala. As datas também precisam de atenção. Se houve uma medição na segunda, outra na terça e a seguinte na sexta, a distância horizontal do segundo ponto ao terceiro deve ser três vezes a do primeiro ao segundo quando o eixo mede tempo.

## Um histograma com faixas desiguais

Uma turma de 40 alunos mediu o tempo de ida à escola. Agrupando os tempos em minutos, obteve os seguintes resultados. Cada intervalo inclui o limite inferior e exclui o superior. Assim, um tempo de exatos 10 minutos entra apenas na segunda faixa.

| Tempo em minutos | Alunos | Largura | Alunos por minuto |
| --- | --- | --- | --- |
| $[0,10)$ | 10 | 10 | 1 |
| $[10,20)$ | 15 | 10 | $1{,}5$ |
| $[20,50)$ | 15 | 30 | $0{,}5$ |

A segunda e a terceira faixa contêm o mesmo número de alunos. Desenhar retângulos de mesma altura tornaria a área do terceiro três vezes maior. Usando a última coluna como altura, recuperamos as contagens pelas áreas $10\cdot1$, $10\cdot1{,}5$ e $30\cdot0{,}5$. A soma volta a dar 40. Essa altura chama-se densidade de frequência.

:::tente
Quantos alunos levam menos de 30 minutos? É possível ler a resposta exata nesse histograma?
:::resposta
Os 25 das duas primeiras faixas certamente entram na conta. Dos 15 restantes, podem entrar de zero a 15. A densidade da última faixa descreve a faixa toda. A tabela não informa como os tempos se distribuem dentro dela.
:::
