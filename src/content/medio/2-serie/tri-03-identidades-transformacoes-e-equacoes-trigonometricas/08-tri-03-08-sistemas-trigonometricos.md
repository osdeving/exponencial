---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-08
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Sistemas trigonométricos
difficulty: Médio
estimatedMinutes: 15
order: 8
summary: Combinar restrições sobre seno e cosseno e verificar a compatibilidade.
status: ready
goals:
  - Combinar restrições sobre seno e cosseno e verificar a compatibilidade
prerequisites:
tags:
  - tri-03-08
  - avancado
canonicalIds:
  - TRI.03.08
---
## Duas condições sobre um único ponto

Se conhecemos a soma do seno e do cosseno de um mesmo ângulo, podemos representar essa informação por uma reta. Por exemplo, $\cos x+\sin x=1$ significa que a abscissa e a ordenada somam 1. Existem infinitos pares com essa soma, como $(2,-1)$ e $(1/2,1/2)$. Porém o primeiro está longe demais da origem e o segundo está perto demais. Para serem as projeções de um raio unitário, as coordenadas precisam também satisfazer a equação da circunferência.

Ao resolver condições simultâneas em um mesmo ângulo, chame $u=\cos x$ e $v=\sin x$. Acrescente $u^2+v^2=1$. Cada par sobre esse círculo determina um ângulo em $[0,2\pi)$ e todos os seus equivalentes por voltas inteiras.

Se houver uma relação linear entre $u$ e $v$, a questão vira uma interseção entre reta e circunferência. Depois de resolver, teste cada par nas demais condições.

### Como a desigualdade escolhe o ponto

Procure $x$ em $[0,2\pi)$ com $\cos x+\sin x=1$ e $\cos x<\sin x$. Da soma vem $v=1-u$. Substitua em $u^2+v^2=1$. Resulta $2u(u-1)=0$. Os pares são $(0,1)$ e $(1,0)$. Só o primeiro tem $u<v$. Logo $x=\pi/2$.

Verificar apenas se cada componente está entre $-1$ e $1$ não basta. O par $(1,1)$ satisfaz esses limites e fica fora do círculo.

### O maior valor possível da soma

Em vez de fixar uma soma igual a 1, escreva $u+v=s$. Qual é o maior valor que $s$ pode assumir no círculo? Uma estimativa rápida dá 2 porque cada coordenada é no máximo 1. Já sabemos, porém, que elas não podem atingir 1 juntas.

Expanda os dois quadrados e some.

$$
(u+v)^2+(u-v)^2=2u^2+2v^2=2.
$$

Os termos cruzados desaparecem e fica $s^2=2-(u-v)^2\le2$. Logo $s\le\sqrt2$. Para saber se essa cota pode ser atingida, precisamos de $u=v$ e de uma soma positiva. Substituindo na equação do círculo, $2u^2=1$. A escolha $u=v=\sqrt2/2$ produz a soma $\sqrt2$ no ponto de ângulo $\pi/4$. Assim o limite encontrado é de fato o máximo.

:::tente
Resolva $\cos x+\sin x=3/2$ nos reais sem calcular nenhum ângulo.
:::resposta
Não há solução. O quadrado da soma pedida é $9/4>2$. Isso exigiria que o quadrado da diferença fosse negativo.
:::
