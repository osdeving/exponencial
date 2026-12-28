---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: b7ff3c184f5547ef9160957d32d715850e2f30cdacf08b4037233beca37ba608
lessonId: fundamentos-aritmetica-06
source: Matemática do zero à criptografia · Caderno 06
defaultType: self-check
---
## Questão 1

### Seção
A divisão em ℤ

### Enunciado
Para testar a igualdade de $(a,b)$ e $(c,d)$, o programa compara os produtos cruzados.

Um programador quer permitir denominador zero, mantendo o teste $ad=bc$. Compare $(1,2)$ com $(0,0)$, depois $(0,0)$ com $(2,3)$ e finalmente $(1,2)$ com $(2,3)$. Que defeito teria essa implementação de igualdade?

### Dica
Uma igualdade confiável precisa permitir que você substitua um registro por outro duas vezes seguidas.

### Resposta
A relação perderia a transitividade.

### Solução
Nos dois testes com $(0,0)$, os dois produtos são zero. O código diria que os pares representam o mesmo valor. No último, $1\cdot3=3$ e $2\cdot2=4$. A igualdade falha. Perdemos a transitividade, a regra que permite concluir $A=C$ de $A=B$ e $B=C$.

O problema também aparece em $0x=a$. Para $a\ne0$, nenhuma solução existe. Para $a=0$, qualquer valor serve. Em nenhum dos casos há um quociente único.

**Confira sua justificativa**

- Comparei os três pares pelos produtos inteiros.
- Expliquei qual propriedade da igualdade falha.
- Distingui falta de solução de falta de unicidade.

## Questão 2

### Seção
A construção dos números racionais

### Enunciado
Dois pares de inteiros $(a,b)$ e $(c,d)$ com denominadores não nulos representam o mesmo racional se $ad=bc$.

Considere $b\ne0$. Prove, usando só a definição entre pares, que multiplicar os dois campos por qualquer inteiro $k\ne0$ preserva o valor. Isso também funciona com $k<0$? Explique em que passo entra a hipótese $k\ne0$.

### Dica
Compare (a,b) com (ka,kb). Antes do teste, confira se os dois registros são admissíveis.

### Resposta
Todo fator inteiro não nulo conserva a equivalência, mesmo negativo.

### Solução
Como $k$ e $b$ são inteiros não nulos, $kb\ne0$. O par novo é válido. Pela associatividade e comutatividade em $\mathbb Z$, $a(kb)=b(ka)$. A equivalência está provada, inclusive para $k$ negativo. Com $k=0$ a igualdade de produtos ainda seria verdadeira, mas o segundo par nem sequer pertenceria ao conjunto permitido.

**Confira sua justificativa**

- Justifiquei a validade do novo denominador.
- Usei apenas a igualdade de produtos em inteiros.
- Expliquei o caso negativo e a exclusão de zero.

## Questão 3

### Seção
Representação irredutível e relação de ordem

### Enunciado
As frações de entrada são $a/b$ e $c/d$, com denominadores não nulos.

Um programa ordena frações usando sempre $ad<bc$, sem verificar o sinal dos denominadores. Dê uma entrada em que ele inverte a ordem e proponha uma correção. Explique se a comparação de igualdade sofre do mesmo defeito.

### Dica
Use (1,-2) e (1,3). Observe o sinal da escala comum.

### Resposta
Um exemplo é $(1,-2)$ frente a $(1,3)$. Normalize os denominadores para que sejam positivos. A igualdade por produtos cruzados é preservada.

### Solução
A primeira fração é negativa e a segunda é positiva. Mas $1\cdot3<(-2)\cdot1$ é falso. O algoritmo tratou a escala comum negativa como positiva. Substitua $(1,-2)$ por $(-1,2)$. Agora $-3<2$ é verdadeiro. Em geral, normalize os sinais antes de ordenar. A igualdade $ad=bc$ continua válida sem a normalização porque multiplicar ambos os lados por um número negativo preserva a igualdade e inverte a desigualdade estrita.

**Confira sua justificativa**

- Exibi uma entrada que dá resultado errado.
- Justifiquei a correção para qualquer par válido.
- Distingui comparação de ordem e de igualdade.
