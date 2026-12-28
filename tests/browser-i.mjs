import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_I} from '../catalog-i.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='60 / 60 controls');await page.locator('#search').fill('mosaic');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 60 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='60 / 60 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_I){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'strata-scroll-folio':{
    const paper=e.locator('.paper'),thumb=e.locator('.thumb');
    assert.equal(await thumb.evaluate(x=>x.complete&&x.naturalWidth>0),true);assert.ok(await paper.evaluate(x=>x.scrollHeight>x.clientHeight+100));
    await e.locator('.bottom').click();await expect(100);await page.waitForFunction(()=>{let p=document.querySelector('#primary-control').shadowRoot.querySelector('.paper');return Math.abs(p.scrollTop-(p.scrollHeight-p.clientHeight))<=1});
    await e.locator('.top').click();await expect(0);await page.waitForFunction(()=>document.querySelector('#primary-control').shadowRoot.querySelector('.paper').scrollTop===0);
    await paper.scrollIntoViewIfNeeded();const r=await paper.boundingBox();await page.mouse.move(r.x+r.width/2,r.y+r.height/2);await page.mouse.wheel(0,120);
    await page.waitForFunction(()=>{let x=document.querySelector('#primary-control'),p=x.shadowRoot.querySelector('.paper');return x.value>0&&x.value===Math.round(p.scrollTop/(p.scrollHeight-p.clientHeight)*100)});const scrollState=await e.evaluate(x=>{let p=x.shadowRoot.querySelector('.paper');return {reported:x.value,actual:Math.round(p.scrollTop/(p.scrollHeight-p.clientHeight)*100)}});assert.ok(scrollState.reported>0);assert.equal(scrollState.reported,scrollState.actual);
    await e.locator('.direct').press('Home');await expect(0);await paper.focus();await page.keyboard.press('End');await page.waitForFunction(()=>document.querySelector('#primary-control').value===100);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),t=r.querySelector('.thumb').getBoundingClientRect();return Math.abs((t.y+t.height/2-b.y)/b.height-.83)<.02});break}
   case 'strata-brush-mosaic-slate':{
    assert.deepEqual(await e.evaluate(x=>x.toneCounts),[16,0,0,0]);assert.equal(await e.locator('.stamp').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.c0').press('Enter');assert.equal((await val()).cells[0],1);assert.equal(await e.evaluate(x=>x.canUndo),true);await e.locator('.undo').click();assert.deepEqual(await e.evaluate(x=>x.toneCounts),[16,0,0,0]);
    await e.locator('select').selectOption('2');await e.locator('.c0').scrollIntoViewIfNeeded();const a=await e.locator('.c0').boundingBox(),b=await e.locator('.c1').boundingBox(),c=await e.locator('.c2').boundingBox();
    if(width<=390){await e.locator('.c0').tap();assert.equal((await val()).cells[0],2)}else{await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:3});await page.mouse.move(c.x+c.width/2,c.y+c.height/2,{steps:3});await page.mouse.up();assert.deepEqual((await val()).cells.slice(0,3),[2,2,2])}
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('#primary-control').shadowRoot.querySelector('.c0')).backgroundColor==='rgb(78, 130, 114)');
    await e.locator('.undo').click();assert.deepEqual(await e.evaluate(x=>x.toneCounts),[16,0,0,0]);assert.equal(await e.locator('.undo').isDisabled(),true);
    await e.locator('.c5').press('Space');assert.equal((await val()).cells[5],2);await e.locator('.clear').click();assert.deepEqual(await e.evaluate(x=>x.toneCounts),[16,0,0,0]);await e.locator('.undo').click();assert.equal((await val()).cells[5],2);break}
   case 'strata-direction-proof-board':{
    assert.equal(await e.locator('.proof').evaluate(x=>getComputedStyle(x).direction),'ltr');assert.equal(await e.locator('.marker').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.direction').selectOption('rtl');await expect({direction:'rtl',align:'start'});assert.equal(await e.locator('.proof').evaluate(x=>getComputedStyle(x).direction),'rtl');assert.equal(await e.evaluate(x=>x.markerPosition),82);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),m=r.querySelector('.marker').getBoundingClientRect();return Math.abs((m.x+m.width/2-b.x)/b.width-.82)<.015});
    await e.locator('.align').selectOption('end');assert.equal(await e.locator('.proof').evaluate(x=>getComputedStyle(x).textAlign),'end');assert.equal(await e.evaluate(x=>x.markerPosition),18);
    await e.locator('.align').selectOption('justify');assert.equal(await e.locator('.proof').evaluate(x=>getComputedStyle(x).textAlign),'justify');assert.equal(await e.evaluate(x=>x.markerPosition),50);break}
   case 'strata-edit-distance-reel':{
    assert.equal(await e.evaluate(x=>x.distance),1);assert.equal(await e.locator('.reel').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.left').fill('kitten');await e.locator('.right').fill('sitting');assert.equal(await e.evaluate(x=>x.distance),3);assert.equal(await e.locator('.number').textContent(),'3');
    await e.locator('.swap').click();await expect({left:'sitting',right:'kitten'});assert.equal(await e.evaluate(x=>x.distance),3);await set({left:'😀a',right:'😀b'});assert.equal(await e.evaluate(x=>x.distance),1);await set({left:'',right:'😀😀'});assert.equal(await e.evaluate(x=>x.distance),2);
    await set({left:'same',right:'same'});assert.equal(await e.evaluate(x=>x.distance),0);await set({left:'x'.repeat(33),right:'same'});await expect({left:'same',right:'same'});break}
   case 'strata-cell-span-cabinet':{
    assert.equal(await e.evaluate(x=>x.coveredCells),4);assert.equal(await e.locator('.grid > div').count(),6);assert.equal(await e.locator('.merged img').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await set({row:0,column:0,rows:3,columns:3});assert.equal(await e.evaluate(x=>x.tileCount),1);assert.equal(await e.locator('.grid > div').count(),1);const geom=await e.evaluate(x=>{let r=x.shadowRoot,g=r.querySelector('.grid').getBoundingClientRect(),m=r.querySelector('.merged').getBoundingClientRect();return {w:m.width/g.width,h:m.height/g.height}});assert.ok(Math.abs(geom.w-1)<.01&&Math.abs(geom.h-1)<.01);
    await e.locator('.row').press('End');await e.locator('.column').press('End');await expect({row:2,column:2,rows:1,columns:1});assert.equal(await e.locator('.grid > div').count(),9);assert.equal(await e.locator('.merged').evaluate(x=>x.style.gridRow),'3 / span 1');assert.equal(await e.locator('.merged').evaluate(x=>x.style.gridColumn),'3 / span 1');
    await e.locator('.reset').click();await expect({row:0,column:0,rows:2,columns:2});await e.locator('.single').press('Enter');assert.equal(await e.evaluate(x=>x.coveredCells),1);break}
   case 'strata-glyph-selection-rail':{
    const input=e.locator('.text');assert.equal(await e.locator('.carriage').evaluateAll(xs=>xs.length===2&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    assert.equal(await e.evaluate(x=>x.selectedText),'Slate');await input.fill('ABCDE');await e.locator('.all').click();await expect({text:'ABCDE',start:0,end:5});assert.equal(await input.evaluate(x=>x.selectionStart===0&&x.selectionEnd===5),true);assert.equal(await e.locator('.segment').textContent(),'ABCDE');
    await e.locator('.collapse').click();await expect({text:'ABCDE',start:5,end:5});assert.equal(await e.evaluate(x=>x.selectionLength),0);
    await input.focus();await input.press('End');await input.press('Shift+ArrowLeft');await page.waitForFunction(()=>{let v=document.querySelector('#primary-control').value;return v.start===4&&v.end===5});assert.equal(await e.evaluate(x=>x.selectedText),'E');assert.equal(await e.locator('.segment').textContent(),'E');
    await set({text:'ABCDE',start:1,end:4});await expect({text:'ABCDE',start:1,end:4});assert.equal(await input.evaluate(x=>x.selectionStart===1&&x.selectionEnd===4),true);assert.equal(await e.locator('.segment').textContent(),'BCD');break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio I actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
