---
id: geo-06-circunferencia-e-circulo-geo-06-06
topicId: geo-06-circunferencia-e-circulo
title: Tangência
difficulty: Médio
estimatedMinutes: 14
order: 6
summary: Derivar a igualdade dos segmentos tangentes traçados de um ponto exterior.
status: ready
goals:
  - Derivar a igualdade dos segmentos tangentes traçados de um ponto exterior
prerequisites:
tags:
  - geo-06-06
canonicalIds:
  - GEO.06.06
---
## Tangência

De $P$ exterior ao círculo partem duas tangentes com contatos $A$ e $B$. Os raios $OA$ e $OB$ são perpendiculares às respectivas tangentes. Nos dois triângulos retângulos, a hipotenusa é $OP$ e um cateto é $r$.

Por Pitágoras, $PA^2=OP^2-r^2=PB^2$. Como comprimentos não são negativos, $PA=PB$. Essa é uma forma de obter distâncias sem localizar os pontos de contato.

### Cabos de mesmo comprimento

O ponto de amarração dista $13$ m do centro de um tanque de raio $5$ m. Cada cabo reto e tangente até o contato mede $\sqrt{13^2-5^2}=12$ m. Para os dois trechos são necessários $24$ m.

Se $OP<r$, a expressão sob a raiz é negativa. Um ponto interior não admite reta tangente passando por ele.

### Construir os pontos de contato

Trace o segmento $OP$ e marque seu ponto médio $M$. Com centro em $M$ e raio $MO$, desenhe outra circunferência. O segmento $OP$ é um diâmetro dessa nova figura. Chame um dos encontros das duas circunferências de $A$.

O ângulo $OAP$ é um ângulo inscrito na segunda circunferência e vê um diâmetro. Portanto mede $90^\circ$. Na circunferência original, $OA$ é um raio e $PA$ lhe é perpendicular. Assim a distância do centro à reta $PA$ é precisamente o raio. Isso garante que a reta toca a circunferência apenas em $A$.

Para ver que nenhum contato ficou de fora, tome uma tangente qualquer de $P$ com contato $T$. O triângulo $OTP$ é retângulo em $T$. O ponto médio da hipotenusa equidista dos três vértices. Podemos verificar essa propriedade completando o triângulo num retângulo e observando suas diagonais iguais. Logo $MT=MO$ e o ponto $T$ aparece também na segunda circunferência.

:::tente
Se o ponto exterior ficar a 10 cm do centro e a 8 cm de cada contato, qual abertura usar para traçar a circunferência original?
:::resposta
O raio é o cateto que faltava. Temos $r^2+8^2=10^2$, logo $r^2=36$ e $r=6$ cm. A circunferência auxiliar, por sua vez, tem raio de 5 cm.
:::
