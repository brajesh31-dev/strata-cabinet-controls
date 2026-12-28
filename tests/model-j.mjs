// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_J} from '../catalog-j.js';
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
const [split,stack,pivot,find,detent,frame]=ITEMS_J.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let n of [-20,...Array.from({length:21},(_,k)=>k*5),120]){split.value=n;assert.equal(split.value,Math.max(20,Math.min(80,n)));assert.equal(JSON.parse(split.saved),split.value);checked++}
function permute(a){if(!a.length)return [[]];return a.flatMap((x,i)=>permute(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
let ids=['fern','spiral','shell','rings'];for(let order of permute(ids))for(let selected of ids){stack.value={order,selected};assert.equal(stack.frontLayer,order.at(-1));let old=order.indexOf(selected);assert.equal(stack.move(1),old<3);if(old<3){let expected=[...order];[expected[old],expected[old+1]]=[expected[old+1],expected[old]];same(stack.value.order,expected);assert.equal(stack.move(-1),true);same(stack.value.order,order)}assert.equal(stack.bringFront(),old!==3);assert.equal(stack.frontLayer,selected);same(JSON.parse(stack.saved),stack.value);checked++}
const rec=[[0,0,3,'first'],[0,0,5,'second'],[0,1,2,'first'],[1,0,4,'second'],[1,1,6,'first'],[1,1,1,'second'],[2,0,7,'first'],[2,1,3,'second']];
for(let mode of ['count','sum'])for(let scope of ['all','first','second']){pivot.value={mode,scope};let expected=Array.from({length:3},(_,r)=>Array.from({length:2},(_,c)=>rec.filter(p=>p[0]===r&&p[1]===c&&(scope==='all'||scope===p[3])).reduce((n,p)=>n+(mode==='sum'?p[2]:1),0)));same(pivot.matrix,expected);assert.equal(pivot.grandTotal,expected.flat().reduce((a,b)=>a+b,0));same(JSON.parse(pivot.saved),pivot.value);checked++}
for(let text of ['','a','aaaaa','Slate proof','😀😀a','a a a','<literal>','abcabc'])for(let query of ['','a','aa','proof','😀',' ','<','abc'])for(let index of [-1,0,1,99]){find.value={text,query,index};let expected=[];if(query)for(let k=0;k+query.length<=text.length;){if(text.slice(k,k+query.length)===query){expected.push(k);k+=query.length}else k++}same(find.matchOffsets,expected);assert.equal(find.selectedOffset,expected[Math.max(0,Math.min(Math.max(0,expected.length-1),index))]??null);same(JSON.parse(find.saved),find.value);checked++}
for(let requested=0;requested<=100;requested++)for(let step of [5,10,20,25]){detent.value={requested,step};let allowed=Array.from({length:100/step+1},(_,k)=>k*step).sort((a,b)=>Math.abs(a-requested)-Math.abs(b-requested)||b-a);assert.equal(detent.snapped,allowed[0]);same(JSON.parse(detent.saved),detent.value);checked++}
for(let n=0;n<=5;n++)for(let rate of [1,2,4])for(let loop of [false,true]){frame.pause();frame.value={frame:n,rate,loop};assert.equal(frame.play(),loop||n<5);if(frame.playing){assert.equal(frame.tick(),1000/rate);assert.equal(frame.value.frame,n===5?0:n+1);assert.equal(frame.playing,loop||n+1<5);frame.pause();assert.equal(frame.fakeTimers.size,0)}same(JSON.parse(frame.saved),frame.value);checked++}
assert.equal(checked,821);console.log(checked+' actual source-state combinations passed, including manually driven visual-only frame lifecycle (inert DOM/fake timer; not hosted browser).');
