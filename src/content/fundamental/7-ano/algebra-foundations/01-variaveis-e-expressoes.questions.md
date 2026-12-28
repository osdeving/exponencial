---
lessonId: algebra-variables
defaultType: self-check
---

## Questão 1
### Tipo
self-check

### Enunciado
Oito pacotes têm $p$ parafusos cada. Retiram-se cinco parafusos do total. Quantos ficam?

### Resposta
$8p-5$, se havia ao menos cinco parafusos.

### Explicação
O desconto ocorre uma única vez, depois de reunir os oito pacotes.

### Dica
Distingua retirar cinco no total de retirar cinco de cada pacote.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Somar oito parcelas iguais a $p$ é multiplicar por oito. O total inicial é $8p$."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Para $p=3$, temos $24-5=19$. A expressão $8(p-5)$ retiraria quarenta parafusos e não descreve o enunciado."
    }
  ]
}
```

## Questão 2
### Tipo
self-check

### Enunciado
Calcule $t^2-3t$ para $t=-2$.

### Resposta
$10$.

### Explicação
Tanto o quadrado como o produto por $-3$ ficam positivos.

### Dica
Use parênteses em ambas as substituições.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Trocar cada $t$ por $-2$ produz $(-2)^2-3(-2)$."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "O quadrado é $4$ e o termo $-3(-2)$ é $6$. A soma é $10$."
    }
  ]
}
```

## Questão 3
### Tipo
self-check

### Enunciado
O dobro da soma de $n$ com $4$ e a soma do dobro de $n$ com $4$ coincidem?

### Resposta
Não. A primeira expressão vale quatro unidades a mais.

### Explicação
A primeira dobra também o quatro. A segunda acrescenta quatro depois de dobrar o número.

### Dica
Identifique o que está dentro do dobro.

### Solução
```json
{
  "mode": "step-by-step",
  "steps": [
    {
      "type": "markdown",
      "title": "Primeiro passo",
      "content": "Escreva $2(n+4)$ para a primeira e $2n+4$ para a segunda."
    },
    {
      "type": "markdown",
      "title": "Conferência",
      "content": "Distribuir o $2$ dá $2n+8$. A diferença $(2n+8)-(2n+4)$ vale quatro para todo $n$."
    }
  ]
}
```
