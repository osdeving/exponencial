---
id: age-05-vetores-age-05-01
topicId: age-05-vetores
title: Segmento orientado
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Distinguir o comprimento de um segmento do deslocamento orientado.
status: ready
goals:
  - Distinguir o comprimento de um segmento do deslocamento orientado
prerequisites:
tags:
  - age-05-01
canonicalIds:
  - AGE.05.01
---
## Segmento orientado

Um segmento comum tem dois extremos. Quando escolhemos de qual deles partimos e em qual chegamos, obtemos um **segmento orientado**. Escrevemos $\overrightarrow{AB}$ para indicar origem em $A$ e extremidade em $B$.

Na reta numérica, o deslocamento é a coordenada final menos a inicial. Isso decorre da condição $a+d=b$ que o deslocamento $d$ precisa satisfazer. O comprimento, sempre não negativo, é $\lvert b-a\rvert$.

### De uma marca à outra

Saindo da marca $7$ para a marca $-2$, o deslocamento vale $-2-7=-9$. Voltando, o deslocamento é $7-(-2)=9$. O percurso acumulado tem comprimento $18$, mas o deslocamento total é zero.

Trocar os extremos conserva a distância, mas inverte a seta. O único deslocamento igual ao oposto de si mesmo é o nulo.

### O que se perde ao registrar apenas as distâncias

O painel de um elevador mostra que a cabine partiu do segundo andar, subiu até o nono e depois desceu ao quinto. Se cada intervalo entre andares mede $3$ m, os deslocamentos são $3(9-2)=21$ m e $3(5-9)=-12$ m, escolhendo como positivo o sentido de subida.

Na soma $3(9-2)+3(5-9)$, o $9$ da primeira chegada se cancela com o $9$ da partida seguinte. Restam $3(5-2)=9$ m. Para explicar onde a cabine terminou em relação ao início, podemos esquecer a parada intermediária. Para calcular quanto o cabo se moveu em um sistema simples de içamento, interessa todo o percurso da cabine, $21+12=33$ m.

Um registro que trouxesse apenas “$21$ m, depois $12$ m” seria insuficiente para recuperar o andar final. Se a cabine subisse nas duas etapas, teria percorrido os mesmos $33$ m e chegado ao décimo terceiro andar.

Também poderíamos escolher como positivo o sentido de descida. Nesse caso os dois deslocamentos seriam $-21$ e $12$, com soma $-9$. A troca de convenção altera os sinais nas contas, preservando a conclusão física de que a cabine terminou três andares acima da partida.

:::tente
A cabine desce do quinto ao subsolo, situado um andar abaixo do térreo. Com o térreo em $0$, qual é o deslocamento em metros no eixo orientado para cima?
:::resposta
A posição final é $-1$. A diferença dos andares é $-1-5=-6$, logo o deslocamento vale $-18$ m.
:::
