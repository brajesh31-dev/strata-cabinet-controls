import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_H} from '../catalog-h.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');await page.locator('#search').fill('transpose');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 54 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_H){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'strata-aspect-fit-cabinet':{
    await page.waitForFunction(()=>{let x=document.querySelector('#primary-control').shadowRoot.querySelector('.relief');return x.complete&&x.naturalWidth>0});
    assert.equal(await e.locator('img.frame').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    const oracle=await e.evaluate(x=>{let im=x.shadowRoot.querySelector('.relief'),v=x.value;return Math.min(v.width/100,v.height/(100*im.naturalHeight/im.naturalWidth))});assert.equal(await e.evaluate(x=>x.fitScale),oracle);
    await e.locator('select').selectOption('cover');const cover=await e.evaluate(x=>{let im=x.shadowRoot.querySelector('.relief'),v=x.value;return Math.max(v.width/100,v.height/(100*im.naturalHeight/im.naturalWidth))});assert.equal(await e.evaluate(x=>x.fitScale),cover);assert.equal(await e.locator('.relief').evaluate(x=>getComputedStyle(x).objectFit),'cover');
    await e.locator('.w').press('Home');await e.locator('.h').press('End');await expect({width:25,height:84,mode:'cover'});
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),v=r.querySelector('.viewport').getBoundingClientRect();return Math.abs(v.width/b.width-.25)<.015&&Math.abs(v.height/b.height-.84)<.015});
    assert.equal(await e.locator('.viewport').evaluate(x=>getComputedStyle(x).overflow),'hidden');await e.locator('select').selectOption('contain');assert.equal(await e.locator('.relief').evaluate(x=>getComputedStyle(x).objectFit),'contain');break}
   case 'strata-gradient-bridge':{
    assert.equal(await e.locator('.thumb').evaluate(x=>x.complete&&x.naturalWidth>0&&getComputedStyle(x).pointerEvents==='none'),true);
    await e.locator('.a').fill('#000000');await e.locator('.b').fill('#ffffff');assert.equal(await e.evaluate(x=>x.middleColor),'#808080');assert.equal(await e.evaluate(x=>x.cssGradient),'linear-gradient(90deg, #000000 0%, #808080 50%, #ffffff 100%)');
    assert.equal(await e.locator('.paint').evaluate(x=>getComputedStyle(x).backgroundImage.includes('rgb(128, 128, 128) 50%')),true);
    await e.locator('.direct').press('Home');await expect({a:'#000000',b:'#ffffff',middle:0});await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),t=r.querySelector('.thumb').getBoundingClientRect();return Math.abs((t.left+t.width/2-b.left)/b.width-.13)<.015});
    let before=await e.locator('.thumb').boundingBox();await e.locator('.direct').press('End');await expect({a:'#000000',b:'#ffffff',middle:100});await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.stage').getBoundingClientRect(),t=r.querySelector('.thumb').getBoundingClientRect();return Math.abs((t.left+t.width/2-b.left)/b.width-.87)<.015});
    assert.ok((await e.locator('.thumb').boundingBox()).x>before.x+20);await e.locator('.swap').click();await expect({a:'#ffffff',b:'#000000',middle:100});assert.equal(await e.evaluate(x=>x.middleColor),'#808080');break}
   case 'strata-matrix-transpose-tray':{
    assert.equal(await e.locator('.cell img').evaluateAll(xs=>xs.length===6&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    assert.equal(await e.locator('.matrix').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),3);
    await e.getByRole('spinbutton',{name:'Row 2 column 3'}).fill('9');await expect({rows:2,columns:3,cells:[1,2,3,4,5,9]});
    await e.locator('.transpose').click();await expect({rows:3,columns:2,cells:[1,4,2,5,3,9]});
    assert.equal(await e.locator('.matrix').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),2);
    assert.deepEqual(await e.locator('.cell input').evaluateAll(xs=>xs.map(x=>+x.value)),[1,4,2,5,3,9]);
    assert.equal(await e.getByRole('spinbutton',{name:'Row 3 column 2'}).inputValue(),'9');
    await e.locator('.transpose').press('Enter');await expect({rows:2,columns:3,cells:[1,2,3,4,5,9]});
    await set({rows:2,columns:2,cells:[1,2,3,4,5,6]});await expect({rows:2,columns:3,cells:[1,2,3,4,5,9]});break}
   case 'strata-tabbed-folio':{
    assert.equal(await e.getByRole('tab',{name:'First'}).getAttribute('aria-selected'),'true');assert.equal(await e.locator('.tab img').evaluateAll(xs=>xs.length===3&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    assert.equal(await e.getByText('Slate study · page A').isVisible(),true);assert.equal(await e.getByText('Cast study · page B').isVisible(),false);
    await e.getByRole('tab',{name:'First'}).press('ArrowRight');await expect(1);assert.equal(await e.evaluate(x=>x.shadowRoot.activeElement.id),'tab1');assert.equal(await e.getByText('Slate study · page A').isVisible(),false);assert.equal(await e.getByText('Cast study · page B').isVisible(),true);
    assert.equal(await e.locator('.tab').evaluateAll(xs=>xs.filter(x=>x.tabIndex===0).length),1);assert.equal(await e.locator('.panel:not([hidden])').count(),1);
    await e.getByRole('tab',{name:'Second'}).press('End');await expect(2);assert.equal(await e.getByText('Paper study · page C').isVisible(),true);await e.getByRole('tab',{name:'Third'}).press('ArrowRight');await expect(0);assert.equal(await e.evaluate(x=>x.shadowRoot.activeElement.id),'tab0');
    await e.getByRole('tab',{name:'Second'}).click();await expect(1);await e.locator('.p1').scrollIntoViewIfNeeded();const rect=await e.evaluate(x=>{let r=x.shadowRoot,t=r.querySelector('.tablist').getBoundingClientRect(),p=r.querySelector('.p1').getBoundingClientRect();let hit=r.elementFromPoint(p.x+p.width*.5,p.y+p.height*.55);return{gap:p.top-t.bottom,paint:hit===r.querySelector('.p1')||r.querySelector('.p1').contains(hit)||!!hit?.assignedSlot}});assert.ok(rect.gap>=0&&rect.paint);break}
   case 'strata-run-length-spool':{
    assert.deepEqual(await e.evaluate(x=>x.runs),[{symbol:'A',count:3},{symbol:'B',count:1},{symbol:'C',count:2},{symbol:'D',count:4}]);assert.equal(await e.evaluate(x=>x.decodedText),'AAABCCDDDD');assert.equal(await e.locator('.spool').evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await e.locator('.next').click();await expect({text:'AAABCCDDDD',index:1});assert.equal(await e.locator('.paper').textContent(),'B × 1');
    await e.locator('textarea').fill('😀😀A A\n');await expect({text:'😀😀A A\n',index:0});assert.deepEqual(await e.evaluate(x=>x.runs),[{symbol:'😀',count:2},{symbol:'A',count:1},{symbol:' ',count:1},{symbol:'A',count:1},{symbol:'\n',count:1}]);assert.equal(await e.evaluate(x=>x.decodedText),'😀😀A A\n');
    await set({text:'xxxy',index:99});await expect({text:'xxxy',index:1});assert.equal(await e.locator('.next').isDisabled(),true);await e.locator('.prev').press('Enter');await expect({text:'xxxy',index:0});assert.equal(await e.locator('.paper').textContent(),'x × 3');await e.locator('textarea').fill('');assert.deepEqual(await e.evaluate(x=>x.runs),[]);assert.equal(await e.locator('.next').isDisabled(),true);break}
   case 'strata-triangle-area-board':{
    assert.equal(await e.evaluate(x=>x.area),2100);assert.equal(await e.locator('polygon').getAttribute('points'),'15,80 85,80 50,20');
    assert.equal(await e.locator('.peg').evaluateAll(xs=>xs.length===3&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);
    await set({points:[[0,0],[100,0],[0,100]],active:2});assert.equal(await e.evaluate(x=>x.area),5000);await set({points:[[0,0],[50,50],[100,100]],active:1});assert.equal(await e.evaluate(x=>x.area),0);
    await e.locator('select').selectOption('2');await e.locator('.direct').press('ArrowLeft');await expect({points:[[0,0],[50,50],[99,100]],active:2});
    const d=e.locator('.direct');await d.scrollIntoViewIfNeeded();const r=await e.locator('.plot').boundingBox();let x=r.x+r.width*.25,y=r.y+r.height*.75;
    if(width<=390)await page.touchscreen.tap(x,y);else{await page.mouse.move(r.x+r.width*.5,r.y+r.height*.5);await page.mouse.down();await page.mouse.move(x,y,{steps:4});await page.mouse.up()}
    const v=await val();assert.ok(Math.abs(v.points[2][0]-25)<=2&&Math.abs(v.points[2][1]-75)<=2);assert.equal(await e.locator('polygon').getAttribute('points'),v.points.map(p=>p.join(',')).join(' '));
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,b=r.querySelector('.plot').getBoundingClientRect(),m=r.querySelector('.p2').getBoundingClientRect(),v=document.querySelector('#primary-control').value.points[2];return Math.abs(m.x+m.width/2-(b.x+b.width*v[0]/100))<2&&Math.abs(m.y+m.height/2-(b.y+b.height*v[1]/100))<2});
    assert.equal(await e.locator('.peg[data-active]').count(),1);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio H actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
