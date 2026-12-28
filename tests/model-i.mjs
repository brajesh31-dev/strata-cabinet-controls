// Supplement against actual generated class source using inert DOM nodes only.
// Native scroll, pointer/caret, layout, accessibility and browser remain hosted gates.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_I} from '../catalog-i.js';
function load(item){
 let Klass;
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;disabled=false;checked=false;selectionStart=0;selectionEnd=0;scrollHeight=600;clientHeight=200;scrollTop=0;children=[];dataset={};nodes=new Map();
  setAttribute(){} removeAttribute(){} toggleAttribute(){} focus(){}
  setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []} append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=xs}
 }
 class Host{attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return this.fakeRoot=new FakeNode()}dispatchEvent(){}}
 class EventStub{constructor(type){this.type=type}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,Event:EventStub,document:{createElement:()=>new FakeNode()},customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});return new Klass();
}
const [scroll,mosaic,direction,distance,span,glyph]=ITEMS_I.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let n of [-20,...Array.from({length:21},(_,k)=>k*5),120]){scroll.value=n;let v=Math.max(0,Math.min(100,n));assert.equal(scroll.value,v);assert.equal(scroll.fakeRoot.querySelector('.paper').scrollTop,400*v/100);assert.equal(JSON.parse(scroll.saved),v);checked++}
for(let n=0;n<64;n++)for(let brush=0;brush<4;brush++){let cells=Array.from({length:16},(_,k)=>(n+k*3+Math.floor(k/3))%4);mosaic.value={cells,brush};same(mosaic.toneCounts,[0,1,2,3].map(t=>cells.filter(x=>x===t).length));same(JSON.parse(mosaic.saved),mosaic.value);checked++}
mosaic.value={cells:Array(16).fill(0),brush:3};mosaic.fakeRoot.querySelector('.c2').onclick({detail:0});assert.equal(mosaic.value.cells[2],3);assert.equal(mosaic.canUndo,true);assert.equal(mosaic.undo(),true);assert.equal(mosaic.value.cells[2],0);assert.equal(mosaic.canUndo,false);
for(const dir of ['ltr','rtl'])for(const align of ['start','center','end','justify']){direction.value={direction:dir,align};let expected=align==='start'?(dir==='ltr'?18:82):align==='end'?(dir==='ltr'?82:18):50;assert.equal(direction.markerPosition,expected);same(JSON.parse(direction.saved),direction.value);checked++}
function oracle(a,b){a=[...a];b=[...b];let m=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=0;i<=a.length;i++)m[i][0]=i;for(let j=0;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+Number(a[i-1]!==b[j-1]));return m[a.length][b.length]}
const texts=['','a','b','abc','acb','kitten','sitting','😀a','😀😀','<literal>'];
for(const left of texts)for(const right of texts){distance.value={left,right};assert.equal(distance.distance,oracle(left,right));same(JSON.parse(distance.saved),distance.value);checked++}
for(let row of [-1,0,1,2,3])for(let column of [-1,0,1,2,3])for(let rows of [0,1,2,3,4])for(let columns of [0,1,2,3,4]){span.value={row,column,rows,columns};let v=span.value;assert.ok(v.row>=0&&v.column>=0&&v.rows>=1&&v.columns>=1&&v.row+v.rows<=3&&v.column+v.columns<=3);assert.equal(span.coveredCells,v.rows*v.columns);assert.equal(span.tileCount,10-v.rows*v.columns);assert.equal(span.fakeRoot.querySelector('.grid').children.length,span.tileCount);same(JSON.parse(span.saved),v);checked++}
for(let text of ['','abc','😀A','A B','Slate','<literal>',' x y '])for(let start of [-1,0,1,3,99])for(let end of [-1,0,1,3,99]){glyph.value={text,start,end};let v=glyph.value;assert.ok(v.start>=0&&v.end>=v.start&&v.end<=text.length);assert.equal(glyph.selectedText,text.slice(v.start,v.end));assert.equal(glyph.selectionLength,v.end-v.start);same(JSON.parse(glyph.saved),v);checked++}
assert.equal(checked,1187);console.log(checked+' actual standalone source-state combinations plus direct model keyboard stroke/undo passed (inert DOM only).');
