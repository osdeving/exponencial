/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "matrices-intro-question-1",
    "lessonId": "matrices-intro",
    "text": "Se $A$ é $2\\times3$ e $B$ é $3\\times4$, quais os formatos de $AB$ e $BA$?",
    "type": "self-check",
    "explanation": "No primeiro caso os índices internos coincidem. No segundo, $4$ difere de $2$.",
    "number": 1,
    "answer": "$AB$ é $2\\times4$. O produto $BA$ não está definido."
  },
  {
    "id": "matrices-intro-question-2",
    "lessonId": "matrices-intro",
    "text": "Para $A=(2,-1)$ e $B=(3,4)$ como matrizes linha, calcule $2A-B$.",
    "type": "self-check",
    "explanation": "A primeira entrada é $4-3$, a segunda $-2-4$.",
    "number": 2,
    "answer": "$(1,-6)$."
  },
  {
    "id": "matrices-intro-question-3",
    "lessonId": "matrices-intro",
    "text": "Calcule o produto da linha $(1,2)$ pela coluna $(3,5)^T$.",
    "type": "self-check",
    "explanation": "A única entrada é $1\\cdot3+2\\cdot5$.",
    "number": 3,
    "answer": "A matriz de ordem $1\\times1$ com entrada $13$."
  }
];
