---
id: stats-tables
topicId: statistics-probability
title: Tabelas e Gráficos
difficulty: Fácil
estimatedMinutes: 14
order: 1
summary: Organiza dados e interpreta representações visuais.
status: ready
goals:
  - Ler tabelas
  - Interpretar gráficos
  - Comparar categorias
prerequisites:
  - Leitura de números naturais
  - Porcentagem básica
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
---
## Da lista de respostas à tabela

A professora perguntou a vinte estudantes qual era sua matéria favorita. Cada um indicou uma única matéria. Para ler as respostas em voz alta, basta a lista da turma. Para descobrir se Português recebeu mais votos que Ciências, interessa contar quantas vezes cada resposta apareceu.

Comece uma linha para cada matéria. Ao ler uma ficha, faça um risco na linha correspondente e separe a ficha já lida. O número de riscos é a **frequência absoluta** da resposta. Dividindo essa contagem pelo total de fichas, obtemos a **frequência relativa**.

| Matéria | Estudantes | Fração do total | Porcentagem |
| --- | --- | --- | --- |
| Matemática | 6 | $6/20$ | 30% |
| Português | 4 | $4/20$ | 20% |
| Ciências | 5 | $5/20$ | 25% |
| História | 3 | $3/20$ | 15% |
| Geografia | 2 | $2/20$ | 10% |
| Total | 20 | $20/20$ | 100% |

Cada pessoa vale $1/20$ da turma, ou 5%. Assim, os seis votos da primeira linha correspondem a $6\cdot5\%=30\%$. A coluna de contagens deve somar 20 porque cada estudante contribuiu exatamente uma vez. Se a pergunta admitisse duas matérias por pessoa, a soma dos votos poderia ultrapassar 20.

Em outra turma, oito dos quarenta estudantes escolheram Matemática. Há mais votos do que na primeira, mas a preferência proporcional caiu para $8/40=20\%$. Para comparar turmas de tamanhos diferentes, a escolha da coluna faz diferença.

## Contar até certo valor

Em outra pergunta, 3 estudantes disseram ter lido zero livros no mês, 8 leram um, 5 leram dois e 4 leram três. Para saber quantos leram **até dois** livros, somamos as contagens de zero, um e dois. A frequência acumulada é $3+8+5=16$, ou $16/20=80\%$. Isso faz sentido porque o número de livros tem uma ordem natural. Para matérias favoritas, “até Ciências” dependeria da ordem arbitrária das linhas.

## O que se lê no comprimento de uma barra

![Gráfico de barras com horas de estudo na semana](/content-assets/fundamental/bar-chart-study-hours.svg)

No eixo horizontal localizamos os dias. A escala vertical informa quantas horas correspondem a cada altura. Na quinta-feira, a barra mais alta alcança 4 horas. Se a escala estivesse em minutos, o mesmo tempo apareceria como 240.

Num gráfico de barras que começa em zero, duas horas ocupam metade do comprimento de quatro horas. Começar o eixo em uma hora faria as barras medirem uma e três divisões. O desenho sugeriria uma razão de três para um.

## Variação no tempo

| Mês | Temperatura média |
| --- | --- |
| Janeiro | $28^\circ$C |
| Fevereiro | $29^\circ$C |
| Março | $27^\circ$C |
| Abril | $25^\circ$C |

Marque os meses em ordem, um ponto por média, e ligue os vizinhos por segmentos. A linha sobe um grau até fevereiro e cai quatro até abril. Entre janeiro e abril, a queda foi de três graus. Cada ponto resume um mês inteiro. Não podemos concluir que a temperatura caiu em todos os dias de março.

## Do percentual à fatia do círculo

Um estudante distribuiu seu tempo livre entre esportes, jogos, leitura e vídeos, sem contar a mesma hora em duas atividades. Os percentuais foram 25%, 35%, 15% e 25%. Num gráfico de setores, a volta inteira de $360^\circ$ representa 100% do tempo. A cada 1% cabem $360^\circ/100=3{,}6^\circ$. O setor dos jogos medirá $35\cdot3{,}6^\circ=126^\circ$.

:::tente
Quanto mede o setor da leitura? Confira se os quatro setores completam a volta.
:::resposta
A leitura ocupa $15\cdot3{,}6^\circ=54^\circ$. Esportes e vídeos ocupam um quarto de volta cada. Somando, $90^\circ+126^\circ+54^\circ+90^\circ=360^\circ$.
:::

## Exercícios sugeridos

1. Em uma tabela, as frequências são $8$, $12$, $5$ e $15$. Qual é o total?
2. Se $9$ de $30$ alunos escolheram xadrez, qual é a frequência relativa em porcentagem?
3. Crie uma tabela com o número de horas que você estudou em cinco dias.
4. Transforme sua tabela em um gráfico de barras.
5. Explique quando é melhor usar gráfico de barras e quando é melhor usar gráfico de linhas.
