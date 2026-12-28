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
## Sistemas trigonométricos

Ao resolver condições simultâneas em um mesmo ângulo, chame $u=\cos x$ e $v=\sin x$. Acrescente $u^2+v^2=1$. Cada par sobre esse círculo determina um ângulo em $[0,2\pi)$ e todos os seus equivalentes por voltas inteiras.

Se houver uma relação linear entre $u$ e $v$, a questão vira uma interseção entre reta e circunferência. Depois de resolver, teste cada par nas demais condições.

### Como a desigualdade escolhe o ponto

Procure $x$ em $[0,2\pi)$ com $\cos x+\sin x=1$ e $\cos x<\sin x$. Da soma vem $v=1-u$. Substitua em $u^2+v^2=1$. Resulta $2u(u-1)=0$. Os pares são $(0,1)$ e $(1,0)$. Só o primeiro tem $u<v$. Logo $x=\pi/2$.

Verificar apenas se cada componente está entre $-1$ e $1$ não basta. O par $(1,1)$ satisfaz esses limites e fica fora do círculo.
