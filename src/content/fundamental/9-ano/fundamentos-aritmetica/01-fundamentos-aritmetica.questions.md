---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: bbcd074ba707c755536adfa3a379aadda700196ba36ecc1a47985d53fb3aaa9d
lessonId: fundamentos-aritmetica-01
source: Matemática do zero à criptografia · Caderno 01
defaultType: self-check
---
## Questão 1

### Seção
Noções primitivas e axiomas de Peano

### Enunciado
Um contador de 8 bits tem estados de 0 a 255. Compare duas implementações de avanço. Uma volta a 0 depois de 255. A outra permanece em 255 ao tentar avançar. Qual dos axiomas de Peano cada uma viola? Dê entradas que mostrem o problema.

### Dica
Examine a saída de 255 na primeira implementação. Na segunda, compare as saídas de 254 e de 255.

### Resposta
O contador circular admite zero como sucessor. O saturado atribui o mesmo sucessor a 254 e 255.

### Solução
Na primeira implementação, $S(255)=0$. O zero tem antecessor, o que contraria o terceiro axioma. Na segunda, $S(254)=255=S(255)$. Duas entradas diferentes têm a mesma saída, o que contraria o quarto axioma. Ambos os contadores coincidem com a contagem usual durante os primeiros 255 avanços. Essa coincidência inicial é insuficiente para verificar os axiomas.

**Confira sua justificativa**

- Mostrei em qual entrada a contagem circular produz zero.
- Exibi duas entradas distintas com a mesma saída na contagem limitada.

## Questão 2

### Seção
O princípio de indução

### Enunciado
Escreva $S(n)$ para o sucessor de $n$. Nenhum sucessor é zero e sucessores iguais têm o mesmo antecessor.

Demonstre por indução que avançar duas vezes nunca devolve um natural à posição inicial. Em símbolos, $S(S(n))\ne n$. Tente usar apenas os axiomas do sucessor, sem recorrer à adição ou à ordem.

### Dica
Suponha que a afirmação vale para n. Se ela falhasse para S(n), quais dois sucessores seriam iguais?

### Resposta
Não há ciclos de duas aplicações do sucessor nos naturais.

### Solução
Na base, $S(S(0))\ne0$, pois nenhum sucessor é zero. Suponha que $S(S(n))\ne n$. Se o passo falhasse, teríamos $S(S(S(n)))=S(n)$. A injetividade daria $S(S(n))=n$, incompatível com a hipótese. Logo a afirmação se conserva ao avançar. A indução conclui a prova.

**Confira sua justificativa**

- Justifiquei a base usando a propriedade do zero.
- Usei a injetividade no passo para obter uma contradição com a hipótese.
- Expliquei como a indução cobre todos os naturais.

## Questão 3

### Seção
Definição da adição e lei do cancelamento

### Enunciado
Nos naturais, a adição satisfaz $a+0=a$ e $a+S(b)=S(a+b)$, onde $S$ representa o sucessor.

Um colega implementou uma operação $F$ com $F(a,0)=a$ e $F(a,S(b))=S(F(a,b))$. Ele alega que, para algum par de naturais muito grandes, $F(a,b)$ pode diferir de $a+b$. Prove que isso é impossível se as duas regras forem sempre respeitadas.

### Dica
Fixe uma entrada a arbitrária e compare os resultados por indução em b.

### Resposta
A regra inicial e o passo recursivo determinam $F(a,b)=a+b$.

### Solução
Para qualquer $a$, vale $F(a,0)=a=a+0$. Suponha que $F(a,b)=a+b$. A regra da função e a hipótese dão $F(a,S(b))=S(F(a,b))=S(a+b)$. Pela definição da soma, o último termo vale $a+S(b)$. Portanto as operações coincidem em todo $b$ e, como $a$ era arbitrário, em todo par de naturais. Um limite de representação na máquina poderia invalidar uma das regras, como no contador de 8 bits.

**Confira sua justificativa**

- Verifiquei o caso zero para uma entrada inicial arbitrária.
- Derivei o passo a partir das regras e da hipótese, sem pressupor o resultado para todas as entradas.
