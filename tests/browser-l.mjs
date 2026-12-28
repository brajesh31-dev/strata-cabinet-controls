import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_L} from '../catalog-l.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');await page.locator('#search').fill('prefix sum strip');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 76 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_L){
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
   case 'strata-prefix-sum-strip':{
    assert.equal(await e.evaluate(x=>x.rangeSum),11);await e.locator('.start').press('Home');await e.locator('.end').press('End');await expect({start:0,end:7});assert.equal(await e.evaluate(x=>x.rangeSum),31);assert.equal(await e.locator('.cells [data-active]').count(),8);
    await e.locator('.start').press('End');await expect({start:7,end:7});assert.equal(await e.evaluate(x=>x.rangeSum),6);await e.locator('.end').press('Home');await expect({start:0,end:0});assert.equal(await e.evaluate(x=>x.rangeSum),3);assert.equal(await e.locator('.cells [data-active]').count(),1);break}
   case 'strata-bracket-balance-folio':{
    assert.equal(await e.evaluate(x=>x.proof.valid),true);await e.locator('.broken').press('Enter');assert.deepEqual(await e.evaluate(x=>x.proof),{valid:false,index:2,reason:'mismatch',depth:2});assert.equal(await e.locator('.paper mark').textContent(),')');await e.locator('.balanced').click();assert.equal(await e.evaluate(x=>x.proof.valid),true);assert.equal(await e.locator('.paper mark').count(),0);await e.locator('textarea').fill('a{[');assert.equal(await e.locator('.paper mark').textContent(),'[');assert.equal(await e.evaluate(x=>x.proof.reason),'unclosed');break}
   case 'strata-word-frequency-cabinet':{
    assert.deepEqual(await e.evaluate(x=>x.frequencies),[{token:'slate',count:3},{token:'fern',count:2},{token:'cast',count:1},{token:'oak',count:1}]);
    await e.locator('textarea').fill('B A b a B');assert.deepEqual(await e.evaluate(x=>x.frequencies),[{token:'b',count:3},{token:'a',count:2}]);assert.equal(await e.locator('.r0 .num').textContent(),'3');
    await e.locator('select').selectOption('literal');assert.deepEqual(await e.evaluate(x=>x.frequencies),[{token:'B',count:2},{token:'A',count:1},{token:'b',count:1},{token:'a',count:1}]);assert.equal(await e.locator('.r0 .word').textContent(),'B');
    await e.locator('textarea').fill('');assert.equal(await e.locator('output').textContent(),'0 tokens');break}
   case 'strata-priority-queue-tray':{
    assert.deepEqual((await e.evaluate(x=>x.ordered)).map(x=>x.id),[2,1,3]);await e.locator('input').fill('3');await e.locator('.insert').click();assert.deepEqual((await e.evaluate(x=>x.ordered)).map(x=>x.id),[2,1,3,4]);await e.locator('.extract').press('Enter');assert.deepEqual((await e.evaluate(x=>x.ordered)).map(x=>x.id),[1,3,4]);assert.equal(await e.locator('.p0 span').textContent(),'#1 · 3');
    let extract=e.locator('.extract');await extract.scrollIntoViewIfNeeded();let hit=await extract.boundingBox();if(width<=390)await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);else await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);for(let i=0;i<2;i++)await extract.click();assert.equal(await e.locator('.extract').isDisabled(),true);assert.equal(await e.locator('.tray .piece:visible').count(),0);await e.locator('input').fill('0');await e.locator('.insert').click();assert.equal(await e.locator('.p0 span').textContent(),'#5 · 0');break}
   case 'strata-justification-board':{
    const select=e.locator('select'),pos=()=>e.evaluate(x=>{let r=x.shadowRoot,f=r.querySelector('.flex').getBoundingClientRect(),a=[...r.querySelectorAll('.plate')].map(p=>p.getBoundingClientRect());return{left:a[0].left-f.left,right:f.right-a[2].right,g1:a[1].left-a[0].right,g2:a[2].left-a[1].right}});
    await select.selectOption('flex-start');await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot;return Math.abs(r.querySelector('.plate').getBoundingClientRect().left-r.querySelector('.flex').getBoundingClientRect().left)<2});let g=await pos();assert.ok(g.left<2&&g.right>4);
    await select.selectOption('flex-end');await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot;return Math.abs(r.querySelector('.plate:last-child').getBoundingClientRect().right-r.querySelector('.flex').getBoundingClientRect().right)<2});g=await pos();assert.ok(g.right<2&&g.left>4);
    await select.selectOption('space-between');await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,f=r.querySelector('.flex').getBoundingClientRect();return Math.abs(r.querySelector('.plate').getBoundingClientRect().left-f.left)<2&&Math.abs(r.querySelector('.plate:last-child').getBoundingClientRect().right-f.right)<2});g=await pos();assert.ok(Math.abs(g.g1-g.g2)<2&&g.g1>3);assert.equal(await e.evaluate(x=>getComputedStyle(x.shadowRoot.querySelector('.flex')).justifyContent),'space-between');break}
   case 'strata-difference-stair':{
    assert.deepEqual(await e.evaluate(x=>x.rows),[[1,3,6,9],[2,3,3],[1,0],[-1]]);await e.locator('.n3').fill('3');assert.deepEqual(await e.evaluate(x=>x.rows),[[1,3,6,3],[2,3,-3],[1,-6],[-7]]);assert.equal(await e.locator('.c30 b').textContent(),'-7');await e.locator('.n0').fill('-9');assert.equal(await e.evaluate(x=>x.rows[3][0]),3);assert.equal(await e.locator('.c30 b').textContent(),'3');break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio L actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
