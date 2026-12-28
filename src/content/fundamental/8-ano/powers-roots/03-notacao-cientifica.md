---
id: scientific-notation
topicId: powers-roots
title: Notação Científica
difficulty: Médio
estimatedMinutes: 18
order: 3
summary: Normalizar medições, operar em potências de dez e determinar a ordem de grandeza.
status: ready
goals:
  - Escrever em notação científica
  - Comparar ordens de grandeza
  - Ler dados reais
prerequisites:
  - Potências com expoentes inteiros
  - Leitura de números decimais
tags:
  - notacao-cientifica
  - potencias-de-10
  - ordem-de-grandeza
canonicalIds:
  - NUM.10.09
  - NUM.10.10
  - NUM.10.11
  - NUM.10.12
---
## O que a vírgula tem a ver com o expoente

O número $734\,000$ pode ser escrito como $734\cdot10^3$, $73{,}4\cdot10^4$ ou $7{,}34\cdot10^5$. A cada divisão do primeiro fator por dez, multiplicamos o segundo por dez. O produto não muda.

Em **notação científica normalizada**, escolhemos a escrita $c\cdot10^n$ com $n$ inteiro e $1\le\lvert c\rvert<10$. Entre as três formas acima, só a última atende à convenção.

Por que a escolha é única? Se aumentarmos o expoente em uma unidade, o módulo do coeficiente normalizado cairá abaixo de $1$. Diminuindo o expoente em uma unidade, ele atingirá pelo menos $10$. O número zero não admite coeficiente nesse intervalo e costuma ser escrito simplesmente $0$.

### Números pequenos e números negativos

Em $0{,}000341$, o primeiro algarismo não nulo ocupa a quarta casa decimal. Multiplicar o número por $10^4$ dá $3{,}41$. Para desfazer essa multiplicação, usamos $10^{-4}$. Assim $0{,}000341=3{,}41\cdot10^{-4}$.

Um expoente negativo diminui o tamanho do fator de escala. Ele não determina o sinal do número. Por exemplo, $-0{,}02=-2\cdot10^{-2}$, enquanto $0{,}02=2\cdot10^{-2}$.

### Somar exige a mesma unidade

Somar $4\cdot10^5$ a $3\cdot10^4$ equivale a somar quarenta dezenas de milhar a três dezenas de milhar. Pela distributiva,

$$
40\cdot10^4+3\cdot10^4=43\cdot10^4=4{,}3\cdot10^5.
$$

Na multiplicação, podemos agrupar os coeficientes e as potências separadamente. Assim $(6\cdot10^3)(4\cdot10^{-5})=24\cdot10^{-2}=2{,}4\cdot10^{-1}$. A última passagem normaliza o resultado.

Na divisão por um número não nulo, dividimos os coeficientes e subtraímos os expoentes. Em $(3\cdot10^2)/(6\cdot10^{-1})$, o resultado é $0{,}5\cdot10^3=5\cdot10^2$.

### Qual potência de dez fica mais perto?

Adotamos como **ordem de grandeza** de um número não nulo a potência de dez mais próxima de seu módulo em escala multiplicativa. Em caso de empate, escolhemos a maior. Outra convenção encontrada em textos escolares usa diretamente $10^n$ da forma normalizada. Por isso convém declarar a escolha.

Para $c\cdot10^n$ positivo e normalizado, a distância em fatores até a potência inferior é $c$. Até a seguinte é $10/c$. No empate, $c=10/c$, ou seja, $c^2=10$.

- Se $\lvert c\rvert^2<10$, a ordem é $10^n$.
- Se $\lvert c\rvert^2\ge10$, a ordem é $10^{n+1}$.

Esse teste evita arredondar $\sqrt{10}$. Para $3{,}41\cdot10^{-4}$, o quadrado de $3{,}41$ vale $11{,}6281$, acima de $10$. A ordem de grandeza é portanto $10^{-3}$, embora o expoente da escrita normalizada seja $-4$.

### Estimar o tamanho de um arquivo

Uma câmera gera $2{,}4\cdot10^6$ pixels por imagem. Se cada pixel ocupa 3 bytes e guardamos $5\cdot10^3$ imagens sem compressão, os dados dos pixels ocupam

$$
(2{,}4\cdot10^6)\cdot3\cdot(5\cdot10^3)
=36\cdot10^9=3{,}6\cdot10^{10}\text{ bytes}.
$$

Usando $1\text{ GB}=10^9$ bytes, são 36 GB. Em uma conta de capacidade, é preciso informar a unidade. Um gibibyte, escrito GiB, equivale a $2^{30}$ bytes. Como $2^{30}>10^9$, o número que expressa o mesmo arquivo em GiB será menor que 36.

:::tente
Uma conexão transfere $4\cdot10^7$ bytes por segundo. Em quanto tempo transfere todos esses dados, mantendo o ritmo?
:::resposta
Divida o tamanho pela taxa. As unidades de bytes se cancelam e restam segundos. Obtemos $(3{,}6/4)\cdot10^{10-7}=0{,}9\cdot10^3=900$ segundos, ou 15 minutos.
:::
