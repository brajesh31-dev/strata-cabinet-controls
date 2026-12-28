import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_G} from '../catalog-g.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');await page.locator('#search').fill('aperture');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 76 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='76 / 76 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_G){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'strata-crop-aperture':{
    const d=e.locator('.direct'),field=e.locator('.field'),sel=e.locator('.selection');
    assert.equal(await e.locator('.relief,.grip').evaluateAll(xs=>xs.length===6&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    assert.equal(await e.evaluate(x=>x.visibleArea),36);
    await set({x:99,y:99,width:60,height:70});await expect({x:40,y:30,width:60,height:70});
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,f=r.querySelector('.field').getBoundingClientRect(),s=r.querySelector('.selection').getBoundingClientRect();return Math.abs((s.left-f.left)/f.width-.4)<.015&&Math.abs((s.top-f.top)/f.height-.3)<.015&&Math.abs(s.width/f.width-.6)<.02&&Math.abs(s.height/f.height-.7)<.02});
    assert.equal(await e.locator('.bright').evaluate(x=>getComputedStyle(x).clipPath.startsWith('inset(')&&getComputedStyle(x).zIndex==='1'),true);
    await set({x:0,y:0,width:40,height:30});await d.press('ArrowRight');await expect({x:1,y:0,width:40,height:30});await d.press('Home');await expect({x:0,y:0,width:40,height:30});
    await d.scrollIntoViewIfNeeded();let r=await field.boundingBox(),x=r.x+r.width*.65,y=r.y+r.height*.55;
    if(width<=390)await page.touchscreen.tap(x,y);else{await page.mouse.move(r.x+r.width*.4,r.y+r.height*.4);await page.mouse.down();await page.mouse.move(x,y,{steps:4});await page.mouse.up()}
    let v=await val();assert.ok(Math.abs(v.x-45)<=2&&Math.abs(v.y-40)<=2);assert.equal(await e.evaluate(x=>x.visibleArea),12);break}
   case 'strata-median-bead-rack':{
    assert.deepEqual(await e.evaluate(x=>x.sorted),[8,14,20,31]);assert.equal(await e.evaluate(x=>x.median),17);assert.equal(await e.locator('.bead[data-middle]').count(),2);
    await e.locator('input').fill('90');await e.locator('.add').click();await expect([14,8,31,20,90]);assert.equal(await e.evaluate(x=>x.median),20);assert.equal(await e.locator('.bead[data-middle]').count(),1);
    assert.equal(await e.locator('.bead:not([hidden]) img').evaluateAll(xs=>xs.length===5&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);assert.deepEqual(await e.locator('.bead:not([hidden]) span').allTextContents(),['8','14','20','31','90']);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,m=r.querySelector('.bead[data-middle]'),n=r.querySelector('.bead:not([hidden]):not([data-middle])');return m.getBoundingClientRect().top<n.getBoundingClientRect().top-2});
    await e.locator('.remove').click();await expect([14,8,31,20]);await e.locator('input').fill('100');assert.equal(await e.locator('.add').isDisabled(),true);await set([0,99]);assert.equal(await e.evaluate(x=>x.median),49.5);await e.locator('.clear').click();await expect([]);assert.equal(await e.evaluate(x=>x.median),null);break}
   case 'strata-split-folio':{
    assert.deepEqual(await e.evaluate(x=>x.segments),['Slate','Cast','','Proof']);assert.equal(await e.locator('.prev').isDisabled(),true);assert.equal(await e.locator('.sheet img').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.next').click();assert.equal(await e.evaluate(x=>x.selectedText),'Cast');await e.locator('.next').click();assert.equal(await e.evaluate(x=>x.selectedText),'');assert.equal(await e.locator('.piece').textContent(),'Empty segment');
    await set({text:'a\n\nb\n',delimiter:'newline',index:99});await expect({text:'a\n\nb\n',delimiter:'newline',index:3});assert.deepEqual(await e.evaluate(x=>x.segments),['a','','b','']);assert.equal(await e.locator('.next').isDisabled(),true);await e.locator('.prev').press('Enter');assert.equal(await e.evaluate(x=>x.selectedText),'b');
    await e.locator('textarea').fill('left,right,,');await e.locator('select').selectOption('comma');assert.deepEqual(await e.evaluate(x=>x.segments),['left','right','','']);await expect({text:'left,right,,',delimiter:'comma',index:0});break}
   case 'strata-pattern-repeat-loom':{
    assert.equal(await e.evaluate(x=>x.tileCount),9);assert.equal(await e.locator('.pattern img').count(),9);
    await e.locator('.cols').press('ArrowRight');await expect({columns:4,rows:3,mode:'straight'});assert.equal(await e.locator('.pattern img').count(),12);
    await e.locator('.row').nth(1).evaluate(x=>x.dataset.retained='yes');await e.locator('select').selectOption('mirror');await expect({columns:4,rows:3,mode:'mirror'});
    assert.equal(await e.locator('.row').nth(1).evaluate(x=>x.dataset.retained),'yes');await page.waitForFunction(()=>{let x=document.querySelector('#primary-control').shadowRoot.querySelector('.row:nth-child(2) img');return new DOMMatrix(getComputedStyle(x).transform).a<-.98});
    await e.locator('select').selectOption('stagger');await expect({columns:4,rows:3,mode:'stagger'});await page.waitForFunction(()=>{let x=document.querySelector('#primary-control').shadowRoot.querySelector('.row:nth-child(2)'),d=new DOMMatrix(getComputedStyle(x).transform);return Math.abs(d.m41-x.getBoundingClientRect().width/8)<2});
    assert.equal(await e.locator('.pattern img').evaluateAll(xs=>xs.every(x=>x.complete&&x.naturalWidth>0)),true);assert.equal(await e.locator('.pattern').evaluate(x=>getComputedStyle(x).overflow==='hidden'),true);break}
   case 'strata-tree-select-cabinet':{
    assert.deepEqual(await e.evaluate(x=>x.groupStates),['mixed','all']);assert.equal(await e.locator('.parent0').evaluate(x=>x.indeterminate&&!x.checked),true);assert.equal(await e.locator('.parent1').evaluate(x=>!x.indeterminate&&x.checked),true);
    await e.locator('.parent0').click();await expect([true,true,true,true,true,true]);assert.deepEqual(await e.evaluate(x=>x.groupStates),['all','all']);
    let badge=e.locator('.v1');await badge.scrollIntoViewIfNeeded();assert.equal(await badge.locator('img').evaluate(x=>x.complete&&x.naturalWidth>0),true);if(width<=390)await badge.tap();else await badge.click();await expect([true,false,true,true,true,true]);assert.equal(await e.locator('.parent0').evaluate(x=>x.indeterminate&&!x.checked),true);assert.equal(await badge.getAttribute('aria-pressed'),'false');
    await e.locator('.parent1').click();await expect([true,false,true,false,false,false]);assert.deepEqual(await e.evaluate(x=>x.groupStates),['mixed','none']);
    const count=await e.evaluate(x=>{let n=0;for(let mask=0;mask<64;mask++){const flags=Array.from({length:6},(_,k)=>!!(mask&(1<<k)));x.value=flags;const expected=[0,1].map(g=>{let q=flags.slice(g*3,g*3+3).filter(Boolean).length;return q===0?'none':q===3?'all':'mixed'});if(x.groupStates.join()!==expected.join())return {mask};for(let g=0;g<2;g++){let p=x.shadowRoot.querySelector('.parent'+g);if(p.indeterminate!==(expected[g]==='mixed')||p.checked!==(expected[g]==='all'))return {mask,g}}n++}return n});assert.equal(count,64);break}
   case 'strata-interpolation-strip':{
    assert.equal(await e.evaluate(x=>x.interpolated),45);assert.equal(await e.locator('polyline').getAttribute('points'),'0,80 50,30 100,60');assert.equal(await e.locator('.dot').getAttribute('cx'),'25');assert.equal(await e.locator('.dot').getAttribute('cy'),'55');
    await e.locator('.direct').press('End');await expect({a:20,b:70,c:40,query:100});assert.equal(await e.evaluate(x=>x.interpolated),40);assert.equal(await e.locator('.dot').getAttribute('cx'),'100');await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,p=r.querySelector('.plot').getBoundingClientRect(),m=r.querySelector('.marker').getBoundingClientRect();return Math.abs(m.right-(p.left+p.width))<2&&Math.abs((m.top+m.height/2)-(p.top+p.height*.6))<2});
    await set({a:0,b:100,c:0,query:75});assert.equal(await e.evaluate(x=>x.interpolated),50);await set({a:-1,b:150,c:50,query:50});await expect({a:0,b:100,c:50,query:50});assert.equal(await e.evaluate(x=>x.interpolated),100);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio G actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
