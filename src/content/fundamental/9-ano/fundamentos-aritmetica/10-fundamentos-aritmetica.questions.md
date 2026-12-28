---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 422713e402d5188c011d3a266814af6e9c7dd0693c54562ddf7933d51e2fa814
lessonId: fundamentos-aritmetica-10
source: Matemática do zero à criptografia · Caderno 10
defaultType: self-check
---
## Questão 1

### Seção
Potências de expoente inteiro negativo

### Enunciado
A implementação de referência define $a^{-n}=1/a^n$ para $n$ inteiro positivo e base não nula.

Outra implementação usa a mesma base $a\ne0$, preserva os valores para expoentes naturais e promete somar os expoentes ao multiplicar. Poderia devolver um valor diferente para $-n$, com $n>0$? E se tentássemos incluir a base zero?

### Dica
Compare o produto dos valores para n e -n com o valor para 0.

### Resposta
O valor para $-n$ só pode ser $1/a^n$. O zero não admite inverso.

### Solução
Se o valor proposto é $w$, a lei impõe $a^nw=a^0=1$. Como $a^n\ne0$, existe uma única solução, $w=1/a^n$. Para base zero, mesmo que adotássemos a convenção $0^0=1$, a equação seria $0w=1$, impossível. A escala que reduziu tudo a zero perdeu a informação necessária para voltar.

**Confira sua justificativa**

- Usei a lei que a implementação deve preservar.
- Justifiquei a unicidade da solução e a restrição sobre a base.

## Questão 2

### Seção
A raiz de índice n e o expoente fracionário

### Enunciado
Para $A>0$ e $n$ inteiro positivo, parta de $[0,B]$, com $B>1$ e $B>A$. Mantendo $u^n \le A \le v^n$, reduza a largura à metade a cada rodada. Após $k$ rodadas ela vale $B/2^k$. Seja $z$ o supremo dos extremos inferiores. Vale $u \le z \le v$ a cada passo.

Mostre que $v^n-u^n\le nB^{n-1}(v-u)$. Use a estimativa para justificar que $z^n=A$ e que a raiz positiva é única.

### Dica
Passe de u^n a v^n trocando um fator por vez. Na troca, os outros n-1 fatores permanecem iguais.

### Resposta
O erro não supera $nB^n/2^k$ em nenhuma rodada $k$. Assim, $z$ é a única raiz positiva.

### Solução
A variação do produto em cada troca é não negativa e vale $v-u$ vezes o produto dos demais fatores, todos entre 0 e $B$. O aumento não supera $(v-u)B^{n-1}$. Para $n=1$, a própria diferença vale $v-u$. Somando as $n$ trocas e substituindo a largura, obtemos o limite $nB^n/2^k$. Para qualquer distância positiva $d$, escolher $k>nB^n/d$ torna esse limite menor que $d$, pois $2^k\ge k+1$. Logo a distância é zero. Entre dois candidatos positivos distintos, trocar cada fator menor pelo maior aumenta estritamente o produto. As potências não poderiam coincidir.

**Confira sua justificativa**

- Estimei o aumento de uma troca e somei as contribuições.
- Mostrei por que o erro tem de ser zero.
- Justifiquei a unicidade entre números positivos.

## Questão 3

### Seção
Potências de expoente racional

### Enunciado
Um programa aceita a base $-8$ e calcula $a^{m/n}$ extraindo a raiz real de índice $n$ de $a^m$, com raiz não negativa para índice par. Compare $1/3$ e $2/6$. Reduzir a fração antes do cálculo permitiria aceitar *todo* expoente racional para essa base?

### Dica
Considere também o expoente 1/2, que já está reduzido.

### Resposta
As escritas resultam em $-2$ e $2$. Reduzir a fração não permite definir a potência real de expoente $1/2$ para a base proposta.

### Solução
A raiz cúbica de $-8$ é $-2$, pois três fatores negativos dão produto negativo e $2^3=8$. Para $2/6$, a raiz sexta de $(-8)^2=64$ é 2. O mesmo expoente deu dois resultados. Reduzir primeiro elimina essa divergência específica. Mas o valor em $1/2$, multiplicado por si mesmo, teria de dar $-8$. Todo quadrado real é não negativo. Podemos usar raízes ímpares explícitas de bases negativas, mas a extensão a todos os expoentes racionais com a lei pretendida exige base positiva.

**Confira sua justificativa**

- Comparei os dois resultados para o mesmo expoente.
- Mostrei a obstrução que persiste mesmo com frações reduzidas.
