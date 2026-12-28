import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_K} from '../catalog-k.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='72 / 72 controls');await page.locator('#search').fill('rank tie rack');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 72 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='72 / 72 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_K){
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
   case 'strata-word-wrap-proof':{
    const paper=e.locator('.paper'),range=e.locator('input');
    await e.locator('textarea').fill('a  b  c  d  e  f  g  h  i  j  k  l');
    await e.locator('select').selectOption('pre');assert.equal(await paper.evaluate(x=>getComputedStyle(x).whiteSpace),'pre');
    await range.press('Home');assert.equal((await val()).width,35);
    const ratio=()=>e.evaluate(x=>{let r=x.shadowRoot;return r.querySelector('.paper').getBoundingClientRect().width/r.querySelector('.stage').getBoundingClientRect().width});assert.ok(Math.abs(await ratio()-.35)<.02);
    await e.locator('select').selectOption('pre-wrap');assert.equal(await paper.evaluate(x=>getComputedStyle(x).whiteSpace),'pre-wrap');
    await range.press('End');assert.ok(Math.abs(await ratio()-.76)<.02);assert.equal(await paper.textContent(),'a  b  c  d  e  f  g  h  i  j  k  l');break}
   case 'strata-page-break-composer':{
    await e.locator('textarea').fill('A B C D E F G');await e.locator('input').press('Home');assert.deepEqual(await e.evaluate(x=>x.pages),['A B','C D','E F','G']);
    await e.locator('.next').press('Enter');assert.equal(await e.locator('.paper').textContent(),'C D');await e.locator('.next').click();await e.locator('.next').click();assert.equal(await e.locator('.next').isDisabled(),true);assert.equal(await e.locator('.paper').textContent(),'G');
    await e.locator('.prev').click();assert.equal(await e.locator('.paper').textContent(),'E F');await e.locator('textarea').fill('');assert.equal(await e.locator('output').textContent(),'0 pages');assert.equal(await e.locator('.prev').isDisabled(),true);break}
   case 'strata-case-proof-stamp':{
    await e.locator('textarea').fill('a ß <tag>');await e.locator('select').selectOption('upper');assert.equal(await e.locator('.paper').textContent(),'A SS <TAG>');assert.equal(await e.locator('.paper tag').count(),0);
    await e.locator('select').selectOption('lower');assert.equal(await e.locator('.paper').textContent(),'a ß <tag>');await e.locator('select').selectOption('literal');assert.equal(await e.evaluate(x=>x.proofText),'a ß <tag>');break}
   case 'strata-scale-curve-dial':{
    await e.locator('select').selectOption('square');assert.equal(await e.evaluate(x=>x.mapped),25);
    const loc=()=>e.evaluate(x=>{let r=x.shadowRoot,s=r.querySelector('.stage').getBoundingClientRect(),b=r.querySelector('.jaw').getBoundingClientRect();return (b.x+b.width/2-s.x)/s.width});
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,s=r.querySelector('.stage').getBoundingClientRect(),b=r.querySelector('.jaw').getBoundingClientRect();return Math.abs((b.x+b.width/2-s.x)/s.width-.31)<.025});assert.ok(Math.abs(await loc()-.31)<.025);
    await e.locator('.direct').press('End');assert.equal(await e.evaluate(x=>x.mapped),100);await e.locator('.num').fill('25');await e.locator('select').selectOption('root');assert.equal(await e.evaluate(x=>x.mapped),50);
    let r=e.locator('.direct');await r.scrollIntoViewIfNeeded();let b=await r.boundingBox();if(width<=390)await page.touchscreen.tap(b.x+b.width*.8,b.y+b.height*.5);else await page.mouse.click(b.x+b.width*.8,b.y+b.height*.5);assert.ok((await val()).input>50);break}
   case 'strata-stencil-kernel-tray':{
    assert.equal(await e.evaluate(x=>x.sum),45);
    await e.locator('.n0').press('Space');assert.equal(await e.evaluate(x=>x.sum),12);assert.equal(await e.locator('.n0').getAttribute('aria-pressed'),'true');assert.equal(await e.locator('.n0 img').isVisible(),true);assert.equal(await e.locator('.n4 img').isVisible(),false);
    await e.locator('select').selectOption('cross');assert.equal(await e.evaluate(x=>x.sum),7);await e.locator('.n8').click();assert.equal(await e.evaluate(x=>x.sum),23);await e.locator('select').selectOption('center');assert.equal(await e.evaluate(x=>x.sum),18);break}
   case 'strata-rank-tie-rack':{
    assert.deepEqual(await e.evaluate(x=>x.ranks),[1,1,3,4]);await e.locator('select').selectOption('dense');assert.deepEqual(await e.evaluate(x=>x.ranks),[1,1,2,3]);assert.equal(await e.locator('.row2 span').textContent(),'Rank 2');
    await e.locator('.score3').fill('9');assert.deepEqual(await e.evaluate(x=>x.ranks),[2,2,3,1]);await e.locator('select').selectOption('competition');assert.deepEqual(await e.evaluate(x=>x.ranks),[2,2,4,1]);assert.equal(await e.locator('.row2 span').textContent(),'Rank 4');break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio K actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
