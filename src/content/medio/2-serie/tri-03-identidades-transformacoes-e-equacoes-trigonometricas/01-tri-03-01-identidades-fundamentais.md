---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-01
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Identidades fundamentais
difficulty: Médio
estimatedMinutes: 15
order: 1
summary: Obter identidades trigonométricas sem ampliar o domínio das expressões.
status: ready
goals:
  - Obter identidades trigonométricas sem ampliar o domínio das expressões
prerequisites:
tags:
  - tri-03-01
canonicalIds:
  - TRI.03.01
---
## Uma igualdade que acompanha o movimento

Marque o ponto $(3/5,4/5)$ no círculo. Os quadrados das coordenadas somam $9/25+16/25=1$. Troque o ponto por $(0,-1)$. A soma continua igual a 1. Não é preciso testar os demais pontos para justificar a igualdade. O raio, de comprimento 1, funciona como hipotenusa do triângulo cujos catetos medem os módulos das projeções. Sobre os eixos a verificação é direta.

Na circunferência unitária, o ponto de ângulo $x$ satisfaz $\cos^2x+\sin^2x=1$. Uma **identidade** afirma que uma igualdade vale em todo o domínio comum especificado, ao contrário de uma equação que pede valores particulares.

Se $\cos x\ne0$, podemos dividir todos os termos por $\cos^2x$. Obtemos $1+\tan^2x=1/\cos^2x$. Dividindo a relação inicial por $\sin^2x$, quando o seno é não nulo, obtemos a relação análoga $1+(\cos x/\sin x)^2=1/\sin^2x$.

### Uma simplificação com ressalva

Para simplificar $(1-\cos^2x)/\sin x$, substitua o numerador por $\sin^2x$. Corte um fator $\sin x$. O resultado é $\sin x$ nos pontos em que $\sin x\ne0$.

Em $x=0$, a expressão reduzida tem valor zero e a inicial é indefinida. A restrição precisa acompanhar a resposta.

### O que significa elevar uma razão ao quadrado

Na escrita $\cos^2 x$, primeiro calculamos o cosseno e depois elevamos o resultado ao quadrado. Assim, $\cos^2(0)=1$. A operação é diferente de multiplicar o ângulo por dois. Em $x=\pi/2$, temos $\cos^2 x=0$, enquanto $\cos(2x)=\cos\pi=-1$.

### Verificar uma identidade sem supô-la verdadeira

Queremos mostrar que $(1-\sin x)(1+\sin x)=\cos^2x$. Podemos partir do membro esquerdo e operar apenas com ele. Ao multiplicar, surgem $1+\sin x-\sin x-\sin^2x$. As parcelas de sinais opostos se cancelam. Sobra $1-\sin^2x$, que a relação do círculo identifica com $\cos^2 x$. Nenhuma divisão ocorreu, portanto a igualdade vale para todo real.

:::tente
Ao passar dessa identidade para $(1-\sin x)/\cos x=\cos x/(1+\sin x)$, quais valores precisamos excluir?
:::resposta
Os dois denominadores têm de ser não nulos. Sempre que $1+\sin x=0$ também ocorre $\cos x=0$. Basta excluir $x=\pi/2+k\pi$, com $k$ inteiro. Nos demais pontos a multiplicação cruzada recupera a identidade demonstrada.
:::
