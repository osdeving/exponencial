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

## Construir e comparar polígonos de frequência

Dois grupos mediram o tempo necessário para concluir a mesma atividade. A turma A tem 20 alunos e a turma B, 40. Agrupamos os tempos em intervalos de dez minutos. Para comparar as distribuições das duas turmas no mesmo desenho, cada contagem deve ser dividida pelo tamanho da respectiva turma.

| Tempo (min) | Centro | Alunos de A | Alunos de B | Fração em A | Fração em B |
| --- | --- | --- | --- | --- | --- |
| $[10,20)$ | 15 | 2 | 8 | 10% | 20% |
| $[20,30)$ | 25 | 8 | 8 | 40% | 20% |
| $[30,40)$ | 35 | 6 | 12 | 30% | 30% |
| $[40,50)$ | 45 | 4 | 12 | 20% | 30% |

O **polígono de frequência** usa como abscissa o ponto médio de cada classe e como ordenada sua frequência. Na turma A, o segundo ponto é $(25,40\%)$. A posição $25=(20+30)/2$ representa toda a classe. Não sabemos quantos desses oito alunos gastaram exatamente 25 minutos.

Ligue os pontos de classes vizinhas por segmentos. Para fechar o desenho, podemos imaginar duas classes vazias de mesma largura, uma de cada lado. Seus pontos médios ficam em 5 e 55 minutos. Como se usaram frequências relativas, a comparação é entre parcelas de cada turma.

![Polígonos de frequência das turmas A e B. O pico de A está entre 20 e 30 minutos. Em B, as duas últimas classes empatam.](/content-assets/dados/poligonos-frequencia.svg)

Na classe centrada em 25, as turmas empatam em número de alunos. A porcentagem em A é o dobro da de B. Na classe seguinte ocorre o inverso quanto à conclusão da comparação. A turma B tem o dobro de alunos, mas a mesma proporção. Os segmentos ligam resumos de classes, de modo que não se pode ler a altura do segmento em 28 como a frequência de um tempo exato.

### A ligação com o histograma

Se um histograma tiver classes de mesma largura $h$, marque o meio da borda superior de cada barra. Unindo os pontos e fechando nas duas classes vazias, obtemos o polígono. A área sob cada segmento é a de um trapézio, de largura $h$ e altura média igual à média das duas ordenadas vizinhas. Ao somar as áreas, cada ordenada interior entra duas vezes com peso $h/2$. O resultado é a soma das áreas dos retângulos.

Esse argumento usou larguras iguais. Para as faixas desiguais do percurso até a escola, o histograma anterior, com a frequência representada pela área, preserva melhor a informação sobre as contagens.

:::tente
Reúna as turmas numa única distribuição. Qual deve ser a ordenada relativa sobre 25 minutos? E sobre 35? Por que a média simples das ordenadas falha em uma delas?
:::resposta
São 60 pessoas ao todo. Sobre 25 minutos a frequência é $(8+8)/60=4/15$, cerca de 26,7%. A média simples de 40% e 20% daria 30%, atribuindo às turmas o mesmo tamanho. Sobre 35 minutos obtemos $(6+12)/60=30\%$. Como os dois grupos já tinham 30%, qualquer ponderação pelos tamanhos produziria a mesma porcentagem.
:::
