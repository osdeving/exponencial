/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "linear-problems-question-1",
    "lessonId": "linear-problems",
    "text": "O triplo de um número menos 2 é 16. Qual é esse número?",
    "type": "multiple-choice",
    "explanation": "Monte 3x - 2 = 16. Então 3x = 18 e x = 6.",
    "hint": "Transforme a frase em 3x - 2 = 16.",
    "number": 1,
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 2
  },
  {
    "id": "linear-problems-question-2",
    "lessonId": "linear-problems",
    "text": "Some cinco a um número e multiplique a soma por três. O resultado é $24$. Qual o número?",
    "type": "self-check",
    "explanation": "A condição é $3(x+5)=24$. Dividindo por três vem $x+5=8$. Retire cinco para encontrar $3$.",
    "hint": "Identifique qual foi a última operação.",
    "number": 2,
    "answer": "$3$."
  },
  {
    "id": "linear-problems-question-3",
    "lessonId": "linear-problems",
    "text": "Um táxi cobra $6$ reais de bandeirada e $2$ reais por quilômetro. Quantos quilômetros correspondem a $23$ reais?",
    "type": "self-check",
    "explanation": "O custo variável é $23-6=17$. A distância é $17/2$ km. Aqui uma medida fracionária faz sentido.",
    "hint": "Desconte o valor cobrado mesmo sem percorrer distância alguma.",
    "number": 3,
    "answer": "$8{,}5$ km."
  },
  {
    "id": "linear-problems-question-4",
    "lessonId": "linear-problems",
    "text": "Três inteiros consecutivos podem ter soma $31$?",
    "type": "self-check",
    "explanation": "Chamando o central de $n$, a soma é $(n-1)+n+(n+1)=3n$. O número $31$ não é múltiplo de três.",
    "hint": "Escolha uma letra para o número do meio.",
    "number": 4,
    "answer": "Não."
  }
];
