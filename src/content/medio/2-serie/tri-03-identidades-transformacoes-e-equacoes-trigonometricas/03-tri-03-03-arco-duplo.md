---
id: tri-03-identidades-transformacoes-e-equacoes-trigonometricas-tri-03-03
topicId: tri-03-identidades-transformacoes-e-equacoes-trigonometricas
title: Arco duplo
difficulty: Médio
estimatedMinutes: 15
order: 3
summary: Calcular razões do ângulo duplo a partir de um único ângulo.
status: ready
goals:
  - Calcular razões do ângulo duplo a partir de um único ângulo
prerequisites:
tags:
  - tri-03-03
canonicalIds:
  - TRI.03.03
---
## O ângulo dobra, a projeção muda de outra forma

Um raio de comprimento 1 faz $30^\circ$ com a horizontal. Sua projeção vertical mede $1/2$. Dobre o ângulo. Em $60^\circ$, obtemos $\sqrt3/2$, ainda menor que 1. A diferença entre dobrar a altura e dobrar o ângulo vem da curvatura da trajetória.

Substitua $b=a$ nas fórmulas de adição. As duas parcelas do seno ficam iguais e obtemos $\sin(2a)=2\sin a\cos a$. Para o cosseno, $\cos(2a)=\cos^2a-\sin^2a$.

Usando $\cos^2a+\sin^2a=1$, a diferença pode ser escrita como $2\cos^2a-1$ ou $1-2\sin^2a$. Escolha a que usa o dado disponível. Quando as tangentes existem, $\tan(2a)=2\tan a/(1-\tan^2a)$.

### Um ângulo obtuso

Suponha $\sin a=3/5$ com $a$ no segundo quadrante. Assim $\cos a=-4/5$. O seno duplo vale $2(3/5)(-4/5)=-24/25$. Já o cosseno duplo pode ser calculado sem decidir o sinal do cosseno. Obtemos $1-2(9/25)=7/25$.

Conhecer só o seno de $a$ basta para achar $\cos(2a)$. Para $\sin(2a)$, o sinal do cosseno pode mudar a resposta.

### Por que há três fórmulas para o cosseno?

Ao escrever $\cos(2a)=\cos^2a-\sin^2a$, ainda temos as duas razões. Para eliminar o seno, substituímos $\sin^2a$ por $1-\cos^2a$. Os parênteses importam.

$$
\cos^2a-(1-\cos^2a)
 =\cos^2a-1+\cos^2a=2\cos^2a-1.
$$

Se só há informação sobre o seno, substituímos o primeiro quadrado por $1-\sin^2a$. A segunda parcela continua subtraída, dando $1-2\sin^2a$.

Também podemos partir do dobro para estudar o quadrado. Se $\cos(2a)=1/3$, use $2\cos^2a-1=1/3$. Somar 1 e dividir por 2 mostra que $\cos^2 a=2/3$. Isso permite obter o módulo do cosseno, ainda sem decidir seu sinal.

:::tente
Se $a=90^\circ$, é correto usar a fórmula de $\tan(2a)$ escrita em função de $\tan a$? E quanto vale $\tan(2a)$?
:::resposta
A fórmula pede $\tan90^\circ$, que não existe. Mas o ângulo dobrado é $180^\circ$, e sua tangente vale $0/(-1)=0$. Uma restrição da transformação pode ser mais forte que a da expressão original.
:::
