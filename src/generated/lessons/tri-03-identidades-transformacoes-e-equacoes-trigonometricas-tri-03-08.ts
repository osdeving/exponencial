/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "## Sistemas trigonométricos\n\nAo resolver condições simultâneas em um mesmo ângulo, chame $u=\\cos x$ e $v=\\sin x$. Acrescente $u^2+v^2=1$. Cada par sobre esse círculo determina um ângulo em $[0,2\\pi)$ e todos os seus equivalentes por voltas inteiras.\n\nSe houver uma relação linear entre $u$ e $v$, a questão vira uma interseção entre reta e circunferência. Depois de resolver, teste cada par nas demais condições.\n\n### Como a desigualdade escolhe o ponto\n\nProcure $x$ em $[0,2\\pi)$ com $\\cos x+\\sin x=1$ e $\\cos x<\\sin x$. Da soma vem $v=1-u$. Substitua em $u^2+v^2=1$. Resulta $2u(u-1)=0$. Os pares são $(0,1)$ e $(1,0)$. Só o primeiro tem $u<v$. Logo $x=\\pi/2$.\n\nVerificar apenas se cada componente está entre $-1$ e $1$ não basta. O par $(1,1)$ satisfaz esses limites e fica fora do círculo.";
