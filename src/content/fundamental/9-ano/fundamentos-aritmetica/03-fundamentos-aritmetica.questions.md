---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 6587602300dcc084723a79e6455fc6a1e8ff9b8e1eef37452d36946a04094bf6
lessonId: fundamentos-aritmetica-03
source: Matemática do zero à criptografia · Caderno 03
defaultType: self-check
---
## Questão 1

### Seção
Diferenças de naturais e classes de equivalência

### Enunciado
Os saldos $(a,b)$ e $(c,d)$ de entradas e saídas naturais são equivalentes quando $a+d=c+b$. Uma classe reúne os registros de mesmo saldo.

Um programador quer comparar os saldos reduzindo cada registro até que pelo menos um contador seja zero. Prove que toda classe admite exatamente um par nessa forma. Inclua o saldo zero.

### Dica
Pelo módulo 2, podemos escrever a=b+t ou b=a+t. Compare também dois registros reduzidos cujos zeros estejam em lados diferentes.

### Resposta
Cada saldo admite um único par reduzido. O saldo nulo corresponde a $(0,0)$.

### Solução
Se $a=b+t$, então $a+0=t+b$, logo $[a,b]=[t,0]$. Se $b=a+t$, então $a+t=0+b$, logo $[a,b]=[0,t]$. A comparação cobre todos os pares. Dois pares reduzidos com o zero no mesmo lado só são equivalentes quando as outras entradas são iguais. Para $[t,0]=[0,u]$ é preciso $t+u=0$, o que força $t=u=0$. Nesse caso ambos os pares são $(0,0)$.

**Confira sua justificativa**

- Usei a comparação nos naturais para obter um par reduzido.
- Verifiquei a unicidade com o zero no mesmo lado e em lados opostos.

## Questão 2

### Seção
Adição, subtração e ordem em ℤ

### Enunciado
Um otimizador reescreve $a-(b-c)$ como $(a-b)-c$ para remover os parênteses. Mostre o erro com números e proponha uma reescrita que funcione para quaisquer inteiros. Justifique-a com a definição de oposto.

### Dica
Para identificar o oposto de b-c, encontre uma expressão cuja soma com b-c dê zero.

### Resposta
A identidade geral é $a-(b-c)=(a-b)+c$.

### Solução
Com $a=8,b=5,c=2$, a expressão original vale 5 e a reescrita vale 1. A soma de $b+(-c)$ com $(-b)+c$ é zero, pois as parcelas podem ser reagrupadas em dois pares opostos. Pela unicidade, $-(b-c)=(-b)+c$. Assim $a-(b-c)=a+((-b)+c)=(a-b)+c$.

**Confira sua justificativa**

- Calculei um caso em que a transformação falha.
- Identifiquei o oposto da expressão inteira pela soma nula.
- Justifiquei a reescrita para entradas arbitrárias.

## Questão 3

### Seção
Multiplicação de inteiros e regra dos sinais

### Enunciado
Cada inteiro possui um par reduzido de naturais com ao menos um campo nulo. O produto de $(a,b)$ e $(c,d)$ é representado por $(ac+bd,ad+bc)$.

Em $\mathbb Z$, se $xy=0$, é obrigatório que $x=0$ ou $y=0$? Prove sua resposta usando o produto dos pares reduzidos. Em seguida, deduza se a igualdade $xy=xz$ permite cancelar $x\ne0$.

### Dica
Dois naturais positivos têm produto positivo. Para cancelar, comece por xy-xz.

### Resposta
Um produto nulo exige um fator nulo. Por isso podemos cancelar um fator não nulo.

### Solução
Se os dois saldos forem não nulos, cada par reduzido tem uma entrada positiva. Pela fórmula, o produto reduzido terá o produto dessas entradas em um contador e zero no outro. Para $r,s$ positivos, escreva $s=S(t)$. Então $rs=rt+r$ é positivo. Portanto dois saldos não nulos nunca produzem zero. Se $xy=xz$, a distributividade dá $x(y-z)=0$. Como $x\ne0$, temos $y-z=0$. Somar $z$ a ambos os lados dá $y=z$.

**Confira sua justificativa**

- Mostrei por que o produto de dois saldos não nulos tem magnitude positiva.
- Fatorei a diferença antes de usar a hipótese de que o fator comum é não nulo.
