/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "algebra-variables-question-1",
    "lessonId": "algebra-variables",
    "text": "Oito pacotes têm $p$ parafusos cada. Retiram-se cinco parafusos do total. Quantos ficam?",
    "type": "self-check",
    "explanation": "O desconto ocorre uma única vez, depois de reunir os oito pacotes.",
    "hint": "Distingua retirar cinco no total de retirar cinco de cada pacote.",
    "number": 1,
    "solution": {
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
    },
    "answer": "$8p-5$, se havia ao menos cinco parafusos."
  },
  {
    "id": "algebra-variables-question-2",
    "lessonId": "algebra-variables",
    "text": "Calcule $t^2-3t$ para $t=-2$.",
    "type": "self-check",
    "explanation": "Tanto o quadrado como o produto por $-3$ ficam positivos.",
    "hint": "Use parênteses em ambas as substituições.",
    "number": 2,
    "solution": {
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
    },
    "answer": "$10$."
  },
  {
    "id": "algebra-variables-question-3",
    "lessonId": "algebra-variables",
    "text": "O dobro da soma de $n$ com $4$ e a soma do dobro de $n$ com $4$ coincidem?",
    "type": "self-check",
    "explanation": "A primeira dobra também o quatro. A segunda acrescenta quatro depois de dobrar o número.",
    "hint": "Identifique o que está dentro do dobro.",
    "number": 3,
    "solution": {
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
    },
    "answer": "Não. A primeira expressão vale quatro unidades a mais."
  }
];
