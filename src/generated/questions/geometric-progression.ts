/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "geometric-progression-question-1",
    "lessonId": "geometric-progression",
    "text": "Calcule o quinto termo da PG $2,-6,18,\\ldots$.",
    "type": "self-check",
    "explanation": "A razão é $-3$. Multiplique $2$ por $(-3)^4$.",
    "number": 1,
    "answer": "$162$."
  },
  {
    "id": "geometric-progression-question-2",
    "lessonId": "geometric-progression",
    "text": "Quanto vale $1-1/2+1/4-1/8+\\cdots$?",
    "type": "self-check",
    "explanation": "A razão é $-1/2$ e o módulo é menor que um. Use $1/(1+1/2)$.",
    "number": 2,
    "answer": "$2/3$."
  },
  {
    "id": "geometric-progression-question-3",
    "lessonId": "geometric-progression",
    "text": "Por que $1-1+1-1+\\cdots$ não tem soma pelo limite usual?",
    "type": "self-check",
    "explanation": "Não há um único número de que elas se aproximem. Aqui $q=-1$.",
    "number": 3,
    "answer": "As somas parciais alternam entre $1$ e $0$."
  }
];
