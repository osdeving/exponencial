---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-02
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Arcos orientados
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Reconhecer arcos com a mesma extremidade e números diferentes de voltas.
status: ready
goals:
  - Reconhecer arcos com a mesma extremidade e números diferentes de voltas
prerequisites:
tags:
  - tri-02-02
canonicalIds:
  - TRI.02.02
---
## Um mesmo ponto de chegada

Imagine um botão giratório com uma seta. Partindo da direção horizontal para a direita, um giro de $90^\circ$ para a esquerda leva a seta para cima. Um giro de $270^\circ$ para a direita também. A posição final, por si só, não informa qual movimento ocorreu.

Fixe o início em $(1,0)$ na circunferência de raio $1$ centrada na origem. Adotamos medidas positivas para o percurso anti-horário e negativas para o horário. A medida orientada conserva a informação sobre o sentido e o número de voltas.

Os números $\alpha$ e $\beta$ levam ao mesmo ponto exatamente quando $\alpha-\beta=2k\pi$ para algum inteiro $k$. De fato, percorrer a diferença permite voltar ao ponto inicial, o que exige um número inteiro de voltas completas.

### Uma volta para trás

Para representar $-7\pi/3$ no intervalo $[0,2\pi)$, some uma volta. Obtemos $-\pi/3$, ainda negativo. Somando mais $2\pi$, chegamos a $5\pi/3$. Os dois extremos coincidem, embora os percursos sejam diferentes.

O intervalo é fechado à esquerda e aberto à direita para que o ponto $(1,0)$ tenha um só representante, o número zero.

### Recuperar o número de voltas

Um motor registrou um giro de $17\pi/4$. Para medir em voltas, dividimos por $2\pi$. Obtemos $17/8=2+1/8$. A parte inteira indica duas voltas completas. A fração restante corresponde a $(1/8)2\pi=\pi/4$. A decomposição

$$
\frac{17\pi}{4}=2\cdot2\pi+\frac{\pi}{4}
$$

indica ao mesmo tempo o movimento e a posição final. Todos os giros que terminam nessa direção são dados por $\pi/4+2k\pi$, com $k$ inteiro. Tomar $k=-1$ produz $-7\pi/4$, uma volta em sentido contrário seguida de um oitavo de volta positiva.

O mesmo cálculo explica a escolha do intervalo $[0,2\pi)$. Se duas medidas distintas desse intervalo representassem a mesma direção, o módulo da diferença seria simultaneamente menor que uma volta e um múltiplo positivo de uma volta. Isso é impossível.

### O que acontece junto ao zero

Ao passar de $350^\circ$ para $10^\circ$ no sentido positivo, a variação é de $20^\circ$ se não houver voltas extras. Subtrair as leituras diretamente dá $-340^\circ$. Esse é outro giro possível, mas em sentido oposto. Para obter a pequena variação positiva, escreva a leitura final como $370^\circ$ antes de subtrair. É o cuidado exigido, por exemplo, ao calcular deslocamentos com um sensor que só informa direções.

:::tente
Um sensor registra $20^\circ$ e depois $350^\circ$. Sabemos que o giro entre as leituras foi menor que meia-volta em módulo. Qual foi o giro orientado?
:::resposta
A diferença direta dá $330^\circ$, incompatível com a informação. Subtraindo uma volta inteira, obtemos $330^\circ-360^\circ=-30^\circ$. Foi um giro horário. Sem o limite de meia-volta, as duas leituras deixariam várias possibilidades.
:::
