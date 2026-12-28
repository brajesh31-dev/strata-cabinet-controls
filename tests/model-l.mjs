// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_L} from '../catalog-l.js';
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
const [prefix,bracket,freq,queue,justify,diff]=ITEMS_L.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
const numbers=[3,1,4,1,5,9,2,6];
for(let a=0;a<8;a++)for(let b=a;b<8;b++){prefix.value={start:a,end:b};assert.equal(prefix.rangeSum,numbers.slice(a,b+1).reduce((x,y)=>x+y,0));same(prefix.prefixTotals,Array.from({length:9},(_,i)=>numbers.slice(0,i).reduce((x,y)=>x+y,0)));same(JSON.parse(prefix.saved),prefix.value);checked++}
const cases=[['',true,null,'balanced',0],['([{}])',true,null,'balanced',0],['([)]',false,2,'mismatch',2],['(',false,0,'unclosed',1],['a{[',false,2,'unclosed',2],['a]',false,1,'mismatch',0],['[]x',true,null,'balanced',0],['{} [)',false,4,'mismatch',1]];
for(const [text,valid,index,reason,depth] of cases){bracket.value={text};same(bracket.proof,{valid,index,reason,depth});same(JSON.parse(bracket.saved),bracket.value);checked++}
const alphabet=['(',')','[',']'];function strings(n){return n?strings(n-1).flatMap(x=>alphabet.map(c=>x+c)):['']};for(let n=0;n<=5;n++)for(const text of strings(n)){bracket.value={text};let x=text;for(let i=0;i<=n;i++)x=x.replace(/\(\)|\[\]/g,'');assert.equal(bracket.proof.valid,x==='');checked++}
for(const text of ['', 'a A a B', 'b   a b a', 'ß SS ß', 'x\ny x','a! a? a!'])for(const mode of ['fold','literal']){freq.value={text,mode};let a=(text.match(/\S+/g)||[]).map(x=>mode==='fold'?x.toLowerCase():x),unique=[...new Set(a)];unique.sort((x,y)=>a.filter(t=>t===y).length-a.filter(t=>t===x).length);same(freq.frequencies,unique.map(token=>({token,count:a.filter(t=>t===token).length})));same(JSON.parse(freq.saved),freq.value);checked++}
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){queue.value={entries:[{id:1,priority:a},{id:2,priority:b},{id:3,priority:c}],nextId:4,draft:2};let expected=[{id:1,priority:a},{id:2,priority:b},{id:3,priority:c},{id:4,priority:2}];assert.equal(queue.insert(),true);let extracted=[];while(queue.ordered.length){let e=queue.extract();extracted.push(e)}same(extracted,expected.sort((x,y)=>x.priority-y.priority||x.id-y.id));assert.equal(queue.extract(),null);same(JSON.parse(queue.saved),queue.value);checked++}
queue.value={entries:Array.from({length:6},(_,i)=>({id:i+1,priority:i})),nextId:7,draft:0};assert.equal(queue.insert(),false);queue.value={entries:[],nextId:1000,draft:0};assert.equal(queue.insert(),false);
for(const mode of ['flex-start','center','flex-end','space-between','space-around','space-evenly']){justify.value={mode};same(justify.value,{mode});same(JSON.parse(justify.saved),justify.value);checked++}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){diff.value={samples:[a,b,c,d]};same(diff.rows,[[a,b,c,d],[b-a,c-b,d-c],[c-2*b+a,d-2*c+b],[d-3*c+3*b-a]]);same(JSON.parse(diff.saved),diff.value);checked++}
for(const x of [prefix,bracket,freq,queue,justify,diff]){const b=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),b);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Folio L source domain oracle:',checked,'actual isolated model combinations; browser geometry remains hosted.');
