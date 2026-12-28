---
id: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas-tri-02-06
topicId: tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas
title: Domínio, imagem, período e paridade
difficulty: Médio
estimatedMinutes: 15
order: 6
summary: Determinar onde as funções trigonométricas existem e como seus valores se repetem.
status: ready
goals:
  - Determinar onde as funções trigonométricas existem e como seus valores se repetem
prerequisites:
tags:
  - tri-02-06
canonicalIds:
  - TRI.02.06
---
## Repetir um valor e repetir a função

Em um relógio comum, o ponteiro dos minutos passa pela marca das 3 uma vez por hora. Se olharmos apenas a altura da ponta, a leitura da marca das 3 se repetirá meia hora depois, quando o ponteiro estiver no 9. Porém a mesma meia hora leva a altura máxima do 12 até a mínima do 6. Uma coincidência de leituras está longe de garantir que o movimento inteiro se repita nesse intervalo.

O **domínio** reúne as entradas permitidas. A **imagem** reúne os valores atingidos. Um período positivo $T$ preserva o domínio por translação nas duas direções e satisfaz $f(t+T)=f(t)$. O menor período positivo, quando existe, chama-se fundamental.

Seno e cosseno têm domínio real e imagem $[-1,1]$ pelas projeções do círculo. Cada um atinge o máximo uma vez por volta. Logo seu período fundamental é $2\pi$.

A tangente exclui $t=\pi/2+k\pi$, com $k$ inteiro. Toda inclinação real ocorre e se repete após meia-volta. Os zeros consecutivos, separados por $\pi$, mostram que não há período positivo menor.

### O que muda ao inverter o sentido

Refletir no eixo horizontal conserva $x$ e troca $y$ por $-y$. Assim o cosseno é par, o seno e a tangente são ímpares. Por exemplo, $\cos(-\pi/3)=1/2$ e $\sin(-\pi/3)=-\sqrt3/2$.

O fato de dois valores coincidirem não prova periodicidade com aquela diferença. Temos $\sin0=\sin\pi$, mas $\sin(\pi/2)$ e $\sin(3\pi/2)$ são opostos.

### O efeito de alterar o argumento

Em $f(t)=\cos(3t)$, um avanço de $h$ na entrada produz avanço de $3h$ no argumento. Para uma volta completa queremos $3h=2\pi$, logo $h=2\pi/3$. Nenhum avanço positivo menor devolve 1 ao ponto de partida $t=0$. Assim, achamos o período fundamental. A imagem continua a ser $[-1,1]$ porque, quando $t$ percorre a reta, $3t$ também a percorre.

Em $g(t)=2+\sin t$ só mudamos a saída. Somar 2 leva o intervalo $[-1,1]$ a $[1,3]$. A periodicidade se mantém porque a parcela 2 aparece dos dois lados de $g(t+2\pi)=g(t)$.

:::tente
A função $g(t)=2+\sin t$ é par ou ímpar?
:::resposta
Uma função ímpar definida em zero precisa valer zero ali, pois $g(0)=-g(0)$. Aqui $g(0)=2$. Ela tampouco é par, pois $g(\pi/2)=3$ e $g(-\pi/2)=1$.
:::
