---
id: cal-01-limites-e-continuidade-cal-01-02
topicId: cal-01-limites-e-continuidade
title: Taxa média e taxa instantânea
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Passar de uma velocidade média à velocidade em um instante.
status: ready
goals:
  - Passar de uma velocidade média à velocidade em um instante
prerequisites:
tags:
  - cal-01-02
  - ponte
canonicalIds:
  - CAL.01.02
---
## O que se mede em um instante?

Um carro experimental passa pela marca de 9 m no terceiro segundo e pela de 16 m no quarto. Se manteve a velocidade, fez 7 metros por segundo. Mas também pode ter percorrido os primeiros 3 m em meio segundo e os 4 m restantes no outro meio. As duas leituras do relógio e da posição não distinguem esses movimentos.

Para investigar o que acontecia ao passar pelos 9 m, precisamos de informações mais próximas do terceiro segundo. Suponha que a posição siga a lei $s(t)=t^2$. Para o meio segundo anterior, a posição inicial é $2{,}5^2=6{,}25$. A variação de $2{,}75$ m em meio segundo dá $5{,}5$ m/s.

| Intervalo de tempo (s) | Velocidade média (m/s) |
| --- | --- |
| De $2{,}5$ a 3 | $5{,}5$ |
| De $2{,}99$ a 3 | $5{,}99$ |
| De 3 a $3{,}01$ | $6{,}01$ |
| De 3 a $3{,}5$ | $6{,}5$ |

## Uma expressão para todos os intervalos

Um móvel percorre uma reta com posição $s(t)$ em metros e tempo em segundos. A velocidade média no intervalo de $t$ a $t+h$ é a variação de posição dividida pelo tempo decorrido, $[s(t+h)-s(t)]/h$ para $h>0$.

Se esse quociente tem um limite comum para incrementos positivos e negativos tendendo a zero, o limite define a velocidade instantânea num instante interior.

## Exemplo resolvido

Para $s(t)=t^2$, em $t=3$ temos $[(3+h)^2-9]/h=(6h+h^2)/h=6+h$ com $h\ne0$. No intervalo de 3 a 4 a média é 7. Em intervalos cada vez menores perto de 3, o quociente tende a 6 metros por segundo.

Substituir $h=0$ no quociente original causa divisão por zero. Cancelar para $h\ne0$ primeiro é o que permite examinar a aproximação.

Para $h<0$, o instante $3+h$ vem antes de 3. Ao calcular a taxa em ordem cronológica obteríamos $[s(3)-s(3+h)]/(-h)$. Multiplicar numerador e denominador por $-1$ devolve a mesma expressão usada para $h>0$. Isso explica por que podemos investigar os dois lados de uma só vez.

## O sinal da taxa

Se a posição for $p(t)=(t-3)^2$, no instante 2 o móvel está na marca de 1 m. Um instante depois, a variação é $(h-1)^2-1=h^2-2h$. Dividindo por $h$, obtemos $h-2$, que tende a $-2$. O sinal indica movimento no sentido das marcas decrescentes.

Entre 2 e 4 segundos, o móvel sai de 1 m, passa por zero e retorna a 1 m. Sua velocidade média é zero, embora percorra dois metros. Para medir a rapidez média usamos a distância total, que nesse caso dá $2/2=1$ m/s.

:::tente
Um elevador tem altura $s(t)=12-3t$ em metros, para $0\le t\le4$ segundos. Calcule a velocidade média de 1 a 3 segundos e a instantânea em $t=2$.
:::resposta
As alturas são 9 e 3 m, logo a média vale $(3-9)/2=-3$ m/s. Para qualquer passo permitido e não nulo, $[s(2+h)-s(2)]/h=-3h/h=-3$. Seu limite também é $-3$ m/s. O sinal indica descida.
:::
