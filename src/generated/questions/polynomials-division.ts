/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "polynomials-division-question-1",
    "lessonId": "polynomials-division",
    "text": "Qual o resto de $(x^3+2x-4)$ por $x+1$?",
    "type": "self-check",
    "explanation": "Substitua $x=-1$, a raiz do divisor. A soma é $-1-2-4$.",
    "number": 1,
    "answer": "$-7$."
  },
  {
    "id": "polynomials-division-question-2",
    "lessonId": "polynomials-division",
    "text": "Determine $k$ para que $x-3$ divida $x^2+kx+6$.",
    "type": "self-check",
    "explanation": "O resto é $9+3k+6$. Igualando a zero, $3k=-15$.",
    "number": 2,
    "answer": "$k=-5$."
  },
  {
    "id": "polynomials-division-question-3",
    "lessonId": "polynomials-division",
    "text": "Divida $x^3-1$ por $x-1$.",
    "type": "self-check",
    "explanation": "Use os coeficientes $1,0,0,-1$ e o valor $1$. As somas sucessivas no dispositivo dão $1,1,1,0$.",
    "number": 3,
    "answer": "Quociente $x^2+x+1$ e resto zero."
  },
  {
    "id": "polynomials-division-question-4",
    "lessonId": "polynomials-division",
    "text": "Determine o MDC mônico de $x^2-4$ e $x^2-3x+2$.",
    "type": "self-check",
    "explanation": "As fatorações são $(x-2)(x+2)$ e $(x-2)(x-1)$. Só o primeiro fator é comum.",
    "hint": "Compare os fatores ou subtraia os polinômios.",
    "number": 4,
    "answer": "$x-2$."
  },
  {
    "id": "polynomials-division-question-5",
    "lessonId": "polynomials-division",
    "text": "Se a divisão de $P$ por $D$ deixa resto constante não nulo, qual o MDC mônico?",
    "type": "self-check",
    "explanation": "Todo divisor comum deve dividir a constante. Somente constantes não nulas podem fazê-lo, e a única mônica é $1$.",
    "hint": "Use a igualdade entre os conjuntos de divisores comuns.",
    "number": 5,
    "answer": "$1$."
  }
];
