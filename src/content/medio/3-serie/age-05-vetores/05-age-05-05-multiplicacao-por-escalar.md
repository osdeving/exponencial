---
id: age-05-vetores-age-05-05
topicId: age-05-vetores
title: Multiplicação por escalar
difficulty: Médio
estimatedMinutes: 15
order: 5
summary: Prever o efeito de um fator real no comprimento e no sentido de uma seta.
status: ready
goals:
  - Prever o efeito de um fator real no comprimento e no sentido de uma seta
prerequisites:
tags:
  - age-05-05
canonicalIds:
  - AGE.05.05
---
## Multiplicação por escalar

Se $v=(a,b)$ e $k$ é um número real, definimos $kv=(ka,kb)$. Para $k$ inteiro positivo, a regra coincide com somar $v$ a si mesmo $k$ vezes. Para $k=1/2$, fornece o deslocamento até o ponto médio.

Pelo cálculo do comprimento, $\lVert kv\rVert=\sqrt{k^2(a^2+b^2)}=\lvert k\rvert\lVert v\rVert$. Com $v\ne0$, um fator positivo conserva o sentido, um negativo o inverte e o fator zero anula a seta.

### Um ponto no segmento

Se $A=(2,4)$ e $B=(10,0)$, o deslocamento total é $(8,-4)$. Para avançar três quartos do caminho, multiplique por $3/4$, obtendo $(6,-3)$. Somando a origem, chegamos a $(8,1)$.

O vetor $(6,-3)$ indicava quanto andar. Só seria o ponto de chegada se a caminhada começasse na origem das coordenadas.

### Reconhecer quando três pontos estão alinhados

Mantenha $A=(2,4)$ e $B=(10,0)$. Um ponto $P$ está na reta que passa por eles quando existe um mesmo número real $k$ que transforma o deslocamento de $A$ até $B$ no deslocamento de $A$ até $P$. Para $P=(14,-2)$, procuramos $k$ tal que $(12,-6)=k(8,-4)$.

Na primeira coordenada encontramos $k=12/8=3/2$. Na segunda, $(-6)/(-4)=3/2$ confirma o resultado. Como $k>1$, já passamos de $B$. Para $P=(14,2)$, a primeira coordenada continuaria pedindo $3/2$, mas a segunda exigiria $1/2$. Esse ponto fica fora da reta.

O procedimento precisa de um pequeno ajuste quando uma componente do vetor original vale zero. Todo múltiplo de $(0,5)$ tem a primeira componente nula. Para obter $(0,-3)$, determine o fator pela segunda componente, $k=-3/5$. Assim evitamos a divisão $0/0$.

A multiplicação por um número também se distribui sobre a soma. Para $u=(a,b)$ e $v=(c,d)$, ampliar $u+v$ produz $(k(a+c),k(b+d))$. Distribuindo em cada coordenada, recuperamos $ku+kv$. Por isso um desenho ampliado conserva o fechamento dos caminhos que retornam à partida.

:::tente
Na reta de $A$ e $B$, que ponto corresponde a $k=-1/2$?
:::resposta
O deslocamento é $(-4,2)$. Saindo de $A$, chegamos a $(-2,6)$, no prolongamento do segmento para o lado de $A$.
:::
