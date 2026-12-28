// Supplemental actual standalone model test with inert DOM nodes. Native browser still required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_H} from '../catalog-h.js';
const lineage=JSON.parse(readFileSync('provenance/folio-h/lineage.json','utf8'));
const relief= lineage.assets.find(x=>x.asset.endsWith('aspect-relief.webp')).size;
function load(item){
 let Klass;
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;disabled=false;checked=false;naturalWidth=relief[0];naturalHeight=relief[1];children=[];dataset={};nodes=new Map();
  setAttribute(){} removeAttribute(){} toggleAttribute(){}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []} append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=xs} focus(){}
 }
 class Host{attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return new FakeNode()}dispatchEvent(){}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,document:{createElement:()=>new FakeNode()},customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});return new Klass();
}
const [fit,gradient,matrix,tabs,spool,triangle]=ITEMS_H.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let width of [0,25,40,60,84,100])for(let height of [0,25,40,60,84,100])for(const mode of ['contain','cover']){fit.value={width,height,mode};let v=fit.value,a=v.width/100,b=v.height/(100*relief[1]/relief[0]);assert.equal(fit.fitScale,mode==='contain'?Math.min(a,b):Math.max(a,b));same(JSON.parse(fit.saved),v);checked++}
for(let a of ['#000000','#ffffff','#123456','#fedcba'])for(let b of ['#000000','#ffffff','#13579b','#aabbcc'])for(let middle of [0,10,50,75,100]){gradient.value={a,b,middle};let expected='#'+[1,3,5].map(k=>Math.round((parseInt(a.slice(k,k+2),16)+parseInt(b.slice(k,k+2),16))/2).toString(16).padStart(2,'0')).join('');assert.equal(gradient.middleColor,expected);assert.equal(gradient.cssGradient,'linear-gradient(90deg, '+a+' 0%, '+expected+' '+middle+'%, '+b+' 100%)');same(JSON.parse(gradient.saved),gradient.value);checked++}
for(let rows of [2,3])for(let n=0;n<50;n++){let columns=6/rows,cells=Array.from({length:6},(_,k)=>(n+k*13)%100);matrix.value={rows,columns,cells};assert.equal(matrix.transpose(),true);let v=matrix.value;assert.equal(v.rows,columns);assert.equal(v.columns,rows);for(let r=0;r<rows;r++)for(let c=0;c<columns;c++)assert.equal(v.cells[c*rows+r],cells[r*columns+c]);assert.equal(matrix.transpose(),true);same(matrix.value,{rows,columns,cells});same(JSON.parse(matrix.saved),matrix.value);checked++}
for(let v of [0,1,2,-1,3,9]){let last=tabs.value;tabs.value=v;assert.equal(tabs.value,v>=0&&v<=2?v:last);assert.equal(JSON.parse(tabs.saved),tabs.value);checked++}
for(let text of ['','A','AAA','ABAB','😀😀😀A','a  a','\n\n\t','<literal>','zzzyyyxxx'])for(let index of [-1,0,1,10,999]){spool.value={text,index};let runs=spool.runs;assert.equal(spool.decodedText,text);assert.equal(runs.reduce((n,r)=>n+r.count,0),[...text].length);assert.ok(runs.every((r,i)=>r.count>0&&(!i||runs[i-1].symbol!==r.symbol)));assert.equal(spool.value.index,Math.max(0,Math.min(Math.max(0,runs.length-1),index)));same(JSON.parse(spool.saved),spool.value);checked++}
const points=[[0,0],[0,100],[100,0],[100,100],[50,50],[25,75]];
for(const a of points)for(const b of points)for(const c of points)for(let active of [0,1,2]){triangle.value={points:[a,b,c],active};let expected=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/2;assert.equal(triangle.area,expected);same(JSON.parse(triangle.saved),triangle.value);checked++}
assert.equal(checked,951);console.log(checked+' original source-state combinations passed with inert DOM stubs (not browser or rendered paint).');
