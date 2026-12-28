type Reference = [label:string, href:string];
const book = (title:string,slug:string) => (page:string):Reference => {
  const section=page.match(/^(\d+)-(\d+)/);
  const label=section ? 'seção '+section[1]+'.'+section[2] : 'cap. '+page.split('-')[0];
  return ['OpenStax · '+title+', '+label,'https://openstax.org/books/'+slug+'/pages/'+page];
};
const pre=book('Prealgebra 2e','prealgebra-2e');
const math=book('Contemporary Mathematics','contemporary-mathematics');
const at=book('Algebra and Trigonometry 2e','algebra-and-trigonometry-2e');
const precalc=book('Precalculus 2e','precalculus-2e');
const calc=book('Calculus Volume 1','calculus-volume-1');
const calc2=book('Calculus Volume 2','calculus-volume-2');
const stats=book('Introductory Statistics 2e','introductory-statistics-2e');
const obmep=(title:string,slug:string):Reference=>['OBMEP · '+title,'https://portaldaobmep.impa.br/uploads/material_teorico/'+slug+'.pdf'];
const portal=(id:number):Reference=>['Portal da OBMEP · Módulo '+id,'https://portaldaobmep.impa.br/index.php/modulo/ver?modulo='+id];
const levin=(label:string,chapter:string):Reference=>['Oscar Levin · '+label,'https://discrete.openmathbooks.org/dmoi4/sec_'+chapter+'.html'];
const rational=obmep('Números racionais','83e27izjxhs8g');
const functions=[at('3-1-functions-and-function-notation'),at('3-2-domain-and-range')];

