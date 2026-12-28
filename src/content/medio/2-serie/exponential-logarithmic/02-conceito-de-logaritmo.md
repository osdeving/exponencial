---
id: logarithm-concept
topicId: exponential-logarithmic
title: Conceito de Logaritmo
difficulty: Difícil
estimatedMinutes: 20
order: 2
summary: Definição, propriedades e domínio da função logarítmica.
status: ready
goals:
  - Relacionar exponencial e logaritmo
  - Resolver igualdades simples
  - Interpretar base
prerequisites:
tags:
canonicalIds:
  - FUN.05.07
  - FUN.05.08
  - FUN.05.09
  - FUN.05.10
  - FUN.05.11
  - FUN.05.12
  - FUN.05.13
  - FUN.05.14
---
Se $2^3=8$, escrevemos $\log_2 8=3$. Para $a>0$, $a\ne1$ e $u>0$, $\log_a u$ é o único real $p$ com $a^p=u$. A existência e a unicidade decorrem da imagem positiva completa e da variação estrita da exponencial. Seu gráfico invertido troca as coordenadas dos pontos. O logaritmo tem domínio $(0,+\infty)$, imagem real e passa por $(1,0)$.

Se $u=a^p$ e $v=a^q$, então $uv=a^{p+q}$, $u/v=a^{p-q}$ e $u^t=a^{pt}$. Tomando os expoentes na base $a$, obtemos

$$
\log_a(uv)=\log_a u+\log_a v,
$$

$$
\log_a(u/v)=\log_a u-\log_a v,
$$

$$
\log_a(u^t)=t\log_a u.
$$

A mudança para outra base válida $b$ também vem daí. De $u=a^p$ segue $\log_b u=p\log_b a$. Portanto $\log_a u=\log_b u/\log_b a$. O denominador não se anula, pois $a\ne1$.

## Uma equação e uma desigualdade

Em $\log_2 x+\log_2(x-2)=3$, exija $x>2$. Junte os logaritmos e obtenha $x(x-2)=8$. As raízes são $4$ e $-2$. Só $4$ pertence ao domínio.

A inversa de uma função estritamente decrescente também decresce. Logo $\log_{1/2} x>1$ significa $0<x<1/2$. Para base acima de um, a ordem se conserva.

A soma dos logaritmos corresponde ao produto dos argumentos. Por exemplo, $\log_2(2+2)=2$ coincide por acaso com $1+1$. Já $\log_2(4+4)=3$ difere de $2+2$.

## Característica e mantissa

Nas antigas tábuas de logaritmos decimais, separavam-se duas parcelas. Para $x>0$, escreva $x=m\cdot10^k$ com $1\le m<10$ e $k$ inteiro. A propriedade do produto fornece

$$
\log_{10}x=k+\log_{10}m.
$$

Como a função é crescente, $0\le\log_{10}m<1$. O inteiro $k$ é a **característica** e a parcela $\log_{10}m$ é a **mantissa**. Mudar apenas a posição da vírgula preserva a mantissa.

Por exemplo, $0{,}025=2{,}5\cdot10^{-2}$, logo a característica é $-2$. Não basta truncar o logaritmo na direção de zero. O inteiro escolhido deve ser o maior que não ultrapassa o logaritmo, deixando uma parcela fracionária não negativa.

## Quando não reconhecemos a potência

Para resolver $3\cdot5^x=42$, divida por $3$. A igualdade $5^x=14$ já dá uma resposta exata, $x=\log_5 14$. Como $5<14<25$, sabemos que $1<x<2$. Essa comparação é útil na hora de conferir a ordem dos termos na mudança de base.

Se a calculadora oferece a tecla $\ln$, ela calcula o logaritmo natural, de base $e\approx2{,}71828$. Podemos usá-la sem converter os números do problema para potências de $e$. De $\ln(5^x)=\ln14$ vem $x\ln5=\ln14$, portanto $x=\ln14/\ln5$. Trocar numerador e denominador produziria um número inferior a $1$, incompatível com a estimativa.

## Uma condição que o quadrado esconde

Para $x\ne0$, o número $x^2$ é positivo, mesmo que $x$ seja negativo. Como $x^2=|x|^2$, temos $\log_a(x^2)=2\log_a|x|$. Omitir o módulo precisa de uma hipótese adicional, $x>0$.

:::tente
Quais são as soluções reais de $\log_3(x^2)=4$?
:::resposta
Da definição vem $x^2=3^4=81$. Servem $9$ e $-9$. A troca indevida por $2\log_3 x=4$ excluiria a solução negativa.
:::
