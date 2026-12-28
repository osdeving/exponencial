---
lessonId: algebra-patterns
defaultType: self-check
---

## Questão 1
### Tipo
self-check

### Enunciado
O primeiro termo vale $11$. Avançar uma posição acrescenta $6$. Dê a lei do termo de índice $n$, começando em $1$.

### Resposta
$11+6(n-1)=6n+5$.

### Explicação
A regra especifica o aumento para todas as posições, e até a posição $n$ fazemos $n-1$ avanços.

### Dica
Conte os saltos até o terceiro termo.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Do primeiro ao segundo há um salto. Do primeiro ao terceiro, dois. Assim somamos $6$ exatamente $n-1$ vezes."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Na posição um, $6\\cdot1+5=11$. A diferença entre a expressão em $n+1$ e em $n$ é sempre $6$."
    }
  ]
}
```

## Questão 2
### Tipo
self-check

### Enunciado
Uma fila tem $n$ quadrados de palitos, lado a lado. Vizinhos compartilham uma aresta. Quantos palitos são usados?

### Resposta
$3n+1$, para $n\ge1$.

### Explicação
O primeiro quadrado requer quatro palitos. Cada próximo aproveita um lado e acrescenta três.

### Dica
Conte separadamente os palitos horizontais e os verticais.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Cada quadrado tem um lado superior e um inferior. São $2n$ palitos horizontais."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Há $n+1$ divisões verticais contando as duas extremidades. No total $2n+(n+1)=3n+1$."
    }
  ]
}
```

## Questão 3
### Tipo
self-check

### Enunciado
Os dois primeiros termos são $2$ e $4$. Pode-se concluir que o próximo é $6$?

### Resposta
Não. Também pode ser $8$.

### Explicação
A regra de somar dois e a de dobrar o anterior produzem os mesmos primeiros termos.

### Dica
Compare duas regras a partir do primeiro termo.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Somar dois a cada passo produz $2,4,6$."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Dobrar a cada passo produz $2,4,8$. Ambas respeitam os dados e divergem depois."
    }
  ]
}
```
