---
id: descriptive-dispersion
topicId: descriptive-statistics
title: Amplitude e Dispersão
difficulty: Médio
estimatedMinutes: 18
order: 2
summary: Medir a dispersão em torno da média.
status: ready
goals:
  - Medir a dispersão em torno da média
prerequisites:
tags:
canonicalIds:
  - DAT.02.01
  - DAT.02.02
  - DAT.02.07
  - DAT.02.08
  - DAT.02.09
  - DAT.02.10
---
## Tempos iguais em média, esperas bem diferentes

Um programa executou três tarefas em 4, 4 e 4 segundos. Outro levou 2, 4 e 6 segundos. Ambos gastaram 12 segundos e têm a mesma média. Se cada tarefa precisa terminar em até 5 segundos, só o primeiro cumpriu os três prazos.

A diferença entre os tempos extremos já separa esses dois casos. Mas compare as listas $(2,4,4,4,6)$ e $(2,2,4,6,6)$. Ambas têm média 4 e extremos 2 e 6. A primeira reúne três observações bem no centro. A segunda tem quatro nas pontas.

A amplitude é o maior valor menos o menor. Para levar em conta todas as observações, meça cada desvio em relação à média. Como a soma dos desvios é zero, a média simples desses desvios não distingue dados concentrados de dados dispersos.

Na variância populacional, elevamos os desvios ao quadrado e tomamos a média dos quadrados. A raiz quadrada é o desvio padrão, expresso na unidade original.

## Exemplo resolvido

Os tempos 2, 4 e 6 segundos têm média 4 e amplitude 4. Os desvios são $-2,0,2$, de soma zero. Os quadrados somam 8. Portanto a variância populacional é $8/3$ segundos quadrados e o desvio padrão é $\sqrt{8/3}$ segundos.

Aqui os três tempos são toda a população de interesse. Na estimativa usual da variância populacional por amostra aleatória independente com média desconhecida, usa-se o divisor $n-1$ para $n>1$.

## Por que os desvios se anulam?

Chame a média dos $n$ valores de $\bar x$. Somar os desvios equivale a somar as observações e subtrair a média $n$ vezes. Pela definição da média,

$$
\sum_{i=1}^n(x_i-\bar x)=\sum_{i=1}^n x_i-n\bar x=0.
$$

Tomar o valor absoluto de cada desvio resolveria o problema dos sinais e daria outra medida, o desvio médio absoluto em relação à média. Elevar ao quadrado também impede o cancelamento e dá peso maior aos desvios grandes. Um desvio de 4 contribui com 16, quatro vezes a contribuição de um desvio de 2.

Nas duas listas com cinco observações, a primeira soma de quadrados é $4+0+0+0+4=8$. A segunda dá $4+4+0+4+4=16$. As variâncias populacionais são $8/5$ e $16/5$. O segundo desvio padrão é $\sqrt2$ vezes o primeiro.

## Quanto vale um desvio padrão?

Para comparar uma observação com a média em unidades de desvio padrão, subtraia a média e divida pelo desvio padrão positivo. No segundo programa, o tempo de 6 segundos fica $(6-4)/\sqrt{8/3}=\sqrt{3/2}$ desvios padrão acima da média. Essa medida é chamada **escore padronizado**. Converter tudo para milissegundos multiplica cada desvio por mil. A variância cresce por um fator de um milhão, e sua raiz cresce por mil. O quociente padronizado permanece o mesmo. No primeiro programa, todos os tempos são iguais e essa divisão fica indefinida.

:::tente
Se cada tarefa passar a ter dois segundos adicionais de preparação, como mudam a média e o desvio padrão?
:::resposta
A média aumenta dois segundos. Cada tempo e a média aumentam juntos, logo $(x_i+2)-(\bar x+2)=x_i-\bar x$. Os desvios permanecem iguais, assim como o desvio padrão.
:::

## Por que dividir por um a menos na amostra

Uma máquina produz, com chances iguais, peças de 8 ou 12 gramas. A média do processo é 10 e sua variância é $[(-2)^2+2^2]/2=4$ g². Suponha que um técnico, sem conhecer essa média, retire duas peças de forma independente e queira estimar a variância do processo.

Há quatro amostras ordenadas, cada uma com probabilidade $1/4$. Escreva $\bar x$ para a média das duas peças e $Q$ para a soma dos quadrados dos desvios em torno dessa média.

