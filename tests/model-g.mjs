// Supplemental actual standalone class domain tests with inert DOM nodes only.
// Hosted real native DOM, visual geometry, accessibility and interactions remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_G} from '../catalog-g.js';
function load(item){
 let Klass;
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;disabled=false;checked=false;indeterminate=false;children=[];dataset={};nodes=new Map();
  setAttribute(){} removeAttribute(){} toggleAttribute(){}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []}
  append(n){this.children.push(n)}
  replaceChildren(...xs){this.children=xs}
 }
 class Host{attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return new FakeNode()}dispatchEvent(){}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,document:{createElement:()=>new FakeNode()},customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});
 return new Klass();
}
const [crop,median,split,pattern,tree,plot]=ITEMS_G.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let x of [-10,0,25,80,100])for(let y of [-10,0,25,80,100])for(let width of [10,20,50,100,110])for(let height of [10,20,50,100,110]){crop.value={x,y,width,height};let v=crop.value;assert.ok(v.width>=20&&v.height>=20&&v.x>=0&&v.y>=0&&v.x+v.width<=100&&v.y+v.height<=100);assert.equal(crop.visibleArea,v.width*v.height/100);same(JSON.parse(crop.saved),v);checked++}
assert.equal(checked,625);
for(let n=0;n<=7;n++)for(let offset=0;offset<17;offset++){let a=Array.from({length:n},(_,k)=>(k*19+offset*7)%100);median.value=a;const sorted=[...a].sort((x,y)=>x-y);same(median.sorted,sorted);same(median.value,a);let expected=n===0?null:n%2?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2;assert.equal(median.median,expected);checked++}
for(const text of ['', 'a', 'a|b||','||','a,b,,','a\n\nb\n','  ','<local>'])for(const [delimiter,sep] of [['pipe','|'],['comma',','],['newline','\n']])for(let index of [-1,0,1,99]){split.value={text,delimiter,index};let pieces=text.split(sep);same(split.segments,pieces);assert.equal(split.selectedText,pieces[Math.max(0,Math.min(pieces.length-1,index))]);same(JSON.parse(split.saved),split.value);checked++}
for(let columns=1;columns<=5;columns++)for(let rows=1;rows<=5;rows++)for(const mode of ['straight','stagger','mirror']){pattern.value={columns,rows,mode};assert.equal(pattern.tileCount,columns*rows);same(JSON.parse(pattern.saved),pattern.value);checked++}
for(let mask=0;mask<64;mask++){let a=Array.from({length:6},(_,k)=>!!(mask&(1<<k)));tree.value=a;let states=[0,1].map(g=>{let n=a.slice(g*3,g*3+3).filter(Boolean).length;return n===0?'none':n===3?'all':'mixed'});same(tree.groupStates,states);same(JSON.parse(tree.saved),a);checked++}
for(let a of [0,25,100])for(let b of [0,37,100])for(let c of [0,63,100])for(let query=0;query<=100;query+=5){plot.value={a,b,c,query};let pair=query<=50?[a,b]:[b,c],t=(query%50)/50;if(query===50||query===100)t=1;let expected=query===50?b:query===100?c:pair[0]*(1-t)+pair[1]*t;assert.ok(Math.abs(plot.interpolated-expected)<1e-9);same(JSON.parse(plot.saved),plot.value);checked++}
assert.equal(checked,1563);console.log(checked+' actual standalone source-state combinations passed with inert DOM stubs (not a browser test).');
