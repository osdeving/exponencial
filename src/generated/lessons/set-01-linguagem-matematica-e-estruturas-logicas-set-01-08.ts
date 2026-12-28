/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "# Negação de enunciados\n\nDizer que nem todos passaram significa que pelo menos um não passou. Por isso $\\neg\\forall x\\,P(x)$ equivale a $\\exists x\\,\\neg P(x)$. Dizer que nenhum passou significa que todos falharam, de modo que $\\neg\\exists x\\,P(x)$ equivale a $\\forall x\\,\\neg P(x)$.\n\nPara negar uma conjunção, basta uma falha. Para negar uma disjunção, ambas as alternativas precisam falhar.\n\n## Exemplo resolvido\n\nA frase “todo valor registrado está entre 2 e 8, inclusive” falha se existe um registro $x$ com $x<2$ ou $x>8$. Os valores 2 e 8 satisfazem a frase original, por isso ficam de fora da negação.\n\nTrocar “todo” por “nenhum” é excessivo. A lista $(2,10)$ já invalida a frase, embora contenha um dado no intervalo.";
