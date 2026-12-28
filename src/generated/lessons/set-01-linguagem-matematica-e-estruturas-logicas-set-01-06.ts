/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "# Conectivos lógicos básicos\n\nPara afirmações $P,Q$, a conjunção $P\\land Q$ exige ambas. A disjunção $P\\lor Q$ admite pelo menos uma, inclusive as duas. A negação $\\neg P$ troca o valor lógico.\n\nA implicação $P\\Rightarrow Q$ proíbe exatamente o caso $P$ verdadeiro e $Q$ falso. Por isso equivale a $\\neg P\\lor Q$. O bicondicional $P\\iff Q$ exige as duas implicações.\n\n## Exemplo resolvido\n\nPara um inteiro $n$, tome $P$ como “4 divide $n$” e $Q$ como “2 divide $n$”. Com $n=6$, $P$ é falsa e $Q$ verdadeira. Assim, $P\\Rightarrow Q$ não falha nesse teste, mas a recíproca falha.\n\nNo geral, $n=4k=2(2k)$ prova a primeira implicação.\n\nTestar $n=8$ faria as duas condições verdadeiras e esconderia o erro da recíproca.";
