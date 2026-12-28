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

## O que se pode fazer com uma medida

No cadastro de uma corrida aparecem o número do atleta, sua classificação, a temperatura no início da prova e o tempo de percurso. Os quatro campos podem conter o mesmo algarismo. Somar ou comparar esses números tem sentidos diferentes em cada coluna.

**Escala nominal.** O número da camiseta identifica uma pessoa. Trocar os números por nomes preserva as informações de identidade. Podemos contar repetições e procurar a categoria mais frequente. A média dos números de inscrição não caracteriza os atletas.

**Escala ordinal.** O terceiro colocado chegou antes do quarto. A diferença entre as posições 3 e 4 é a mesma que entre 4 e 5. Os intervalos de tempo podem ser de um segundo em um caso e de dez minutos no outro. A ordem permite identificar o elemento central de uma lista ordenada. A distância numérica entre os códigos não mede a distância entre os desempenhos.

**Escala intervalar.** Uma subida de 10 para 15 graus Celsius tem a mesma amplitude que uma subida de 25 para 30 graus Celsius. O zero é uma referência escolhida. Somar 273,15 a cada leitura para passar a kelvin preserva a diferença de cinco unidades, mas altera os quocientes. Dizer que 20 °C é o dobro de 10 °C não descreve uma razão de temperaturas absolutas.

**Escala de razão.** O tempo de percurso tem um zero que corresponde a duração nula. Em 40 minutos transcorre o dobro do tempo de 20 minutos. Converter para segundos multiplica as duas leituras por 60 e conserva essa razão.

:::tente
Uma tabela registra o horário de largada, o tempo gasto e uma avaliação da pista de 1 (péssima) a 5 (ótima). Em qual coluna faz sentido falar em dobro? Que cuidado se deve tomar com os horários?
:::resposta
A duração é uma medida de razão. Os horários no mesmo dia, medidos desde a meia-noite, permitem calcular diferenças, mas mudar a origem do relógio altera os quocientes. Se a prova atravessar a meia-noite, registre também a data. As notas ordenam opiniões, sem garantir que a passagem de 1 a 2 represente a mesma melhora que a de 4 a 5.
:::

## Como organizar uma pesquisa por amostragem

Uma escola com 600 alunos quer saber qual fração deles leva mais de meia hora para chegar às aulas. Entrevistar apenas quem já chegou às sete da manhã pode excluir justamente os trajetos mais demorados. A primeira decisão é quem deve ter oportunidade de responder.

A **população** será o conjunto dos 600 matriculados nesta semana. A unidade observada é o aluno. Definimos a pergunta com um critério que todos possam repetir. “Na última vez em que você veio à escola, quantos minutos se passaram entre sair de casa e entrar pelo portão?” Quem respondeu 30 fica fora de “mais de 30”. Para quem ainda não fez esse percurso, registramos a ausência de informação.

A secretaria dispõe de uma lista sem duplicatas, com 420 alunos de manhã e 180 à tarde. Chamamos essa lista de cadastro da pesquisa. Se cada pessoa responde, fazemos um censo. Para entrevistar 60 pessoas, podemos embaralhar a lista ao acaso e tomar as 60 primeiras, sem repetir nomes. Nessa **amostra aleatória simples**, todo grupo de 60 tem a mesma chance. A proporção observada pode variar de um sorteio para outro, mesmo sem erro na coleta.

### Conservar a participação de cada turno

Podemos dividir a lista por turno e sortear separadamente. Esses grupos são os **estratos**. Como $420/600=70\%$, destinamos $0{,}70\cdot60=42$ vagas à manhã e 18 à tarde. Cada aluno continua com chance de seleção de um em dez. A presença de ambos os turnos fica garantida.

Se 14 dos 42 e 9 dos 18 ultrapassam meia hora, a estimativa é $23/60\approx38{,}3\%$. O grupo maior tem mais peso na estimativa. De fato,

$$
\frac{420}{600}\frac{14}{42}+\frac{180}{600}\frac9{18}
=\frac{14+9}{60}.
$$

Se o objetivo fosse comparar os turnos, poderíamos sortear 30 de cada. A estimativa para a escola ainda teria de usar os pesos de 70% e 30%. Nesse desenho, a soma direta das respostas favoráveis dividida por 60 daria a cada turno metade do peso.

### Da entrevista ao relatório

Antes do sorteio definitivo, teste a pergunta com poucos alunos e confira se contam também o tempo de espera pelo ônibus. Registre o procedimento de seleção e o período de coleta. Procure novamente quem faltou no primeiro dia. Substituir ausentes pelos colegas mais próximos muda a seleção. Guarde os nomes separados das respostas, colete apenas o necessário e divulgue os totais por grupo.

Se houver respostas ausentes, informe quantas foram em cada turno. Uma amostra maior costuma reduzir a variação devida ao sorteio, mas repetir a entrevista só no portão às sete mantém a falha de cobertura. A estimativa diz respeito à escola e ao período estudados. Não prova que mudar o turno de um aluno alteraria o trajeto dele.

:::tente
Foram sorteados 30 alunos por turno. Ultrapassam meia hora 12 da manhã e 18 da tarde. Estime a proporção da escola. O que a divisão $30/60$ estaria estimando?
:::resposta
As proporções são $12/30=40\%$ e $18/30=60\%$. Ponderando pelos tamanhos dos turnos, temos $0{,}7\cdot0{,}4+0{,}3\cdot0{,}6=0{,}46$. Estimamos 46% na escola. O resultado de 50% é a média com pesos iguais por turno. Ele se aplicaria à experiência de sortear primeiro um turno com chance de metade e depois um aluno daquele turno.
:::

:::tente
No sorteio proporcional original, 54 dos 60 selecionados responderam. Desses 54, 21 levam mais de meia hora. Que limites podemos afirmar para a fração entre os 60 selecionados?
:::resposta
No menor caso, nenhuma das seis respostas ausentes seria favorável. A fração seria $21/60=35\%$. No maior, todas seriam favoráveis e a fração seria $27/60=45\%$. Esses limites cobrem as respostas possíveis dos 60. Os outros 540 alunos da população não foram observados, portanto os limites não são uma garantia sobre a escola.
:::

## Exercícios sugeridos

1. Em uma tabela, as frequências são $8$, $12$, $5$ e $15$. Qual é o total?
2. Se $9$ de $30$ alunos escolheram xadrez, qual é a frequência relativa em porcentagem?
3. Crie uma tabela com o número de horas que você estudou em cinco dias.
4. Transforme sua tabela em um gráfico de barras.
5. Explique quando é melhor usar gráfico de barras e quando é melhor usar gráfico de linhas.
