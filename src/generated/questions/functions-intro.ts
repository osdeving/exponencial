/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "functions-intro-question-1",
    "lessonId": "functions-intro",
    "text": "Se f(x) = 2x + 1, qual é o valor de f(4)?",
    "type": "multiple-choice",
    "explanation": "f(4) = 2 × 4 + 1 = 9.",
    "hint": "Substitua x por 4 na expressão.",
    "number": 1,
    "options": [
      "9",
      "8",
      "7",
      "5"
    ],
    "correctAnswer": 0
  },
  {
    "id": "functions-intro-question-2",
    "lessonId": "functions-intro",
    "text": "A relação $\\{(1,0),(2,0)\\}$ define uma função de $\\{1,2,3\\}$ em $\\{0,1\\}$?",
    "type": "self-check",
    "explanation": "Repetir a saída zero é permitido. O problema é a ausência de uma saída para a entrada $3$.",
    "hint": "Verifique de quantos pares participa cada entrada.",
    "number": 2,
    "answer": "Não."
  },
  {
    "id": "functions-intro-question-3",
    "lessonId": "functions-intro",
    "text": "Para $f:\\{-1,0,1\\}\\to\\{0,1\\}$, $f(x)=x^2$, classifique a função.",
    "type": "self-check",
    "explanation": "As duas saídas permitidas ocorrem. A saída $1$ recebe setas de $-1$ e de $1$.",
    "hint": "Liste as três imagens antes de classificá-las.",
    "number": 3,
    "answer": "Sobrejetora e não injetora."
  },
  {
    "id": "functions-intro-question-4",
    "lessonId": "functions-intro",
    "text": "Se $g(x)=x-2$ e $h(x)=3x$ nos reais, calcule $(g\\circ h)(4)$.",
    "type": "self-check",
    "explanation": "A função interna dá $h(4)=12$. A outra produz $g(12)=10$.",
    "hint": "Aplique primeiro a função mais próxima do argumento.",
    "number": 4,
    "answer": "$10$."
  },
  {
    "id": "functions-intro-question-5",
    "lessonId": "functions-intro",
    "text": "Determine a inversa de $f(x)=5-2x$ de $\\mathbb R$ em $\\mathbb R$.",
    "type": "self-check",
    "explanation": "Cada saída real $y$ determina a única entrada que resolve $y=5-2x$. Substituir a resposta na regra inicial dá $5-(5-y)=y$.",
    "hint": "Resolva a equação para a variável de entrada.",
    "number": 5,
    "answer": "$f^{-1}(y)=(5-y)/2$."
  }
];
