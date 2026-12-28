/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "# Arranjos, Permutações e Combinações\n\nPara ordenar $n$ pessoas distintas, a primeira posição tem $n$ escolhas, a segunda $n-1$ e assim por diante. O produto é $n!$. Por convenção $0!=1$, pois existe uma única lista vazia.\n\nPreencher só $k$ posições sem repetição dá $n!/(n-k)!$ arranjos. Se interessa apenas o grupo, cada grupo apareceu $k!$ vezes. Dividir por esse fator dá $\\binom nk=n!/[k!(n-k)!]$, para $0\\le k\\le n$.\n\n## Exemplo resolvido\n\nEntre seis pessoas, escolher presidente e vice dá $6\\cdot5=30$ duplas ordenadas. Para uma comissão sem cargos, Ana e Bia representam a mesma dupla que Bia e Ana. Cada comissão aparece duas vezes e há $30/2=15$.\n\nEm uma palavra com letras repetidas há outra duplicação. Em ARARA, permutar os três A ou os dois R não altera a palavra. Há $5!/(3!2!)=10$ ordens distintas.";
