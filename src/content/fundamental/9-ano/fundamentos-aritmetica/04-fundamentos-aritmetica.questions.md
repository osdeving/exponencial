---
generatedBy: matematica-zero/testes/exponencial.cjs
generatedHash: b439d3a68dad86ae22401e209482fcc0b22b6c117296a8c0384422ec3df1dc8a
lessonId: fundamentos-aritmetica-04
source: Matemática do zero à criptografia · Caderno 04
defaultType: self-check
---
## Questão 1

### Seção
A divisão euclidiana

### Enunciado
Suponha que $n=dq+r=dq'+r'$, sendo $0\le r<d$ e $0\le r'<d$. Mostre que $q=q'$ e $r=r'$. Subsistiria a unicidade se admitíssemos também o resto $d$?

### Dica
Admitindo q'>q, compare dq'+r' com d(q+1) e este último com dq+r.

### Resposta
Os quocientes coincidem. Admitir resto igual ao divisor quebraria a unicidade.

### Solução
*Demonstração da unicidade.* Se os quocientes fossem distintos, um deles, digamos $q'$, seria maior que o outro. Teríamos $q'\ge q+1$ e, portanto,

$$
dq'+r'\ge d(q+1)=dq+d>dq+r,
$$

o que é absurdo, pois os dois membros extremos são iguais a $n$. Logo $q'=q$. Cancelando $dq$ na igualdade proposta, vem $r'=r$.

Se admitíssemos o resto $d$, o próprio $d$ comportaria as duas decomposições $d=d\cdot0+d=d\cdot1+0$.

**Confira sua justificativa**

- Indiquei onde intervêm as condições sobre os restos.
- Provei a igualdade dos quocientes e, em seguida, a dos restos.
- Dei um contraexemplo para a condição modificada.

## Questão 2

### Seção
A divisão com dividendo negativo

### Enunciado
Em um vetor circular de comprimento $d$, procuramos o índice de $n$ entre 0 e $d-1$. Em JavaScript, o resto de um dividendo negativo pode ser negativo.

Para calcular o índice de uma posição $n$ num vetor circular de comprimento $d>0$, propôs-se a expressão `(n + d) % d`, sendo ambos os operandos do tipo `BigInt`. Mostre, por um exemplo, que ela pode falhar e indique uma correção que dispense subtrações ou adições sucessivas.

### Dica
Se n<-d, que sinal tem n+d? Examine agora o valor de n % d antes de somar d.

### Resposta
Corrija o resto se ele for negativo. Somar o comprimento uma única vez antes do cálculo pode falhar.

### Solução
Para `n = -17n` e `d = 8n` a expressão se reduz a `-9n % 8n`, cujo valor é `-1n`. Calculemos primeiro `const r = n % d`. Como $-d<r<d$, basta somar $d$ a $r$ quando $r<0$. A expressão `r < 0n ? r + d : r` dá, pois, o resto euclidiano.

É essencial distinguir o caso $r=0$. Assim, para $n=-16$ e $d=8$, o índice é 0. Somar 8 ao resto produziria um índice fora do vetor.

**Confira sua justificativa**

- Exibi um caso em que o índice calculado é negativo.
- Justifiquei a correção para os restos negativos e para a divisão exata.

## Questão 3

### Seção
Divisibilidade em ℤ

### Enunciado
Divididos por 8, os números 3, 19 e $-5$ deixam o mesmo resto. Prove que, para dois inteiros $a,b$ deixarem o mesmo resto na divisão por $d>0$, é necessário e suficiente que $d\mid(a-b)$. Os endereços 19 e $-5$ correspondem à mesma posição num vetor circular de comprimento 12?

### Dica
Para provar a necessidade, subtraia as duas igualdades que exprimem as divisões. Para provar a suficiência, substitua b em a=b+dk por dv+r.

### Resposta
Os índices coincidem se, e somente se, a diferença é múltipla do comprimento. Com comprimento 12, os dois índices são 7.

### Solução
Se $a=du+r$ e $b=dv+r$, então $a-b=d(u-v)$. Logo $d\mid(a-b)$.

Reciprocamente, se $a-b=dk$ e $b=dv+r$, com $0\le r<d$, então $a=d(v+k)+r$. Pela unicidade, o resto da divisão de $a$ por $d$ é também $r$.

Como $19-(-5)=24$ é múltiplo de 12, os dois endereços correspondem à mesma posição, a de índice 7.

**Confira sua justificativa**

- Provei que a igualdade dos restos implica a divisibilidade da diferença.
- Provei a recíproca, observando as condições do resto.
- Apliquei a equivalência aos endereços dados.