| Amostra | $\bar x$ | $Q$ | $Q/2$ | $Q/(2-1)$ |
| --- | --- | --- | --- | --- |
| $(8,8)$ | 8 | 0 | 0 | 0 |
| $(8,12)$ | 10 | 8 | 4 | 8 |
| $(12,8)$ | 10 | 8 | 4 | 8 |
| $(12,12)$ | 12 | 0 | 0 | 0 |

Em média sobre as quatro amostras, $Q/2$ fornece $(0+4+4+0)/4=2$ g², metade da variância procurada. Já $Q/(2-1)$ fornece 4 g² em média. Curiosamente, nenhuma amostra individual da última coluna dá 4. Um **estimador não enviesado** é uma regra cujo valor esperado coincide com a quantidade procurada. Essa propriedade se refere à média sobre os sorteios.

### O efeito de escolher o centro depois de pesar

Para os valores $x_1,\ldots,x_n$ e qualquer número $m$, escreva $x_i-m=(x_i-\bar x)+(\bar x-m)$. Eleve ao quadrado e some. O termo cruzado desaparece porque a soma dos desvios em torno de $\bar x$ é zero. Resulta

$$
\sum_{i=1}^n(x_i-m)^2
=\sum_{i=1}^n(x_i-\bar x)^2+n(\bar x-m)^2.
$$

Escolher a própria média dos dados para centro sempre diminui a soma ou a conserva. Quando $m$ é a média verdadeira da população, a diferença $n(\bar x-m)^2$ mede exatamente quanto se perdeu ao estimar o centro com a própria amostra.

### A correção para qualquer tamanho de amostra

Considere agora variáveis $X_1,\ldots,X_n$ independentes, com a mesma distribuição, média $\mu$ e variância finita $\sigma^2$. A letra maiúscula representa o valor ainda sujeito ao sorteio. Como na aula de probabilidade finita, $E$ indica média ponderada pelas chances. Denote por $\bar X$ a média da amostra.

Precisamos calcular $E[(\bar X-\mu)^2]$. Ao elevar a soma dos $X_i-\mu$ ao quadrado, surgem $n$ quadrados, cada qual de esperança $\sigma^2$, e os produtos com índices distintos. A independência permite separar suas esperanças. No caso discreto, a razão é que a chance conjunta de dois valores se decompõe no produto das duas chances. A soma dupla de produtos se transforma no produto das somas pela distributividade. Assim, para $i\ne j$,

$$
E[(X_i-\mu)(X_j-\mu)]
=E[X_i-\mu]E[X_j-\mu]=0.
$$

A divisão por $n$ na média aparece ao quadrado, portanto $E[(\bar X-\mu)^2]=n\sigma^2/n^2=\sigma^2/n$. Volte à identidade anterior com $m=\mu$. Tomando esperanças nos dois lados, obtemos

$$
E(Q)=n\sigma^2-n\frac{\sigma^2}{n}=(n-1)\sigma^2.
$$

Para $n>1$, dividir $Q$ por $n-1$ compensa exatamente a perda média. Se quisermos apenas descrever a dispersão dos próprios $n$ dados, a variância descritiva continua sendo $Q/n$. Quando $\mu$ é conhecida de outra fonte e se medem os desvios em torno dela, a média dos $n$ quadrados também estima $\sigma^2$ sem viés. A prova da correção supôs independência. Um sorteio sem reposição numa população finita requer examinar de novo essa hipótese.

:::tente
Na máquina do exemplo, o desvio padrão do processo é 2 g. A raiz quadrada da última coluna também estima o desvio padrão sem viés?
:::resposta
As quatro raízes são $0,\sqrt8,\sqrt8,0$. Sua esperança é $2\sqrt8/4=\sqrt2$ gramas, menor que 2. A correção garante a média desejada para a variância. Extrair uma raiz antes de tirar a média muda a conta.
:::

:::tente
As leituras 4, 5 e 9 são todos os resultados de um dia e também uma amostra independente de um processo estável. Calcule as duas variâncias e indique a pergunta respondida por cada uma.
:::resposta
A média é 6 e a soma dos quadrados dos desvios é $4+1+9=14$. Para descrever o dia, a variância vale $14/3$. Para estimar a variância desconhecida do processo sob as hipóteses da prova, usamos $14/(3-1)=7$. Os dados são os mesmos, mas o segundo cálculo procura corrigir o efeito de estimar a média do processo.
:::
