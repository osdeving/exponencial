import assert from 'node:assert/strict';
import { test } from 'node:test';
import katex from 'katex';
import { geometry, geometryTopics } from '../src/content/fluency/geometry';
import { calculate } from '../src/lib/calculator';
import { checkStep, generate, type Context } from '../src/lib/fluency';

test('A geometria fornece métodos distintos, passos exatos e endereços válidos', () => {
  const ids = new Set(geometry.map(s => s.id));
  assert.equal(ids.size, geometry.length);
  for (const id of Object.values(geometryTopics)) assert.ok(ids.has(id), id);
  for (const skill of geometry) {
    const variants = new Set<string>();
    for (const level of [0,1,2]) for (let seed=0; seed<60; seed++) {
      const item = generate(skill,seed,level);
      const label = skill.id+' '+level+' '+seed;
      assert.deepEqual(item,generate(skill,seed,level),label);
      variants.add(item.prompt);
      assert.ok(item.choices.includes(item.method), label);
      assert.equal(new Set(item.choices).size, 3, label);
      assert.ok(item.steps.length>=2, label);
      for (const step of item.steps) {
        const expected=calculate(step.expression);
        assert.equal(checkStep(step,expected).kind,'ok', label);
      }
      if(seed<5) for(const value of [item.prompt,item.why,...item.steps.map(s=>s.ask)]){
        assert.equal(value.split('$').length%2,1,label);
        for(const m of value.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1],{strict:'error',throwOnError:true});
      }
    }
    assert.ok(variants.size>=4,skill.id);
  }
});

test('Conferência independente dos resultados geométricos', () => {
  const context: Context = {a:3,b:4,c:5,d:6,n:0,level:1,pick:(...options)=>options[0]};
  // Triângulo de controle com catetos 9 e 12, hipotenusa 15.
  const expected:Record<string,string>={
    segmentos:'12',angulos:'121',poligonos:'120',trapezio:'25',escala:'300',
    pitagoras:'12',cordas:'18',setor:'4/3',reflexao:'-1',prisma:'30',
    cilindro:'33',projecao:'15',reta:'6',circunferencia:'12',conica:'24',
    vetor:'6',norma:'4/5',trig:'3/5',radiano:'1/2',periodo:'1/2',
    quadrante:'-4/5','arco-duplo':'7/25','ang-inscrito':'335/2',
  };
  for(const skill of geometry) {
    const item=skill.build(context);
    assert.equal(calculate(item.steps.at(-1)!.expression),expected[skill.id],skill.id);
  }
  for(const [id,result] of Object.entries({conica:'30',quadrante:'4/5','arco-duplo':'-7/25'})){
    const item=geometry.find(s=>s.id===id)!.build({...context,n:1});
    assert.equal(calculate(item.steps.at(-1)!.expression),result,id);
  }
});
