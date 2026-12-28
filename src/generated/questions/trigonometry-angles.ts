/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "trigonometry-angles-question-1",
    "lessonId": "trigonometry-angles",
    "text": "Qual é o valor de sen 30°?",
    "type": "multiple-choice",
    "explanation": "Divida um equilátero de lado $2$ em duas metades. O cateto oposto a $30^\\circ$ mede $1$ e a hipotenusa mede $2$. A razão é $1/2$.",
    "number": 1,
    "section": "Ângulos Notáveis",
    "options": [
      "1",
      "1/2",
      "√2/2",
      "√3/2"
    ],
    "correctAnswer": 1
  },
  {
    "id": "trigonometry-angles-question-2",
    "lessonId": "trigonometry-angles",
    "text": "Uma escada de $10$ m faz $30^\\circ$ com o chão. Que altura alcança na parede vertical?",
    "type": "self-check",
    "explanation": "A altura é o cateto oposto. Logo $h/10=\\sin30^\\circ=1/2$ e $h=5$.",
    "number": 2,
    "section": "Ângulos Notáveis",
    "answer": "$5$ m."
  },
  {
    "id": "trigonometry-angles-question-3",
    "lessonId": "trigonometry-angles",
    "text": "Numa rampa de $45^\\circ$, conheço a subida, de $4$ m. O comprimento inclinado também vale $4$ m?",
    "type": "self-check",
    "explanation": "A tangente de $45^\\circ$ é $1$, então o avanço horizontal também mede $4$. A hipotenusa mede $\\sqrt{16+16}=\\sqrt{32}=4\\sqrt2$.",
    "number": 3,
    "section": "Ângulos Notáveis",
    "answer": "Não. Ele mede $4\\sqrt2$ m."
  }
];
