// Supplemental source-model gate: evaluates real standalone classes with inert DOM stubs.
// Does NOT replace hosted browser interaction, actual native form/DOM or accessibility tests.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_F} from '../catalog-f.js';
function load(item){
 let Klass;
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;disabled=false;checked=false;
  setAttribute(){} removeAttribute(){} toggleAttribute(){}
 }
 class Host{
  attachInternals(){return{setFormValue:v=>{this.saved=v}}}
  attachShadow(){const nodes=new Map();return{querySelector:s=>{if(!nodes.has(s))nodes.set(s,new FakeNode());return nodes.get(s)},querySelectorAll:()=>[]}}
  dispatchEvent(){}
 }
 const code=readFileSync('controls/'+item.slug+'/index.js','utf8');
 vm.runInNewContext(code,{HTMLElement:Host,customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});
 return new Klass();
}
const [reg,interval,contrast,radix,round,rule]=ITEMS_F.map(load);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
let checked=0;
for(let x=-40;x<=40;x+=5)for(let y=-40;y<=40;y+=5){reg.value={x,y};assert.equal(reg.error,Math.hypot(x,y));same(JSON.parse(reg.saved),{x,y});checked++}
reg.value={x:99,y:-99};same(reg.value,{x:40,y:-40});reg.value={x:NaN,y:5};same(reg.value,{x:40,y:-40});
let count=0;for(let a=0;a<=5;a++)for(let b=a;b<=5;b++)for(let c=0;c<=5;c++)for(let d=c;d<=5;d++){
 interval.value=[[a,b],[c,d]];let covered=0;for(let n=0;n<5;n++)if((a<=n&&b>n)||(c<=n&&d>n))covered++;
 assert.equal(interval.coveredLength,covered);same(JSON.parse(interval.saved),[[a,b],[c,d]]);const merged=interval.merged;assert.ok(merged.every((p,i)=>p[0]<=p[1]&&(!i||merged[i-1][1]<p[0])));count++
}assert.equal(count,441);checked+=count;
let a='#ffffff',b='#000000';contrast.value={a,b};assert.equal(contrast.ratio,21);contrast.value={a:b,b:a};assert.equal(contrast.ratio,21);contrast.value={a:'#123456',b:'#123456'};assert.equal(contrast.ratio,1);contrast.value={a:'bad',b:'#fff000'};same(contrast.value,{a:'#123456',b:'#123456'});checked+=4;
count=0;for(const base of [2,8,10,16])for(let integer=0;integer<=255;integer++){radix.value={integer,base};assert.equal(parseInt(radix.representation,base),integer);same(JSON.parse(radix.saved),{integer,base});count++}assert.equal(count,1024);checked+=count;
count=0;for(const milli of [-99999,-1500,-1255,-1250,-1050,-15,-5,-1,0,1,5,15,1050,1250,1255,1500,99999])for(let precision=0;precision<=3;precision++)for(const mode of ['half-away','floor','ceil']){
 round.value={milli,precision,mode};const f=10**(3-precision),q=mode==='floor'?Math.floor(milli/f):mode==='ceil'?Math.ceil(milli/f):Math.sign(milli)*Math.floor((Math.abs(milli)+f/2)/f);
 assert.equal(round.roundedText,(q/10**precision).toFixed(precision));same(JSON.parse(round.saved),{milli,precision,mode});count++;
}assert.equal(count,204);checked+=count;
count=0;for(let mask=0;mask<8;mask++)for(const mode of ['all','any','odd']){const flags=[0,1,2].map(k=>!!(mask&(1<<k)));rule.value={flags,mode};assert.equal(rule.truth,mode==='all'?flags.every(Boolean):mode==='any'?flags.some(Boolean):flags.reduce((a,b)=>a!==b,false));same(JSON.parse(rule.saved),{flags,mode});count++}assert.equal(count,24);checked+=count;
assert.equal(checked,1986);
console.log(checked+' source-state model combinations passed (inert DOM stubs; actual hosted browser gate separate).');
