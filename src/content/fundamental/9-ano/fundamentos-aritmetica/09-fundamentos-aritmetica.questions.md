---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: c864cfab03ec63dbf271bb68ac93843560ba9c4ae8ca7076b5f09b8fa49f5ead
lessonId: fundamentos-aritmetica-09
source: Matemática do zero à criptografia · Caderno 09
defaultType: self-check
---
## Questão 1

### Seção
A insuficiência dos números racionais

### Enunciado
O editor só armazena comprimentos racionais. Já sabemos que nenhum racional tem quadrado igual a 2.

O editor pode guardar exatamente o lado de um quadrado de área $8/9$ usando uma fração? Aproveite a impossibilidade que acabamos de demonstrar. Compare com a área $4/9$.

### Dica
Por quanto devemos multiplicar 8/9 para obter 2? Esse fator é o quadrado de uma fração?

### Resposta
Para a área $8/9$, o lado é irracional. Para $4/9$, é $2/3$.

### Solução
Se $x$ fosse racional e $x^2=8/9$, então $3x/2$ também seria racional. Mas $(3x/2)^2=(9/4)(8/9)=2$, o que é impossível entre os racionais. No outro caso, $(2/3)^2=4/9$, portanto $2/3$ é uma medida exata.

**Confira sua justificativa**

- Transformei o primeiro caso numa equação já estudada.
- Expliquei por que a nova medida também seria racional.
- Verifiquei uma fração exata para a outra área.

## Questão 2

### Seção
Aproximações por falta e por excesso

### Enunciado
Partindo de $[1,2]$, divida o intervalo ao meio a cada rodada e conserve a metade com $u^2<2<v^2$ nos extremos. Após $k$ rodadas, $v-u=1/2^k$.

Um colega chama o valor $1{,}414$ de “maior racional positivo com quadrado menor que 2”. Como refutá-lo? Mostre também por que *nenhum* candidato $r$ com $r^2<2$ pode ser o maior. Você pode usar os intervalos acima.

### Dica
Se r fosse o maior, teríamos u ≤ r<v a cada rodada. Compare o tamanho de 2-r² com o de v²-u².

### Resposta
Não existe tal máximo. Já $1{,}4142$ refuta o valor proposto.

### Solução
Já $1{,}4142$ é maior e seu quadrado é $1{,}99996164$. Para excluir todo máximo, suponha que exista um maior $r$. Os limites inferiores pertencem ao conjunto, então $u\le r$. Segue que

$$
0<2-r^2<v^2-u^2=(v-u)(v+u)\le 4/2^k.
$$

A fatoração vem da distributividade e $v+u\le4$ porque ambos estão entre 1 e 2. A diferença fixa $2-r^2$ é uma fração positiva $a/b$ com inteiros positivos $a,b$. Escolha $k=4b$. Como $2^k\ge k+1$ por indução (cada duplicação acrescenta pelo menos 1), temos $4/2^k<1/b\le a/b$. Contradição.

**Confira sua justificativa**

- Encontrei um contraexemplo numérico.
- Expliquei por que um máximo teria de ficar entre os dois limites.
- Mostrei que a diferença positiva fixa acabaria maior que o limite calculado.

## Questão 3

### Seção
O supremo e a raiz quadrada de 2

### Enunciado
Ao dividir $[1,2]$ repetidamente ao meio, conserve os extremos $u,v$ com $u^2<2<v^2$. Após $k$ rodadas temos $v-u=1/2^k$. O supremo é a menor cota superior.

Seja $z$ o supremo real dos racionais positivos cujo quadrado é menor que 2. Justifique que $z^2=2$ e que nenhuma outra solução positiva existe. Em que ponto você precisou da completude?

### Dica
O limite inferior u pertence ao conjunto e v é uma cota. Localize z e compare z² com 2.

### Resposta
A completude fornece o supremo. O controle da largura prova a igualdade, e a ordem garante a unicidade positiva.

### Solução
O conjunto contém 1 e admite a cota 2. A completude fornece $z$, com $u\le z\le v$ a cada passo. Como $z^2$ e 2 estão entre $u^2$ e $v^2$, sua distância não supera $4/2^k$. Se essa distância fosse $d>0$, poderíamos escolher $k>4/d$. Então $4/2^k\le4/(k+1)<d$, impossível. Logo $z^2=2$. Se $w>z$, então $w^2-z^2=(w-z)(w+z)>0$. O mesmo argumento com os papéis trocados exclui $0<w<z$. Esse único valor positivo é $\sqrt2$.

**Confira sua justificativa**

- Identifiquei a hipótese que garante a existência do supremo.
- Demonstrei a igualdade exata usando a estimativa de erro.
- Excluí outras soluções positivas.
