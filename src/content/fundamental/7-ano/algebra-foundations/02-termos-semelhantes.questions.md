---
lessonId: algebra-like-terms
defaultType: self-check
---

## Questão 1
### Tipo
self-check

### Enunciado
Reduza $7xy-3yx+2x$.

### Resposta
$4xy+2x$.

### Explicação
Por comutatividade, $xy=yx$. A última parcela não contém $y$.

### Dica
Escreva as letras na mesma ordem antes de agrupar.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Substitua $yx$ por $xy$. Ficam $7xy-3xy+2x$."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Distribuir ao contrário dá $(7-3)xy+2x$. O resultado conserva duas partes literais."
    }
  ]
}
```

## Questão 2
### Tipo
self-check

### Enunciado
Simplifique $5a-(2a-3)+4$.

### Resposta
$3a+7$.

### Explicação
O sinal negativo afeta os dois termos do parêntese.

### Dica
Pense em multiplicar os parênteses por $-1$.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Temos $5a-2a+3+4$. Agrupe os termos em $a$ e depois as constantes."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Para $a=0$, a expressão inicial produz $0-(-3)+4=7$, de acordo com o termo constante da resposta."
    }
  ]
}
```

## Questão 3
### Tipo
self-check

### Enunciado
A igualdade $2x+3x^2=5x^2$ vale para todo real?

### Resposta
Não. Para $x=2$ os membros valem $16$ e $20$.

### Explicação
As duas parcelas têm expoentes diferentes. Uma coincidência em $x=1$ não garante uma identidade.

### Dica
Experimente $x=2$.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Calcule o membro esquerdo em $x=2$. Ele vale $2\\cdot2+3\\cdot4=16$."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "À direita temos $5\\cdot4=20$. Um único contraexemplo basta para refutar a igualdade universal."
    }
  ]
}
```
