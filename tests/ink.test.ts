import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blank, change, decode, encode, isCleared, redo, undo, type Stroke } from '../src/components/study-tools/ink/notebook';
import { bounds, focus, limit, moveOffset, outline, selectedBox, snap, startCamera, touches, translate } from '../src/components/study-tools/ink/geometry';

const line: Stroke = { pen: 1, points: [[10,10,1],[200,10,2]] };
const old = { width:300, height:225, strokes:[line] };

test('o rascunho v1 mantém o traçado, as proporções e a possibilidade de desfazer uma limpeza',()=>{
  const page = decode(JSON.stringify({ version:1, sheet:old })).pages[0];
  assert.deepEqual(page.sheet,{...old,paper:'dots'});
  const recovery = decode(JSON.stringify({ version:1, cleared:old })).pages[0];
  assert.equal(isCleared(recovery),true);
  assert.deepEqual(undo(recovery).sheet,page.sheet);
  assert.throws(()=>decode('{"version":1,"sheet":{"width":"erro"}}'));
  assert.throws(()=>decode('{"version":2,"pages":[]}'));
  assert.throws(()=>decode(JSON.stringify({ version:1, sheet:{...old,strokes:[{pen:999,points:[[1,2,3]]}]} })));
});

test('o papel e o histórico de cada folha são independentes',()=>{
  const page = change(blank(),{...old,paper:'grid'});
  const cleared = change(page,{...page.sheet,strokes:[]});
  const book = decode(encode({page:1,pages:[cleared,blank('lines')]}));
  assert.equal(book.page,1);
  assert.equal(book.pages[1].sheet.paper,'lines');
  assert.equal(book.pages[1].past.length,0);
  assert.deepEqual(undo(book.pages[0]).sheet,page.sheet);
  assert.deepEqual(redo(undo(book.pages[0])).sheet,cleared.sheet);
  assert.equal(change(undo(cleared),blank().sheet).future.length,0);
});

test('a régua corrige desvios pequenos e mantém as diagonais',()=>{
  assert.deepEqual(snap([10,10,1],[200,13,2]),[200,10,1]);
  assert.deepEqual(snap([10,10,1],[9,190,2]),[10,190,1]);
  assert.deepEqual(snap([10,10,1],[121,43,2]),[121,43,1]);
  assert.ok(outline([[1,2,1]]).length);
  assert.ok(!outline([[0,0,1],[0,0,1],[0,0,1]]).includes('NaN'));
  assert.notEqual(outline(line.points),outline([[10,10,1],[200,10,1]]));
});

test('a borracha reconhece um segmento comprido e um ponto isolado',()=>{
  assert.equal(touches(line,{x:145,y:12},3),true);
  assert.equal(touches(line,{x:202,y:10},1),true);
  assert.equal(touches(line,{x:108,y:17},3),false);
  assert.equal(touches({pen:0,points:[[120,12,2]]},{x:120,y:10},1),true);
});

test('mover os traços respeita as bordas sem alterar o original',()=>{
  const copy = translate(line,{x:0,y:100});
  const box = selectedBox([line,copy])!;
  assert.deepEqual(bounds(line),{x:9,y:8,width:193,height:4});
  assert.deepEqual(box,{x:9,y:8,width:193,height:104});
  assert.deepEqual(moveOffset(box,{x:-500,y:500},old),{x:-9,y:113});
  assert.equal(line.points[0][1],10);
  assert.equal(copy.points[0][1],110);
});

test('o zoom mantém o ponto sob os dedos e limita a vista à folha',()=>{
  const screen = {width:300,height:150};
  const center = {x:150,y:75};
  const z = focus(startCamera,screen,old,center,center,2);
  assert.deepEqual(z,{x:75,y:37.5,zoom:2});
  assert.deepEqual(focus(z,screen,old,center,center,1),startCamera);
  assert.deepEqual(limit({x:-100,y:900,zoom:1},screen,old),{x:0,y:75,zoom:1});
  assert.equal(limit({x:0,y:0,zoom:100},screen,old).zoom,6);
  assert.equal(limit({x:0,y:0,zoom:0},screen,old).zoom,2/3);
});
