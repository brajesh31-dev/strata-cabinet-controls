import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_M} from '../catalog-m.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('.'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const raw=new URL(req.url,'http://localhost').pathname,p=resolve(root,'.'+raw+(raw.endsWith('/')?'index.html':''));if(relative(root,p).startsWith('..')){res.writeHead(403);res.end();return}const bytes=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(bytes)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port,width=Number(process.env.STRATA_WIDTH||930),motion=process.env.STRATA_MOTION||'no-preference';let browser;const passed=[];
try{
 const executablePath=process.env.CHROMIUM_PATH;if(!executablePath)throw Error('Existing authorized Chrome executable required; no installer.');
 browser=await chromium.launch({headless:true,executablePath});
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:motion,hasTouch:width<=390}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');await page.locator('#search').fill('bisection root folio');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 76 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_M){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'strata-bisection-root-folio':{
    assert.deepEqual(await e.evaluate(x=>x.interval),{low:0,high:10,mid:5});await e.locator('.next').press('Enter');assert.deepEqual(await e.evaluate(x=>x.interval),{low:5,high:10,mid:7.5});
    await e.locator('.next').click();assert.deepEqual(await e.evaluate(x=>x.interval),{low:5,high:7.5,mid:6.25});await e.locator('.back').click();assert.deepEqual(await e.evaluate(x=>x.interval),{low:5,high:10,mid:7.5});
    await e.locator('.step').press('End');const p=await e.evaluate(x=>x.interval);assert.ok(p.low<=Math.sqrt(30)&&p.high>=Math.sqrt(30)&&p.high-p.low<.003);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,s=r.querySelector('.stage').getBoundingClientRect(),a=r.querySelector('.left').getBoundingClientRect(),b=r.querySelector('.right').getBoundingClientRect();return Math.abs((b.left+b.width/2)-(a.left+a.width/2))<s.width*.005});
    await e.locator('.target').fill('25');await e.locator('.next').click();assert.deepEqual(await e.evaluate(x=>x.interval),{low:5,high:5,mid:5});break}
   case 'strata-prefix-trie-cabinet':{
    assert.deepEqual(await e.evaluate(x=>x.matchingWords),['shell','slate','slip','stencil','stone']);assert.deepEqual(await e.evaluate(x=>x.nextBranches),[{letter:'h',count:1},{letter:'l',count:2},{letter:'t',count:2}]);
    const button=e.getByRole('button',{name:'Append l, 2 matches'});await button.scrollIntoViewIfNeeded();let hit=await button.boundingBox();if(width<=390)await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);else await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);await expect({prefix:'sl'});assert.deepEqual(await e.evaluate(x=>x.matchingWords),['slate','slip']);
    await e.getByRole('button',{name:'Append a, 1 matches'}).press('Enter');await expect({prefix:'sla'});assert.equal(await e.locator('.words').textContent(),'slate');await e.locator('.back').click();await expect({prefix:'sl'});
    await e.locator('input').fill('ZZ');await expect({prefix:'zz'});assert.equal(await e.locator('.words').textContent(),'No matching words');assert.equal(await e.locator('.branches button').count(),0);break}
   case 'strata-stable-merge-splice':{
    assert.equal(await e.evaluate(x=>x.trace.output.length),0);await e.locator('.next').press('Enter');assert.deepEqual(await e.evaluate(x=>x.trace.output),[{from:'left',index:0,value:1}]);assert.equal(await e.locator('.l0').getAttribute('data-used'),'');
    await e.locator('.next').click();assert.equal(await e.locator('.r0').getAttribute('data-used'),'');await e.locator('input').press('End');assert.deepEqual((await e.evaluate(x=>x.trace.output)).map(x=>[x.from,x.value]),[['left',1],['right',2],['left',3],['left',3],['right',3],['right',6],['left',8],['right',8]]);assert.equal(await e.locator('.next').isDisabled(),true);
    assert.notEqual(await e.locator('.o0 img').getAttribute('src'),await e.locator('.o1 img').getAttribute('src'));await e.locator('.back').click();assert.equal(await e.locator('.o7').isVisible(),false);assert.equal(await e.evaluate(x=>x.trace.rightUsed),3);break}
   case 'strata-state-wheel-automaton':{
    assert.deepEqual(await e.evaluate(x=>x.trace),[0,1,0,1]);assert.equal(await e.evaluate(x=>x.currentState),1);await e.locator('.word').fill('AAB');assert.deepEqual(await e.evaluate(x=>x.trace),[0,1,2,2]);assert.equal(await e.evaluate(x=>x.currentState),2);
    await page.waitForFunction(()=>{let e=document.querySelector('#primary-control'),m=new DOMMatrix(getComputedStyle(e.shadowRoot.querySelector('.disc')).transform);return Math.abs(m.a+.5)<.03&&m.b<-.8});await e.locator('.step').press('Home');assert.equal(await e.evaluate(x=>x.currentState),0);assert.equal(await e.locator('.trace [data-current]').textContent(),'0');
    await e.locator('.append-b').click();await expect({word:'AABB',step:4});assert.equal(await e.evaluate(x=>x.currentState),2);await e.locator('.word').fill('ABABABABABAB');assert.equal(await e.locator('.append-a').isDisabled(),true);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio M actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
