/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "counting-principle-question-1",
    "lessonId": "counting-principle",
    "text": "Quantas sequências binárias de comprimento 4 começam por 1?",
    "type": "self-check",
    "explanation": "O primeiro símbolo está fixo e sobram três decisões binárias, dando $2^3$.",
    "number": 1,
    "source": "Exponencial · Estudo dirigido",
    "answer": "8."
  },
  {
    "id": "counting-principle-question-2",
    "lessonId": "counting-principle",
    "text": "Entre as sequências de quatro bits, quantas contêm ao menos um zero?",
    "type": "self-check",
    "explanation": "Das 16 possibilidades, só 1111 não contém zero.",
    "number": 2,
    "source": "Exponencial · Estudo dirigido",
    "answer": "15."
  },
  {
    "id": "counting-principle-question-801",
    "lessonId": "counting-principle",
    "text": "Quantas sequências de cinco bits começam por 1 e contêm pelo menos um zero?",
    "type": "self-check",
    "explanation": "O primeiro bit está fixo e os quatro seguintes admitem 16 escolhas. Só a sequência de cinco uns é excluída.",
    "number": 801,
    "source": "Exponencial · Estudo dirigido",
    "answer": "15."
  }
];
