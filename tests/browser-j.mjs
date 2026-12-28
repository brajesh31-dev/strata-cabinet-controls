import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_J} from '../catalog-j.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='72 / 72 controls');await page.locator('#search').fill('detent');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 72 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='72 / 72 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_J){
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
   case 'strata-split-pane-folio':{
    const divider=e.locator('.divider'),panes=e.locator('.panes');
    assert.equal(await divider.locator('img').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    assert.equal(await e.getByText('Slate local proof · left pane').isVisible(),true);assert.equal(await e.getByText('Cast local proof · right pane').isVisible(),true);
    const widthShare=()=>e.evaluate(x=>{let r=x.shadowRoot,l=r.querySelector('.left').getBoundingClientRect(),q=r.querySelector('.right').getBoundingClientRect(),d=r.querySelector('.divider').getBoundingClientRect();return {ratio:l.width/(l.width+q.width),gap:d.width,leftEnd:l.right,rightStart:q.left}});
    await divider.press('End');await expect(80);assert.equal(await divider.getAttribute('aria-valuenow'),'80');let g=await widthShare();assert.ok(Math.abs(g.ratio-.8)<.015&&Math.abs(g.gap-22)<1&&g.rightStart-g.leftEnd>=20);
    await divider.press('Home');await expect(20);assert.ok(Math.abs((await widthShare()).ratio-.2)<.015);await e.locator('.equal').click();await expect(50);
    await divider.scrollIntoViewIfNeeded();let b=await panes.boundingBox(),d=await divider.boundingBox();
    if(width<=390){let slider=e.locator('input');await slider.scrollIntoViewIfNeeded();let q=await slider.boundingBox();await page.touchscreen.tap(q.x+q.width*.73,q.y+q.height*.5);assert.ok((await val())>50)}
    else{await page.mouse.move(d.x+d.width/2,d.y+d.height/2);await page.mouse.down();await page.mouse.move(b.x+11+(b.width-22)*.65,d.y+d.height/2,{steps:5});await page.mouse.up();assert.ok(Math.abs((await val())-65)<=2)}
    assert.ok(Math.abs((await widthShare()).ratio-(await val())/100)<.02);break}
   case 'strata-layer-stack-tray':{
    assert.equal(await e.evaluate(x=>x.frontLayer),'rings');assert.equal(await e.locator('.plate img').evaluateAll(xs=>xs.length===4&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    await e.locator('.front').click();await expect({order:['spiral','shell','rings','fern'],selected:'fern'});assert.equal(await e.evaluate(x=>x.frontLayer),'fern');
    await e.locator('.stage').scrollIntoViewIfNeeded();const painted=await e.evaluate(x=>{let r=x.shadowRoot,s=r.querySelector('.stage').getBoundingClientRect(),hit=r.elementFromPoint(s.x+s.width*.5,s.y+s.height*.5);return {top:hit?.closest('.plate')?.getAttribute('aria-label'),z:getComputedStyle(r.querySelector('.fern')).zIndex}});
    assert.deepEqual(painted,{top:'Select fern layer',z:'4'});
    await e.locator('.back').click();await expect({order:['spiral','shell','fern','rings'],selected:'fern'});assert.equal(await e.evaluate(x=>x.frontLayer),'rings');
    await e.locator('select').selectOption('spiral');assert.equal(await e.locator('.back').isDisabled(),true);await e.locator('.forward').press('Enter');await expect({order:['shell','spiral','fern','rings'],selected:'spiral'});assert.equal(await e.locator('.spiral').getAttribute('aria-pressed'),'true');break}
   case 'strata-pivot-ledger':{
    assert.deepEqual(await e.evaluate(x=>x.matrix),[[2,1],[1,2],[1,1]]);assert.equal(await e.evaluate(x=>x.grandTotal),8);assert.equal(await e.locator('.grand').textContent(),'8');
    await e.locator('.mode').selectOption('sum');assert.deepEqual(await e.evaluate(x=>x.matrix),[[8,2],[4,7],[7,3]]);assert.equal(await e.locator('.grand').textContent(),'31');
    await e.locator('.scope').selectOption('first');assert.deepEqual(await e.evaluate(x=>x.matrix),[[3,2],[0,6],[7,0]]);assert.equal(await e.locator('.grand').textContent(),'18');assert.equal(await e.locator('.ct0').textContent(),'10');assert.equal(await e.locator('.ct1').textContent(),'8');
    await e.locator('.scope').selectOption('second');assert.deepEqual(await e.evaluate(x=>x.matrix),[[5,0],[4,1],[0,3]]);assert.equal(await e.evaluate(x=>x.grandTotal),13);assert.equal(await e.locator('.grand').textContent(),'13');break}
   case 'strata-find-mark-press':{
    assert.deepEqual(await e.evaluate(x=>x.matchOffsets),[6,18,31]);assert.equal(await e.locator('mark').count(),3);assert.equal(await e.locator('mark[data-current]').count(),1);
    await e.locator('.prev').click();assert.equal(await e.evaluate(x=>x.selectedOffset),31);assert.equal(await e.locator('mark[data-current]').textContent(),'proof');
    await e.locator('textarea').fill('aaaaa');await e.locator('.query').fill('aa');assert.deepEqual(await e.evaluate(x=>x.matchOffsets),[0,2]);assert.equal(await e.locator('mark').count(),2);await e.locator('.next').press('Enter');assert.equal(await e.evaluate(x=>x.selectedOffset),2);
    await e.locator('.query').fill('z');assert.deepEqual(await e.evaluate(x=>x.matchOffsets),[]);assert.equal(await e.locator('mark').count(),0);assert.equal(await e.locator('.next').isDisabled(),true);assert.equal(await e.evaluate(x=>typeof x.matches==='function'&&x.matches(x.tagName)),true);break}
   case 'strata-detent-step-rail':{
    assert.equal(await e.evaluate(x=>x.snapped),40);assert.equal(await e.locator('.jaw').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.num').fill('45');assert.equal(await e.evaluate(x=>x.snapped),50);await expect({requested:45,step:10});
    await e.locator('select').selectOption('20');assert.equal(await e.evaluate(x=>x.snapped),40);await expect({requested:45,step:20});
    await e.locator('.direct').press('Home');await expect({requested:0,step:20});await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),m=r.querySelector('.jaw').getBoundingClientRect();return Math.abs((m.x+m.width/2-b.x)/b.width-.13)<.02});
    let a=await e.locator('.jaw').boundingBox();await e.locator('.direct').press('End');await expect({requested:100,step:20});await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),m=r.querySelector('.jaw').getBoundingClientRect();return Math.abs((m.x+m.width/2-b.x)/b.width-.87)<.02});
    assert.ok((await e.locator('.jaw').boundingBox()).x>a.x+25);await e.locator('.num').fill('52');assert.equal(await e.evaluate(x=>x.snapped),60);break}
   case 'strata-frame-register':{
    assert.equal(await e.evaluate(x=>x.playing),false);assert.equal(await e.locator('.disc').evaluate(x=>x.complete&&x.naturalWidth>0),true);await e.locator('select').selectOption('4');await e.locator('.loop').check();await e.locator('.play').click();
    await page.waitForFunction(()=>document.querySelector('#primary-control').value.frame>=2,null,{timeout:5000});await e.locator('.pause').click();let paused=await val();await page.waitForTimeout(400);await expect(paused);assert.equal(await e.evaluate(x=>x.playing),false);
    await set({frame:4,rate:4,loop:false});await e.locator('.play').click();await page.waitForFunction(()=>{let x=document.querySelector('#primary-control');return x.value.frame===5&&!x.playing},null,{timeout:5000});assert.equal(await e.locator('.readout').textContent(),'Frame 6 / 6');assert.equal(await e.locator('.play').isDisabled(),true);
    await e.locator('.loop').check();await e.locator('.play').click();await page.waitForFunction(()=>document.querySelector('#primary-control').value.frame===0,null,{timeout:5000});await e.locator('.pause').click();assert.equal(await e.evaluate(x=>x.playing),false);
    await set({frame:2,rate:4,loop:true});await page.waitForFunction(()=>{let m=new DOMMatrix(getComputedStyle(document.querySelector('#primary-control').shadowRoot.querySelector('.disc')).transform);return Math.abs(m.a+.5)<.03});assert.equal(await e.locator('.readout').textContent(),'Frame 3 / 6');
    const cleanup=await e.evaluate(x=>{let c=document.createElement(x.localName);x.parentNode.append(c);c.value={frame:0,rate:4,loop:true};let started=c.play()&&c.playing;c.remove();return started&&!c.playing});assert.equal(cleanup,true);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio J actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
