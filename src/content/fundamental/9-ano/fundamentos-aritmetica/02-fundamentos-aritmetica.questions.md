---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 1433b5e8fd0be76d390c26ccf25c46fe5eb175d69f7f7ed30439a53596d41c78
lessonId: fundamentos-aritmetica-02
source: Matemática do zero à criptografia · Caderno 02
defaultType: self-check
---
## Questão 1

### Seção
Propriedades da adição

### Enunciado
Duas máquinas acumulam contagens. A primeira devolve $(a+b)+(c+d)$. A segunda devolve $(a+c)+(b+d)$. Justifique cada transformação necessária para provar que os resultados coincidem. Em qual passo é indispensável trocar a ordem?

### Dica
Mude o agrupamento até que b+c se torne uma subexpressão.

### Resposta
A troca de $b+c$ por $c+b$ requer comutatividade. Os outros passos mudam o agrupamento.

### Solução
Pela associatividade, $(a+b)+(c+d)=((a+b)+c)+d=(a+(b+c))+d$. Agora usamos a comutatividade para obter $(a+(c+b))+d$. Pela associatividade, isso vale $((a+c)+b)+d=(a+c)+(b+d)$. Mudar parênteses preserva a ordem dos termos. A troca de $b$ e $c$ exige uma justificativa adicional.

**Confira sua justificativa**

- Mostrei como isolar as duas parcelas centrais.
- Distingui a troca de termos das mudanças de agrupamento.

## Questão 2

### Seção
Relação de ordem em ℕ

### Enunciado
Aqui $S(a)$ é o sucessor de $a$. Escrevemos $a<b$ se há um natural positivo $t$ tal que $a+t=b$.

Um aluno sugere que entre $a$ e $S(a)$ talvez exista outro natural, desde que $a$ seja suficientemente grande. Mostre que isso nunca ocorre.

### Dica
Se houvesse dois passos estritamente positivos, escreva o primeiro como um sucessor. Use a+1=S(a).

### Resposta
Nenhum natural está estritamente entre $a$ e $S(a)$.

### Solução
Se $a<b<S(a)$, há $u,v$ naturais com $a+S(u)=b$, $b+v=S(a)$ e $v\ne0$. Logo $a+(S(u)+v)=a+1$. Cancelando $a$, obtemos $S(u+v)=1=S(0)$. A injetividade dá $u+v=0$, o que exige $v=0$, uma contradição.

**Confira sua justificativa**

- Traduzi as duas desigualdades em somas com complementos positivos.
- Justifiquei por que os complementos não podem somar 1.

## Questão 3

### Seção
Multiplicação e distributividade

### Enunciado
Se $ku=kv$ nos naturais, quando podemos garantir que $u=v$? Justifique sem usar divisão. Explique também por que a restrição é necessária.

### Dica
Se u<v, escreva v=u+S(t). Examine o termo extra no produto por k.

### Resposta
O cancelamento é garantido para $k\ne 0$.

### Solução
Suponha $k\ne0$. Se $u<v$, então $kv=ku+kS(t)=ku+(kt+k)$. A parcela $kt+k$ é positiva, pois uma soma nula exigiria $k=0$. Logo $ku<kv$, contrariando a igualdade. O caso $v<u$ leva à mesma contradição com as letras trocadas. Como os naturais são comparáveis, resta $u=v$. Para $k=0$, $0\cdot2=0\cdot3$, embora $2\ne3$.

**Confira sua justificativa**

- Demonstrei que um fator positivo preserva a desigualdade estrita.
- Usei a comparação dos naturais para concluir a igualdade.
- Exibi um contraexemplo para o fator zero.
