---
id: age-04-conicas-age-04-02
topicId: age-04-conicas
title: Elipse: definição e equação
difficulty: Médio
estimatedMinutes: 15
order: 2
summary: Deduzir a equação da elipse a partir da soma das distâncias focais.
status: ready
goals:
  - Deduzir a equação da elipse a partir da soma das distâncias focais
prerequisites:
tags:
  - age-04-02
canonicalIds:
  - AGE.04.02
---
## Elipse: definição e equação

Prenda as extremidades de um barbante de comprimento $2a$ aos focos $(-c,0)$ e $(c,0)$, com $0<c<a$. Mantendo o fio esticado com um lápis, a ponta descreve a **elipse**. As distâncias $d_1,d_2$ aos focos somam $2a$.

Como $d_1^2-d_2^2=(x+c)^2-(x-c)^2=4cx$, dividir por $d_1+d_2=2a$ dá $d_1-d_2=2cx/a$. Somando as relações, segue $d_1=a+cx/a$.

Substitua em $d_1^2=(x+c)^2+y^2$. Os termos $2cx$ se cancelam. Reorganizando, obtemos $(a^2-c^2)x^2/a^2+y^2=a^2-c^2$. Escrevendo $b^2=a^2-c^2$, chegamos a $x^2/a^2+y^2/b^2=1$. O caminho inverso é válido porque $\lvert x\rvert\le a$ garante $a\pm cx/a>0$.

### O ponto mais alto

Se $a=5$ e $c=3$, então $b=\sqrt{25-9}=4$. A maior ordenada ocorre em $x=0$, pois o termo $x^2/25$ nada consome da soma. Em $(0,4)$, cada foco dista $5$ e a soma é $10$.

Com fio exatamente igual à separação dos focos, restaria o segmento entre eles. Por isso se exige $a>c$.

### Como marcar os focos de um canteiro

Um jardineiro quer traçar uma elipse de $10$ m de comprimento e $6$ m de largura. Tem dois pinos e um cordão com uma ponta presa a cada pino. O comprimento total do canteiro é $2a$, portanto $a=5$. A largura é $2b$, logo $b=3$. Falta descobrir a separação dos pinos.

Examine primeiro a posição do lápis no ponto mais alto da figura. Por simetria, os dois pedaços de fio têm comprimentos iguais. Como a soma deve ser $10$, cada um mede $5$. Ao traçar a perpendicular do lápis à linha dos pinos, obtemos um triângulo retângulo com hipotenusa $5$, altura $3$ e base $c$. Então $c^2=25-9=16$ e $c=4$.

O jardineiro mede $4$ m para cada lado do centro e finca os pinos a $8$ m um do outro. Na extremidade direita do canteiro, os dois pedaços do cordão medem $9$ e $1$ m. A soma continua sendo $10$. Essa conferência explica por que o cordão reto de ponta a ponta deve ter o comprimento do eixo maior, embora os pinos fiquem bem mais perto entre si.

:::tente
Com o mesmo cordão de $10$ m, aproxime os pinos até que distem $6$ m. Qual será a largura?
:::resposta
A distância de cada foco ao centro cai para $3$. Agora $b^2=25-9=16$, de modo que o canteiro passa a ter $8$ m de largura.
:::
