---
id: alg-08-equacoes-algebricas-e-polinomiais-alg-08-02
topicId: alg-08-equacoes-algebricas-e-polinomiais
title: Equações irracionais
difficulty: Médio
estimatedMinutes: 12
order: 2
summary: Condições para elevar os dois membros de uma equação ao quadrado.
status: ready
goals:
  - Registrar as restrições de sinal antes de elevar ao quadrado
  - Eliminar candidatos que falham na equação inicial
prerequisites:
tags:
  - alg-08-02
canonicalIds:
  - ALG.08.02
---
A equação $\sqrt{A(x)}=B(x)$ exige, além da existência das expressões, $B(x)\ge0$. Cumprida essa condição, ela equivale a $A(x)=B(x)^2$. A volta se justifica por $\sqrt{B(x)^2}=|B(x)|=B(x)$.

Sem o controle do sinal, o quadrado pode apagar uma diferença. Por exemplo, $2^2=(-2)^2$ embora $2\ne-2$.

## Uma raiz aparente

Resolva $\sqrt{x+2}=x$. O lado direito exige $x\ge0$. Elevando ao quadrado obtemos $x+2=x^2$, ou $(x-2)(x+1)=0$. Dos candidatos $2$ e $-1$, o segundo está fora da condição. O primeiro confere, pois $\sqrt4=2$.

Com mais de um radical, isole um por vez e registre as condições de sinal antes de cada elevação ao quadrado. A substituição final deve ser feita na equação original.

## A diferença entre duas raízes

Resolva $\sqrt{x+5}-\sqrt{x}=1$. A condição $x\ge0$ permite calcular as duas raízes. Comece isolando a primeira delas.

$$
\sqrt{x+5}=1+\sqrt{x}.
$$

Os dois membros são não negativos. Podemos elevá-los ao quadrado conservando a equivalência. À direita temos o quadrado de uma soma, com termo duplo $2\sqrt x$. Obtemos

$$
x+5=1+2\sqrt{x}+x.
$$

Retirando $x$ e depois $1$ de ambos os membros, ficamos com $4=2\sqrt{x}$. Assim $\sqrt{x}=2$ e $x=4$. A diferença original vale $\sqrt9-\sqrt4=3-2=1$.

Se elevássemos ao quadrado logo no início, o primeiro membro daria $2x+5-2\sqrt{x(x+5)}$. Continuaríamos com um radical, agora contendo um produto. Isolar a primeira raiz permitiu que os termos com $x$ se cancelassem.

Observe também o efeito de trocar o sinal do segundo membro original. A equação $\sqrt{x+5}-\sqrt{x}=-1$ é impossível desde o início. Para cada entrada permitida, $x+5>x$, de modo que a primeira raiz supera a segunda. Elevar ambos os membros ao quadrado sem essa observação produziria os mesmos candidatos nos dois problemas.

## Um expoente fracionário

Em $x^{2/3}=4$, adotamos a escrita real $(\sqrt[3]x)^2=4$. A raiz cúbica pode ser positiva ou negativa, de modo que $\sqrt[3]x=2$ ou $\sqrt[3]x=-2$. As soluções são $8$ e $-8$. A tentativa de elevar diretamente $4$ a $3/2$ só recuperaria a solução positiva.

:::tente
Resolva $\sqrt{9-x}=x-3$, registrando as restrições antes da conta.
:::resposta
Precisamos de $3\le x\le9$. Ao quadrado, $9-x=x^2-6x+9$ dá $x(x-5)=0$. Zero está fora do intervalo. Para $x=5$ temos $\sqrt4=2=5-3$, o que confirma a solução.
:::
