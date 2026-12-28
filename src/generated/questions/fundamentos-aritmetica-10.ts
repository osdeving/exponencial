/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-10-question-1",
    "lessonId": "fundamentos-aritmetica-10",
    "text": "A implementação de referência define $a^{-n}=1/a^n$ para $n$ inteiro positivo e base não nula.\n\nOutra implementação usa a mesma base $a\\ne0$, preserva os valores para expoentes naturais e promete somar os expoentes ao multiplicar. Poderia devolver um valor diferente para $-n$, com $n>0$? E se tentássemos incluir a base zero?",
    "type": "self-check",
    "explanation": "O valor para $-n$ só pode ser $1/a^n$. O zero não admite inverso.",
    "hint": "Compare o produto dos valores para n e -n com o valor para 0.",
    "number": 1,
    "section": "Potências de expoente inteiro negativo",
    "source": "Matemática do zero à criptografia · Caderno 10",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Se o valor proposto é $w$, a lei impõe $a^nw=a^0=1$. Como $a^n\\ne0$, existe uma única solução, $w=1/a^n$. Para base zero, mesmo que adotássemos a convenção $0^0=1$, a equação seria $0w=1$, impossível. A escala que reduziu tudo a zero perdeu a informação necessária para voltar.\n\n**Confira sua justificativa**\n\n- Usei a lei que a implementação deve preservar.\n- Justifiquei a unicidade da solução e a restrição sobre a base."
        }
      ]
    },
    "answer": "O valor para $-n$ só pode ser $1/a^n$. O zero não admite inverso."
  },
  {
    "id": "fundamentos-aritmetica-10-question-2",
    "lessonId": "fundamentos-aritmetica-10",
    "text": "Para $A>0$ e $n$ inteiro positivo, parta de $[0,B]$, com $B>1$ e $B>A$. Mantendo $u^n \\le A \\le v^n$, reduza a largura à metade a cada rodada. Após $k$ rodadas ela vale $B/2^k$. Seja $z$ o supremo dos extremos inferiores. Vale $u \\le z \\le v$ a cada passo.\n\nMostre que $v^n-u^n\\le nB^{n-1}(v-u)$. Use a estimativa para justificar que $z^n=A$ e que a raiz positiva é única.",
    "type": "self-check",
    "explanation": "O erro não supera $nB^n/2^k$ em nenhuma rodada $k$. Assim, $z$ é a única raiz positiva.",
    "hint": "Passe de u^n a v^n trocando um fator por vez. Na troca, os outros n-1 fatores permanecem iguais.",
    "number": 2,
    "section": "A raiz de índice n e o expoente fracionário",
    "source": "Matemática do zero à criptografia · Caderno 10",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "A variação do produto em cada troca é não negativa e vale $v-u$ vezes o produto dos demais fatores, todos entre 0 e $B$. O aumento não supera $(v-u)B^{n-1}$. Para $n=1$, a própria diferença vale $v-u$. Somando as $n$ trocas e substituindo a largura, obtemos o limite $nB^n/2^k$. Para qualquer distância positiva $d$, escolher $k>nB^n/d$ torna esse limite menor que $d$, pois $2^k\\ge k+1$. Logo a distância é zero. Entre dois candidatos positivos distintos, trocar cada fator menor pelo maior aumenta estritamente o produto. As potências não poderiam coincidir.\n\n**Confira sua justificativa**\n\n- Estimei o aumento de uma troca e somei as contribuições.\n- Mostrei por que o erro tem de ser zero.\n- Justifiquei a unicidade entre números positivos."
        }
      ]
    },
    "answer": "O erro não supera $nB^n/2^k$ em nenhuma rodada $k$. Assim, $z$ é a única raiz positiva."
  },
  {
    "id": "fundamentos-aritmetica-10-question-3",
    "lessonId": "fundamentos-aritmetica-10",
    "text": "Um programa aceita a base $-8$ e calcula $a^{m/n}$ extraindo a raiz real de índice $n$ de $a^m$, com raiz não negativa para índice par. Compare $1/3$ e $2/6$. Reduzir a fração antes do cálculo permitiria aceitar *todo* expoente racional para essa base?",
    "type": "self-check",
    "explanation": "As escritas resultam em $-2$ e $2$. Reduzir a fração não permite definir a potência real de expoente $1/2$ para a base proposta.",
    "hint": "Considere também o expoente 1/2, que já está reduzido.",
    "number": 3,
    "section": "Potências de expoente racional",
    "source": "Matemática do zero à criptografia · Caderno 10",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "A raiz cúbica de $-8$ é $-2$, pois três fatores negativos dão produto negativo e $2^3=8$. Para $2/6$, a raiz sexta de $(-8)^2=64$ é 2. O mesmo expoente deu dois resultados. Reduzir primeiro elimina essa divergência específica. Mas o valor em $1/2$, multiplicado por si mesmo, teria de dar $-8$. Todo quadrado real é não negativo. Podemos usar raízes ímpares explícitas de bases negativas, mas a extensão a todos os expoentes racionais com a lei pretendida exige base positiva.\n\n**Confira sua justificativa**\n\n- Comparei os dois resultados para o mesmo expoente.\n- Mostrei a obstrução que persiste mesmo com frações reduzidas."
        }
      ]
    },
    "answer": "As escritas resultam em $-2$ e $2$. Reduzir a fração não permite definir a potência real de expoente $1/2$ para a base proposta."
  }
];
