/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "algebra-like-terms-question-1",
    "lessonId": "algebra-like-terms",
    "text": "Reduza $7xy-3yx+2x$.",
    "type": "self-check",
    "explanation": "Por comutatividade, $xy=yx$. A última parcela não contém $y$.",
    "hint": "Escreva as letras na mesma ordem antes de agrupar.",
    "number": 1,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Substitua $yx$ por $xy$. Ficam $7xy-3xy+2x$."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "Distribuir ao contrário dá $(7-3)xy+2x$. O resultado conserva duas partes literais."
        }
      ]
    },
    "answer": "$4xy+2x$."
  },
  {
    "id": "algebra-like-terms-question-2",
    "lessonId": "algebra-like-terms",
    "text": "Simplifique $5a-(2a-3)+4$.",
    "type": "self-check",
    "explanation": "O sinal negativo afeta os dois termos do parêntese.",
    "hint": "Pense em multiplicar os parênteses por $-1$.",
    "number": 2,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Temos $5a-2a+3+4$. Agrupe os termos em $a$ e depois as constantes."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "Para $a=0$, a expressão inicial produz $0-(-3)+4=7$, de acordo com o termo constante da resposta."
        }
      ]
    },
    "answer": "$3a+7$."
  },
  {
    "id": "algebra-like-terms-question-3",
    "lessonId": "algebra-like-terms",
    "text": "A igualdade $2x+3x^2=5x^2$ vale para todo real?",
    "type": "self-check",
    "explanation": "As duas parcelas têm expoentes diferentes. Uma coincidência em $x=1$ não garante uma identidade.",
    "hint": "Experimente $x=2$.",
    "number": 3,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Calcule o membro esquerdo em $x=2$. Ele vale $2\\cdot2+3\\cdot4=16$."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "À direita temos $5\\cdot4=20$. Um único contraexemplo basta para refutar a igualdade universal."
        }
      ]
    },
    "answer": "Não. Para $x=2$ os membros valem $16$ e $20$."
  }
];
