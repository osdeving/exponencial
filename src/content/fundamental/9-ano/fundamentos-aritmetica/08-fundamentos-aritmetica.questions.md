---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: f4ed4748009b4744537634a201df468605c36c8a748539a17e6d8a6c061248c6
lessonId: fundamentos-aritmetica-08
source: Matemática do zero à criptografia · Caderno 08
defaultType: self-check
---
## Questão 1

### Seção
Definição de potência

### Enunciado
O objetivo é calcular $a^n$ usando multiplicação repetida.

Um programador inicializou o contador em zero e o valor em $a$. A cada volta ele multiplica o valor por $a$ e incrementa o contador. Quando o contador chega a $n$, ele devolve o valor. Descubra o que foi calculado para todo $n\ge1$. Por que testes com base 1 não detectariam o erro?

### Dica
Antes da primeira volta, quantos fatores já existem no acumulador?

### Resposta
O programa retorna $a^{n+1}$. Com base 1, os dois resultados coincidem.

### Solução
No início há um fator. Se após $k$ voltas há $k+1$ fatores, a volta seguinte acrescenta um e deixa $k+2$. Por indução, ao parar, o valor é $a^{n+1}$. Para $a=1$, ambas as potências valem 1. Com $a=2$ e $n=3$, o programa devolve 16 em vez de 8. Basta iniciar o contador em 1 para que ele conte os fatores já presentes.

**Confira sua justificativa**

- Relacionei o valor inicial ao contador.
- Justifiquei por que minha descrição continua válida a cada volta.
- Expliquei por que a base 1 mascara o erro.

## Questão 2

### Seção
Propriedades das potências

### Enunciado
Um programa tem duas instruções. A instrução A soma 1 ao valor e B dobra o valor. Leia da esquerda para a direita. É seguro substituir ABAB por AABB para qualquer entrada inteira? Identifique o passo da justificativa de $(ab)^2=a^2b^2$ que estaria em jogo.

### Dica
Calcule primeiro as saídas de AB e BA sobre a entrada zero.

### Resposta
A troca é inválida. As instruções não comutam.

### Solução
Partindo de zero, ABAB produz $0\to1\to2\to3\to6$. Já AABB produz $0\to1\to2\to4\to8$. Um único caso basta para refutar a substituição geral. Para juntar as duas instruções A, precisaríamos trocar BA por AB sem alterar o resultado. Somar 1 depois de dobrar dá $2x+1$, enquanto dobrar depois de somar 1 dá $2x+2$. As instruções não comutam.

**Confira sua justificativa**

- Comparei as duas sequências com a mesma entrada.
- Identifiquei a troca injustificada e a propriedade que faltou.

## Questão 3

### Seção
O expoente zero

### Enunciado
Alguém conclui que $0^0$ precisa valer 1, pois $0^1/0^1=0^{1-1}$. Localize o erro. Depois explique por que um programa que conta mensagens de comprimento zero pode devolver 1 mesmo quando não há símbolos disponíveis.

### Dica
Compare “nenhuma mensagem” com “uma mensagem que não contém símbolos”.

### Resposta
A divisão por zero é inválida. A contagem de uma mensagem vazia permite uma convenção própria.

### Solução
O quociente proposto tem denominador zero. A regra que acabamos de provar exige base não nula. A recorrência sozinha também não decide, pois $u\cdot0=0$ vale para qualquer $u$. Nesta aritmética deixamos $0^0$ indefinido. Na contagem, há uma única mensagem vazia, inclusive com alfabeto vazio. A condição de que cada posição contenha um símbolo permitido é satisfeita porque não há posições a preencher. Nesse contexto é coerente adotar a convenção $0^0=1$.

**Confira sua justificativa**

- Apontei a hipótese violada no quociente.
- Distingui uma convenção de contagem de uma conclusão obtida por divisão.