// A chave curta corresponde ao código do tópico da grade, por exemplo NUM.05.
const sources:Record<string,Reference[]>={
  'natural-numbers':[pre('1-1-introduction-to-whole-numbers'),pre('1-key-concepts'),math('4-3-converting-with-base-systems')],
  'integers':[pre('3-1-introduction-to-integers'),pre('3-key-concepts')],
  'decimal-numbers':[pre('5-1-decimals'),pre('5-2-decimal-operations'),pre('5-3-decimals-and-fractions'),rational],
  'fractions':[rational,pre('4-1-visualize-fractions'),pre('4-2-multiply-and-divide-fractions'),pre('4-5-add-and-subtract-fractions-with-different-denominators'),pre('4-6-add-and-subtract-mixed-numbers')],
  'ratio-proportion-percentage':[pre('5-6-ratios-and-rate'),pre('6-1-understand-percent')],
  'num-05':[obmep('Dízimas periódicas e números reais','1qtwjeaa5f7s'),pre('5-3-decimals-and-fractions'),rational],
  'fundamentos-aritmetica':[
    ['Abramo Hefez · Iniciação à aritmética','https://server11.obmep.org.br/docs/apostila1.pdf'],
    ['N. Mohan Kumar · Construction of Number Systems','https://www.math.wustl.edu/~kumar/courses/310-2017/peano.pdf'],
    ['UC San Diego · Construção dos reais','https://math.ucsd.edu/~tkemp/140A/Construction.of.R.pdf'],
    ['Gonzaga University · Raízes e expoentes reais','https://connect.gonzaga.edu/asset/file/1499/ch01_supplement_roots_v02.html'],
    ['Dan Sloughter · A Primer of Real Analysis, seção 1.3','https://math.libretexts.org/Bookshelves/Analysis/A_Primer_of_Real_Analysis_%28Sloughter%29/01%3A_Fundamentals/1.03%3A_Rational_Numbers'],
    at('1-3-radicals-and-rational-exponents')
  ],
  'set-01':[math('2-key-concepts'),levin('Mathematical Statements','logic-statements'),levin('Implications','logic-implications'),levin('Rules of Logic','logic-rules')],
  'set-02':[math('1-1-basic-set-concepts'),math('1-2-subsets'),math('1-3-understanding-venn-diagrams'),math('1-5-set-operations-with-three-sets'),levin('Discrete Structures','intro-structures'),['Emory University · Argumento diagonal de Cantor','https://math.oxford.emory.edu/site/math125/cantorsDiagonalArgument/']],
  'set-03':[levin('Discrete Structures','intro-structures'),...functions],
  'algebra-foundations':[at('1-1-real-numbers-algebra-essentials'),at('13-1-sequences-and-their-notations')],
  'alg-02':[at('1-4-polynomials'),at('1-5-factoring-polynomials')],
  'alg-03':[at('1-6-rational-expressions'),book('Elementary Algebra 2e','elementary-algebra-2e')('8-6-solve-rational-equations')],
  'alg-08':[at('2-6-other-types-of-equations'),at('5-5-zeros-of-polynomial-functions')],
  'powers-roots':[at('1-2-exponents-and-scientific-notation'),at('1-3-radicals-and-rational-exponents')],
  'linear-equations':[at('2-2-linear-equations-in-one-variable'),at('2-3-models-and-applications')],
  'linear-systems':[at('11-1-systems-of-linear-equations-two-variables')],
  'quadratic-equations':[at('2-5-quadratic-equations')],
  'matrices-systems':[at('11-5-matrices-and-matrix-operations'),at('11-6-solving-systems-with-gaussian-elimination'),at('11-8-solving-systems-with-cramers-rule')],
  'polynomials':[at('1-4-polynomials'),at('1-5-factoring-polynomials'),at('5-4-dividing-polynomials')],
  'complex-numbers':[at('2-4-complex-numbers'),at('10-5-polar-form-of-complex-numbers')],
  functions,
  'fun-04':[at('3-6-absolute-value-functions'),at('5-6-rational-functions'),at('5-7-inverses-and-radical-functions')],
  'function-affine':[at('4-1-linear-functions'),at('4-2-modeling-with-linear-functions')],
  'function-quadratic':[at('5-1-quadratic-functions')],
  'exponential-logarithmic':[at('6-1-exponential-functions'),at('6-5-logarithmic-properties'),at('6-6-exponential-and-logarithmic-equations')],
  'progressions':[at('13-2-arithmetic-sequences'),at('13-3-geometric-sequences'),at('13-4-series-and-their-notations'),
    calc2('5-2-infinite-series'),calc2('5-3-the-divergence-and-integral-tests'),calc2('5-4-comparison-tests'),calc2('5-5-alternating-series'),calc2('5-6-ratio-and-root-tests')],
  'tri-02':[precalc('5-2-unit-circle-sine-and-cosine-functions'),precalc('6-1-graphs-of-the-sine-and-cosine-functions'),precalc('6-3-inverse-trigonometric-functions')],
  'tri-03':[precalc('7-2-sum-and-difference-identities'),precalc('7-3-double-angle-half-angle-and-reduction-formulas'),precalc('7-4-sum-to-product-and-product-to-sum-formulas'),precalc('7-5-solving-trigonometric-equations')],
  'trigonometry':[precalc('5-4-right-triangle-trigonometry'),precalc('8-1-non-right-triangles-law-of-sines'),precalc('8-2-non-right-triangles-law-of-cosines')],
  'geo-01':[obmep('Pontos, retas e planos','8ezxi92mh8sos')],
  'geo-05':[obmep('Quadriláteros','5pkn8kq0ujcwc'),pre('9-4-use-properties-of-rectangles-triangles-and-trapezoids')],
  'geo-06':[obmep('Círculos, arcos e ângulos inscritos','1s62g7z2ynq6f')],
  'geo-07':[math('10-5-tessellations')],
  'geo-09':[portal(27)],
  'geometry-similarity':[obmep('Semelhança entre triângulos','c72gbsow17sow'),obmep('Demonstrações do teorema de Pitágoras','gvzlyi6t1d4ow')],
  'geometry-basics':[portal(20)],
  'angles-polygons':[portal(17)],
  'spatial-geometry':[portal(40),portal(45)],
  'analytic-geometry':[portal(41)],
  'age-03':[obmep('Equação do círculo','7ti2p5yytyosg')],
  'age-04':[precalc('10-1-the-ellipse'),precalc('10-2-the-hyperbola'),precalc('10-3-the-parabola'),precalc('10-4-rotation-of-axes')],
  'age-05':[at('10-8-vectors')],
  'math-finance':[math('6-1-understanding-percent'),math('6-3-simple-interest'),math('6-4-compound-interest')],
  'combinatorics-probability':[precalc('11-5-counting-principles'),precalc('11-7-probability'),['PIC da OBMEP · Métodos de contagem e probabilidade','https://server11.obmep.org.br/docs/apostila2.pdf']],
  'statistics-probability':[stats('1-3-frequency-frequency-tables-and-levels-of-measurement'),stats('2-5-measures-of-the-center-of-the-data'),stats('3-1-terminology')],
  'descriptive-statistics':[stats('2-2-histograms-frequency-polygons-and-time-series-graphs'),stats('2-7-measures-of-the-spread-of-the-data')],
  'cal-01':[calc('2-2-the-limit-of-a-function'),calc('2-4-continuity')],
  'cal-02':[calc('3-1-defining-the-derivative'),calc('3-3-differentiation-rules'),calc('3-6-the-chain-rule'),calc('3-8-implicit-differentiation'),calc('4-7-applied-optimization-problems')],
  'cal-03':[calc('4-10-antiderivatives'),calc('5-1-approximating-areas'),calc('5-3-the-fundamental-theorem-of-calculus')],
  'cal-04':[
    book('Calculus Volume 2','calculus-volume-2')('4-1-basics-of-differential-equations'),
    ['Highline College · Programação linear','https://math.libretexts.org/Courses/Highline_College/Math_111%253A_College_Algebra/03%253A_Linear_Programming/3.03%253A_Graphical_Solutions'],
    ['Georgia Tech · Transformações matriciais','https://textbooks.math.gatech.edu/ila/matrix-transformations.html']
  ]
};
export function readingSources(topic:string):Reference[]{
  return sources[topic] ?? sources[topic.slice(0,6)] ?? [];
}

// A comparação editorial tem os objetivos, exemplos e limites de cada tópico.
export function coverageLink(topic:string){
  const key=topic.match(/^[a-z]+-\d\d(?=-)/)?.[0] ?? topic;
  let group='algebra';
  if(key==='fundamentos-aritmetica')group='fundamentos';
  else if(['natural-numbers','decimal-numbers','integers','ratio-proportion-percentage'].includes(key))group='aritmetica';
  else if(['num-05','fractions','set-01','set-02','set-03'].includes(key))group='fracoes-logica';
  else if(/^(geo|age-|angles-|spatial-|analytic-)/.test(key))group='geometria';
  else if(/^(cal-|tri|powers-|combinatorics-|statistics-|descriptive-|math-finance)/.test(key))group='dados-calculo';
  return 'https://github.com/osdeving/exponencial/blob/main/docs/cobertura-'+group+'.md';
}
