import { test } from 'node:test';
import assert from 'node:assert/strict';
import { typeMath } from '../src/lib/mathInput';

test('preencher os dois campos da fração e voltar ao numerador',()=>{
  let s = { text:'', start:0, end:0 };
  for(const k of ['a/b','3','→','5','→'])s=typeMath(s,k);
  assert.deepEqual(s,{ text:'(3)/(5)', start:7, end:7 });
  for(const k of ['←','←','←'])s=typeMath(s,k);
  assert.equal(s.start,2);
});
test('preservar o texto ao redor de raiz, expoente e fração',()=>{
  const s={text:'f=x+3',start:2,end:5};
  assert.equal(typeMath(s,'√').text,'f=√(x+3)');
  assert.equal(typeMath(s,'xⁿ').text,'f=(x+3)^()');
  assert.equal(typeMath(s,'a/b').text,'f=(x+3)/()');
  assert.equal(typeMath(s,'1/3').text,'f=1/3');
  assert.equal(typeMath(s,'⌫').text,'f=');
});
test('apagar um símbolo inteiro e respeitar os limites da caixa',()=>{
  const s={text:'𝑥',start:2,end:2};
  assert.deepEqual(typeMath(s,'→'),s);
  const empty=typeMath(s,'⌫');
  assert.deepEqual(empty,{text:'',start:0,end:0});
  assert.deepEqual(typeMath(empty,'←'),empty);
  assert.deepEqual(typeMath(empty,'⌫'),empty);
});
