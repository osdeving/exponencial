/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "pythagoras-theorem-question-1",
    "lessonId": "pythagoras-theorem",
    "text": "Um retângulo tem largura $8$ e diagonal $17$. Ache a altura.",
    "type": "self-check",
    "explanation": "Da relação $8^2+h^2=17^2$, obtemos $h^2=225$.",
    "number": 1,
    "section": "Teorema de Pitágoras",
    "answer": "$15$."
  },
  {
    "id": "pythagoras-theorem-question-2",
    "lessonId": "pythagoras-theorem",
    "text": "Um triângulo de lados $4,5,6$ pode ser retângulo?",
    "type": "self-check",
    "explanation": "A hipotenusa seria o maior lado, mas $4^2+5^2=41$ difere de $6^2=36$.",
    "number": 2,
    "section": "Teorema de Pitágoras",
    "answer": "Não."
  },
  {
    "id": "pythagoras-theorem-question-3",
    "lessonId": "pythagoras-theorem",
    "text": "Determine a área de um triângulo de lados $13,14,15$.",
    "type": "self-check",
    "explanation": "O semiperímetro é $21$. A fórmula fornece $\\sqrt{21\\cdot8\\cdot7\\cdot6}=\\sqrt{7056}=84$.",
    "hint": "Calcule a metade do perímetro antes das diferenças.",
    "number": 3,
    "section": "Teorema de Pitágoras",
    "answer": "$84$ unidades quadradas."
  },
  {
    "id": "pythagoras-theorem-question-4",
    "lessonId": "pythagoras-theorem",
    "text": "Três segmentos de comprimentos $3,4,8$ formam um triângulo?",
    "type": "self-check",
    "explanation": "A soma dos dois menores é $7$, insuficiente para alcançar os extremos do maior. O fator $s-8$ seria negativo.",
    "hint": "Confira a desigualdade triangular antes de tomar a raiz.",
    "number": 4,
    "section": "Teorema de Pitágoras",
    "answer": "Não."
  }
];
