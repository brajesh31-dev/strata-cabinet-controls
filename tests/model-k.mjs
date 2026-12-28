// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_K} from '../catalog-k.js';
function load(item){
 let Klass,next=0,timers=new Map();
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;checked=false;disabled=false;children=[];dataset={};nodes=new Map();offsetTop=0;clientHeight=100;scrollTop=0;
  setAttribute(){} removeAttribute(){} toggleAttribute(){} focus(){}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []} append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=xs}
 }
 class Host{isConnected=true;attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return this.fakeRoot=new FakeNode()}dispatchEvent(){}}
 class EventStub{constructor(type){this.type=type}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,Event:EventStub,document:{createElement:()=>new FakeNode(),createTextNode:s=>({textContent:s})},setTimeout:(fn,ms)=>{let id=++next;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id),customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});
 const x=new Klass();x.fakeTimers=timers;x.tick=()=>{const [id,t]=timers.entries().next().value;timers.delete(id);t.fn();return t.ms};return x;
}
const [wrap,pages,proof,curve,kernel,rank]=ITEMS_K.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(const width of [-7,35,39.4,76,100])for(const mode of ['normal','pre-wrap','pre'])for(const text of ['', 'a  b', '<literal>','one\ntwo']){wrap.value={width,mode,text};same(wrap.value,{width:Math.max(35,Math.min(76,Math.round(width))),mode,text});same(JSON.parse(wrap.saved),wrap.value);assert.equal(wrap.fakeRoot.querySelector('.paper').textContent,text);checked++}
for(const text of ['', '   ','A','A  B C\nD E F G H I J','amber oak'])for(let capacity=2;capacity<=8;capacity++)for(let page=-1;page<8;page++){pages.value={text,capacity,page};const words=text.match(/\S+/g)||[],expected=[];for(let i=0;i<words.length;i++) {const k=Math.floor(i/capacity);expected[k]=(expected[k]?expected[k]+' ':'')+words[i]}same(pages.pages,expected);assert.equal(pages.value.page,Math.max(0,Math.min(Math.max(0,expected.length-1),page)));assert.equal(pages.currentPage,expected[pages.value.page]||'');same(JSON.parse(pages.saved),pages.value);checked++}
for(const text of ['', 'AbC','ß','İ','Σ', '<literal>', 'A\nB'])for(const mode of ['literal','upper','lower']){proof.value={text,mode};const want=mode==='upper'?text.toUpperCase():mode==='lower'?text.toLowerCase():text;assert.equal(proof.proofText,want);assert.equal(proof.fakeRoot.querySelector('.paper').textContent,want);same(JSON.parse(proof.saved),proof.value);checked++}
for(let input=0;input<=100;input++)for(const c of ['linear','square','root']){curve.value={input,curve:c};const want=c==='linear'?input:c==='square'?input**2/100:Math.sqrt(input*100);assert.ok(Math.abs(curve.mapped-want)<1e-10);same(JSON.parse(curve.saved),curve.value);checked++}
const box=[12,21,16,27,45,33,24,39,28],cross=[7,11,11,17,25,23,19,29,23];for(let cell=0;cell<9;cell++)for(const k of ['box','cross','center']){kernel.value={cell,kernel:k};const want=k==='box'?box[cell]:k==='cross'?cross[cell]:2*(cell+1);assert.equal(kernel.sum,want);same(JSON.parse(kernel.saved),kernel.value);checked++}
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let m=0;m<4;m++)for(const rule of ['competition','dense']){const scores=[i,j,k,m];rank.value={scores,rule};const ordered=[...scores].sort((a,b)=>b-a);const r=rule==='dense'?[...new Set(ordered)]:ordered;same(rank.ranks,scores.map(x=>r.indexOf(x)+1));same(JSON.parse(rank.saved),rank.value);let copy=rank.value;copy.scores[0]=99;assert.equal(rank.value.scores[0],i);checked++}
for(const x of [wrap,pages,proof,curve,kernel,rank]){const before=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),before);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Folio K source domain oracle:',checked,'actual isolated model combinations; browser geometry remains hosted.');
