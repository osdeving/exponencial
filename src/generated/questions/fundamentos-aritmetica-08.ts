/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-08-question-1",
    "lessonId": "fundamentos-aritmetica-08",
    "text": "O objetivo é calcular $a^n$ usando multiplicação repetida.\n\nUm programador inicializou o contador em zero e o valor em $a$. A cada volta ele multiplica o valor por $a$ e incrementa o contador. Quando o contador chega a $n$, ele devolve o valor. Descubra o que foi calculado para todo $n\\ge1$. Por que testes com base 1 não detectariam o erro?",
    "type": "self-check",
    "explanation": "O programa retorna $a^{n+1}$. Com base 1, os dois resultados coincidem.",
    "hint": "Antes da primeira volta, quantos fatores já existem no acumulador?",
    "number": 1,
    "section": "Definição de potência",
    "source": "Matemática do zero à criptografia · Caderno 08",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "No início há um fator. Se após $k$ voltas há $k+1$ fatores, a volta seguinte acrescenta um e deixa $k+2$. Por indução, ao parar, o valor é $a^{n+1}$. Para $a=1$, ambas as potências valem 1. Com $a=2$ e $n=3$, o programa devolve 16 em vez de 8. Basta iniciar o contador em 1 para que ele conte os fatores já presentes.\n\n**Confira sua justificativa**\n\n- Relacionei o valor inicial ao contador.\n- Justifiquei por que minha descrição continua válida a cada volta.\n- Expliquei por que a base 1 mascara o erro."
        }
      ]
    },
    "answer": "O programa retorna $a^{n+1}$. Com base 1, os dois resultados coincidem."
  },
  {
    "id": "fundamentos-aritmetica-08-question-2",
    "lessonId": "fundamentos-aritmetica-08",
    "text": "Um programa tem duas instruções. A instrução A soma 1 ao valor e B dobra o valor. Leia da esquerda para a direita. É seguro substituir ABAB por AABB para qualquer entrada inteira? Identifique o passo da justificativa de $(ab)^2=a^2b^2$ que estaria em jogo.",
    "type": "self-check",
    "explanation": "A troca é inválida. As instruções não comutam.",
    "hint": "Calcule primeiro as saídas de AB e BA sobre a entrada zero.",
    "number": 2,
    "section": "Propriedades das potências",
    "source": "Matemática do zero à criptografia · Caderno 08",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Partindo de zero, ABAB produz $0\\to1\\to2\\to3\\to6$. Já AABB produz $0\\to1\\to2\\to4\\to8$. Um único caso basta para refutar a substituição geral. Para juntar as duas instruções A, precisaríamos trocar BA por AB sem alterar o resultado. Somar 1 depois de dobrar dá $2x+1$, enquanto dobrar depois de somar 1 dá $2x+2$. As instruções não comutam.\n\n**Confira sua justificativa**\n\n- Comparei as duas sequências com a mesma entrada.\n- Identifiquei a troca injustificada e a propriedade que faltou."
        }
      ]
    },
    "answer": "A troca é inválida. As instruções não comutam."
  },
  {
    "id": "fundamentos-aritmetica-08-question-3",
    "lessonId": "fundamentos-aritmetica-08",
    "text": "Alguém conclui que $0^0$ precisa valer 1, pois $0^1/0^1=0^{1-1}$. Localize o erro. Depois explique por que um programa que conta mensagens de comprimento zero pode devolver 1 mesmo quando não há símbolos disponíveis.",
    "type": "self-check",
    "explanation": "A divisão por zero é inválida. A contagem de uma mensagem vazia permite uma convenção própria.",
    "hint": "Compare “nenhuma mensagem” com “uma mensagem que não contém símbolos”.",
    "number": 3,
    "section": "O expoente zero",
    "source": "Matemática do zero à criptografia · Caderno 08",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "O quociente proposto tem denominador zero. A regra que acabamos de provar exige base não nula. A recorrência sozinha também não decide, pois $u\\cdot0=0$ vale para qualquer $u$. Nesta aritmética deixamos $0^0$ indefinido. Na contagem, há uma única mensagem vazia, inclusive com alfabeto vazio. A condição de que cada posição contenha um símbolo permitido é satisfeita porque não há posições a preencher. Nesse contexto é coerente adotar a convenção $0^0=1$.\n\n**Confira sua justificativa**\n\n- Apontei a hipótese violada no quociente.\n- Distingui uma convenção de contagem de uma conclusão obtida por divisão."
        }
      ]
    },
    "answer": "A divisão por zero é inválida. A contagem de uma mensagem vazia permite uma convenção própria."
  }
];
