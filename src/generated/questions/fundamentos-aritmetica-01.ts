/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-01-question-1",
    "lessonId": "fundamentos-aritmetica-01",
    "text": "Um contador de 8 bits tem estados de 0 a 255. Compare duas implementações de avanço. Uma volta a 0 depois de 255. A outra permanece em 255 ao tentar avançar. Qual dos axiomas de Peano cada uma viola? Dê entradas que mostrem o problema.",
    "type": "self-check",
    "explanation": "O contador circular admite zero como sucessor. O saturado atribui o mesmo sucessor a 254 e 255.",
    "hint": "Examine a saída de 255 na primeira implementação. Na segunda, compare as saídas de 254 e de 255.",
    "number": 1,
    "section": "Noções primitivas e axiomas de Peano",
    "source": "Matemática do zero à criptografia · Caderno 01",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Na primeira implementação, $S(255)=0$. O zero tem antecessor, o que contraria o terceiro axioma. Na segunda, $S(254)=255=S(255)$. Duas entradas diferentes têm a mesma saída, o que contraria o quarto axioma. Ambos os contadores coincidem com a contagem usual durante os primeiros 255 avanços. Essa coincidência inicial é insuficiente para verificar os axiomas.\n\n**Confira sua justificativa**\n\n- Mostrei em qual entrada a contagem circular produz zero.\n- Exibi duas entradas distintas com a mesma saída na contagem limitada."
        }
      ]
    },
    "answer": "O contador circular admite zero como sucessor. O saturado atribui o mesmo sucessor a 254 e 255."
  },
  {
    "id": "fundamentos-aritmetica-01-question-2",
    "lessonId": "fundamentos-aritmetica-01",
    "text": "Escreva $S(n)$ para o sucessor de $n$. Nenhum sucessor é zero e sucessores iguais têm o mesmo antecessor.\n\nDemonstre por indução que avançar duas vezes nunca devolve um natural à posição inicial. Em símbolos, $S(S(n))\\ne n$. Tente usar apenas os axiomas do sucessor, sem recorrer à adição ou à ordem.",
    "type": "self-check",
    "explanation": "Não há ciclos de duas aplicações do sucessor nos naturais.",
    "hint": "Suponha que a afirmação vale para n. Se ela falhasse para S(n), quais dois sucessores seriam iguais?",
    "number": 2,
    "section": "O princípio de indução",
    "source": "Matemática do zero à criptografia · Caderno 01",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Na base, $S(S(0))\\ne0$, pois nenhum sucessor é zero. Suponha que $S(S(n))\\ne n$. Se o passo falhasse, teríamos $S(S(S(n)))=S(n)$. A injetividade daria $S(S(n))=n$, incompatível com a hipótese. Logo a afirmação se conserva ao avançar. A indução conclui a prova.\n\n**Confira sua justificativa**\n\n- Justifiquei a base usando a propriedade do zero.\n- Usei a injetividade no passo para obter uma contradição com a hipótese.\n- Expliquei como a indução cobre todos os naturais."
        }
      ]
    },
    "answer": "Não há ciclos de duas aplicações do sucessor nos naturais."
  },
  {
    "id": "fundamentos-aritmetica-01-question-3",
    "lessonId": "fundamentos-aritmetica-01",
    "text": "Nos naturais, a adição satisfaz $a+0=a$ e $a+S(b)=S(a+b)$, onde $S$ representa o sucessor.\n\nUm colega implementou uma operação $F$ com $F(a,0)=a$ e $F(a,S(b))=S(F(a,b))$. Ele alega que, para algum par de naturais muito grandes, $F(a,b)$ pode diferir de $a+b$. Prove que isso é impossível se as duas regras forem sempre respeitadas.",
    "type": "self-check",
    "explanation": "A regra inicial e o passo recursivo determinam $F(a,b)=a+b$.",
    "hint": "Fixe uma entrada a arbitrária e compare os resultados por indução em b.",
    "number": 3,
    "section": "Definição da adição e lei do cancelamento",
    "source": "Matemática do zero à criptografia · Caderno 01",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Para qualquer $a$, vale $F(a,0)=a=a+0$. Suponha que $F(a,b)=a+b$. A regra da função e a hipótese dão $F(a,S(b))=S(F(a,b))=S(a+b)$. Pela definição da soma, o último termo vale $a+S(b)$. Portanto as operações coincidem em todo $b$ e, como $a$ era arbitrário, em todo par de naturais. Um limite de representação na máquina poderia invalidar uma das regras, como no contador de 8 bits.\n\n**Confira sua justificativa**\n\n- Verifiquei o caso zero para uma entrada inicial arbitrária.\n- Derivei o passo a partir das regras e da hipótese, sem pressupor o resultado para todas as entradas."
        }
      ]
    },
    "answer": "A regra inicial e o passo recursivo determinam $F(a,b)=a+b$."
  }
];
