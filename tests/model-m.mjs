// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_M} from '../catalog-m.js';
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
const [root,trie,merge,wheel]=ITEMS_M.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let target=1;target<=99;target++){let last=10;for(let step=0;step<=12;step++){root.value={target,step};let p=root.interval,x=Math.sqrt(target);assert.ok(p.low<=x&&x<=p.high);assert.ok(p.high-p.low<=10/2**step+1e-12);assert.ok(p.high-p.low<=last+1e-12);assert.equal(p.mid,(p.low+p.high)/2);last=p.high-p.low;same(JSON.parse(root.saved),root.value);checked++}}
root.value={target:25,step:1};same(root.interval,{low:5,high:5,mid:5});
const words=["cast","casting","clay","fern","folio","grain","gravel","shell","slate","slip","stone","stencil"];let prefixes=new Set(['','x','zz']);for(let w of words)for(let i=1;i<=w.length;i++)prefixes.add(w.slice(0,i));for(let prefix of prefixes){trie.value={prefix};const want=words.filter(x=>x.startsWith(prefix)).sort();same(trie.matchingWords,want);let next=[...new Set(want.map(w=>w[prefix.length]).filter(Boolean))].sort();same(trie.nextBranches,next.map(letter=>({letter,count:want.filter(w=>w.startsWith(prefix+letter)).length})));same(JSON.parse(trie.saved),trie.value);checked++}
const left=[1,3,3,8],right=[2,3,6,8],ordered=[...left.map((value,index)=>({from:'left',index,value})),...right.map((value,index)=>({from:'right',index,value}))].sort((a,b)=>a.value-b.value);
for(let step=0;step<=8;step++){merge.value={step};let output=ordered.slice(0,step);same(merge.trace,{leftUsed:output.filter(x=>x.from==='left').length,rightUsed:output.filter(x=>x.from==='right').length,output});same(JSON.parse(merge.saved),merge.value);checked++}
for(let n=0;n<=7;n++)for(let k=0;k<2**n;k++){let word=n?k.toString(2).padStart(n,'0').replace(/0/g,'A').replace(/1/g,'B'):'';let trace=[0];for(let c of word){let x=trace.at(-1);trace.push(c==='A'?(x+1)%3:x===2?2:1-x)}for(let step=0;step<=n;step++){wheel.value={word,step};same(wheel.trace,trace);assert.equal(wheel.currentState,trace[step]);same(JSON.parse(wheel.saved),wheel.value);checked++}}
for(const x of [root,trie,merge,wheel]){const b=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),b);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Folio M source domain oracle:',checked,'actual isolated model combinations; browser geometry remains hosted.');
