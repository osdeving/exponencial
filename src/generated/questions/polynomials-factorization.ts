/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "polynomials-factorization-question-1",
    "lessonId": "polynomials-factorization",
    "text": "Fatore $x^3-6x^2+9x$.",
    "type": "self-check",
    "explanation": "Retire $x$ e reconheça o quadrado da diferença no restante.",
    "number": 1,
    "answer": "$x(x-3)^2$."
  },
  {
    "id": "polynomials-factorization-question-2",
    "lessonId": "polynomials-factorization",
    "text": "Qual a multiplicidade de zero em $x^2(x^2+x)$?",
    "type": "self-check",
    "explanation": "Retire ainda um fator $x$ do segundo parêntese. Sobra $x+1$, que vale um em zero.",
    "number": 2,
    "answer": "Três."
  },
  {
    "id": "polynomials-factorization-question-3",
    "lessonId": "polynomials-factorization",
    "text": "O gráfico de $(x-2)^4(x+3)$ muda de sinal ao passar por $2$?",
    "type": "self-check",
    "explanation": "O quarto expoente é par e o outro fator é positivo perto de $2$.",
    "number": 3,
    "answer": "Não."
  },
  {
    "id": "polynomials-factorization-question-4",
    "lessonId": "polynomials-factorization",
    "text": "Um polinômio cúbico pode ter uma única raiz complexa distinta?",
    "type": "self-check",
    "explanation": "A raiz $2$ ocorre três vezes. O teorema conta as multiplicidades.",
    "hint": "Distinga quantidade de valores e quantidade de fatores.",
    "number": 4,
    "answer": "Sim. Um exemplo é $(x-2)^3$."
  },
  {
    "id": "polynomials-factorization-question-5",
    "lessonId": "polynomials-factorization",
    "text": "Dois polinômios de grau no máximo quatro coincidem em cinco entradas distintas. Por que são iguais?",
    "type": "self-check",
    "explanation": "Se a diferença fosse não nula, teria grau no máximo quatro e no máximo quatro zeros distintos. As cinco coincidências contradizem esse limite.",
    "hint": "Examine os zeros da diferença.",
    "number": 5,
    "answer": "A diferença é o polinômio nulo."
  }
];
