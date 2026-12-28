/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "logarithm-concept-question-1",
    "lessonId": "logarithm-concept",
    "text": "Calcule $\\log_3(1/27)$.",
    "type": "self-check",
    "explanation": "O inverso de $3^3$ é $3^{-3}$.",
    "number": 1,
    "answer": "$-3$."
  },
  {
    "id": "logarithm-concept-question-2",
    "lessonId": "logarithm-concept",
    "text": "Escreva $\\log_5 7$ usando logaritmos na base dez.",
    "type": "self-check",
    "explanation": "Se $5^p=7$, tome logaritmos decimais e isole $p$.",
    "number": 2,
    "answer": "$\\log_{10}7/\\log_{10}5$."
  },
  {
    "id": "logarithm-concept-question-3",
    "lessonId": "logarithm-concept",
    "text": "Resolva $\\log_2(x-1)\\le2$.",
    "type": "self-check",
    "explanation": "O argumento deve ser positivo. Como a base é maior que um, o limite superior é dado por $x-1\\le4$.",
    "number": 3,
    "answer": "$1<x\\le5$."
  },
  {
    "id": "logarithm-concept-question-4",
    "lessonId": "logarithm-concept",
    "text": "Qual a característica de $\\log_{10}(0{,}0047)$?",
    "type": "self-check",
    "explanation": "Temos $0{,}0047=4{,}7\\cdot10^{-3}$, com $4{,}7$ entre um e dez.",
    "hint": "Escreva o argumento em notação científica.",
    "number": 4,
    "answer": "$-3$."
  },
  {
    "id": "logarithm-concept-question-5",
    "lessonId": "logarithm-concept",
    "text": "Por que $\\log_{10}36$ e $\\log_{10}3600$ têm a mesma mantissa?",
    "type": "self-check",
    "explanation": "A razão dos argumentos é $100=10^2$. Multiplicar por $100$ acrescenta $2$ ao logaritmo decimal.",
    "hint": "Calcule o quociente entre os argumentos.",
    "number": 5,
    "answer": "A diferença entre o maior logaritmo e o menor é $2$."
  }
];
