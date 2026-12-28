---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: 624c8951cb09230b5fb06e798bc74f0db08683bc3a7caaa6e7b68c32bd9e27a6
lessonId: fundamentos-aritmetica-07
source: Matemática do zero à criptografia · Caderno 07
defaultType: self-check
---
## Questão 1

### Seção
Adição e subtração em ℚ

### Enunciado
Alguém escreveu $\frac34-\frac25=\frac{12}{20}-\frac6{20}$. Identifique a primeira igualdade inválida em cada conversão. Explique o erro sem se limitar a informar o total correto.

### Dica
Descreva quantos vigésimos formam um quarto. Depois faça o mesmo para um quinto. Confira cada conversão por produtos cruzados.

### Resposta
São 15 vigésimos menos 8 vigésimos, o que dá 7 vigésimos.

### Solução
Cada quarto contém cinco vigésimos, porque $4\cdot5=20$. Logo três quartos são quinze vigésimos. Cada quinto contém quatro vigésimos e dois quintos são oito. Também podemos rejeitar as conversões propostas pois $3\cdot20\ne4\cdot12$ e $2\cdot20\ne5\cdot6$.

O oposto de $c/d$ é $(-c)/d$, pois os numeradores se anulam na soma. Assim a subtração resulta em $(15-8)/20=7/20$. O método de usar vigésimos estava correto. A falha foi na contagem de cada parcela.

**Confira sua justificativa**

- Separei a escolha do denominador do cálculo dos numeradores.
- Mostrei por que as duas escritas mudavam o valor.
- Obtive a diferença mantendo a mesma unidade.

## Questão 2

### Seção
A multiplicação em ℚ

### Enunciado
Multiplicamos os pares de inteiros $(a,b)$ e $(c,d)$ campo a campo, com $b,d$ não nulos. O par $(1,1)$ representa a unidade.

Para $a\ne0$, qual registro multiplicado por $(a,b)$ entrega o valor 1? Verifique pela definição entre pares e prove que não há dois valores diferentes com essa propriedade. Por que a construção falha para o zero?

### Dica
Para a unicidade, suponha que xu=1 e xv=1. Comece com u=u · 1 e faça uma substituição.

### Resposta
O inverso é representado por $(b,a)$ e só existe se $a\ne 0$.

### Solução
O registro $(b,a)$ é permitido porque $a\ne0$. O produto é $(ab,ba)$, equivalente a $(1,1)$ pois $ab=ba$. Para $x=a/b$, se $u,v$ são inversos, então

$$
u=u(xv)=(ux)v=1v=v.
$$

O inverso é único como número, embora possua muitas escritas. Se $a=0$, a tentativa criaria denominador zero. Tampouco existe uma alternativa, pois qualquer produto com o zero tem numerador nulo e não representa 1.

**Confira sua justificativa**

- Verifiquei o produto usando a equivalência entre pares.
- Demonstrei unicidade com associatividade e identidade.
- Excluí qualquer inverso para o zero.

## Questão 3

### Seção
O inverso multiplicativo e a divisão

### Enunciado
Mostre que para $A=a/b$ e $B=c/d$ o quociente existe e é único sempre que $b,c,d\ne0$. Explique em prosa por que se inverte justamente a segunda fração. Examine também $A=0$ e o que ocorreria se $B=0$.

### Dica
Use o inverso de B. Primeiro descubra qual deveria ser o valor de qualquer solução. Depois multiplique o candidato por B para provar que resolve a equação.

### Resposta
A solução única é $x=ad/(bc)$ para $b,c,d$ não nulos. Se o divisor é zero, o quociente não está definido.

### Solução
O divisor $B$ é o fator que acompanha a incógnita. Para deixá-la sozinha, multiplicamos por $B^{-1}=d/c$. Para qualquer solução,

$$
B^{-1}(Bx)=B^{-1}A,\qquad (B^{-1}B)x=B^{-1}A.
$$

Logo toda solução tem de valer $x=B^{-1}A=ad/(bc)$. O denominador é válido, pois $bc\ne0$. E o candidato funciona, pois $B(B^{-1}A)=(BB^{-1})A=A$. Isso prova existência e unicidade sem pressupor a regra de divisão.

O dividendo pode ser zero. Se o divisor for não nulo, a única resposta será zero. Com divisor zero, $0x=A$ não admite solução quando $A\ne0$ e admite todas quando $A=0$.

**Confira sua justificativa**

- Identifiquei o fator que precisa virar 1 e justifiquei por que ele tem inverso.
- Provei que toda solução é o candidato e que o candidato funciona.
- Distingui os casos de dividendo e divisor nulos.
