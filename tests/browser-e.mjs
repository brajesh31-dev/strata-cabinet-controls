import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_E} from '../catalog-e.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='66 / 66 controls');await page.locator('#search').fill('pairing');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 66 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='66 / 66 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_E){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});

  switch(item.slug){
   case 'strata-inlay-unit-rail':{
    await e.locator('.amount').fill('127');await e.locator('select').selectOption('in');await expect({amount:127,unit:'in'});assert.equal(await e.evaluate(x=>x.displayAmount),50);await e.locator('.direct').press('ArrowRight');assert.equal((await val()).amount,128);assert.equal(await e.locator('img.jaw').count(),1);assert.equal(await e.locator('img.jaw').evaluate(x=>x.complete&&x.naturalWidth>0&&getComputedStyle(x).zIndex==='2'&&getComputedStyle(x).pointerEvents==='none'),true);await set({amount:0,unit:'cm'});await page.waitForTimeout(400);const a=await e.locator('.jaw').boundingBox();await set({amount:200,unit:'cm'});await page.waitForTimeout(400);const b=await e.locator('.jaw').boundingBox();assert.ok(b.x>a.x+30);await set({amount:0,unit:'cm'});await page.waitForTimeout(400);assert.ok(Math.abs((await e.locator('.jaw').boundingBox()).x-a.x)<2);await e.locator('.direct').scrollIntoViewIfNeeded();const r=await e.locator('.direct').boundingBox();assert.ok(r&&r.width>0&&r.height>0);if(width<=390)await page.touchscreen.tap(r.x+r.width*.7,r.y+r.height*.5);else await page.mouse.click(r.x+r.width*.7,r.y+r.height*.5);assert.ok((await val()).amount>0);break}
   case 'strata-proof-text-budget':{
    await set({text:'0123456789☺',budget:8});assert.equal(await valid(),false);assert.equal(await form(),null);await e.getByRole('button',{name:'Trim'}).click();await expect({text:'01234567',budget:8});assert.equal(await valid(),true);break}
   case 'strata-layered-fold':{
    const paintSlot=async side=>{
      const panel=e.locator('.p'+side);await panel.scrollIntoViewIfNeeded();
      const result=await panel.evaluate((x,k)=>{
        const root=x.getRootNode(),slot=x.querySelector('slot'),leaf=root.querySelector('.l'+k);
        const b=x.getBoundingClientRect(),lid=leaf.getBoundingClientRect();
        const horizontalGap=k===0?b.left-lid.right:lid.left-b.right;
        const textNodes=[];for(const assigned of slot.assignedNodes({flatten:true})){if(assigned.nodeType===Node.TEXT_NODE)textNodes.push(assigned);else{const walk=document.createTreeWalker(assigned,NodeFilter.SHOW_TEXT);for(let n=walk.nextNode();n;n=walk.nextNode())textNodes.push(n)}}
        const points=[],failures=[];
        for(const n of textNodes){for(let offset=0;offset<n.data.length;offset++){const char=n.data[offset];if(/\s/.test(char))continue;const r=document.createRange();r.setStart(n,offset);r.setEnd(n,offset+1);const boxes=[...r.getClientRects()].filter(z=>z.width>0&&z.height>0);if(!boxes.length){failures.push({reason:'No painted rect',char,offset});continue}
          for(const q of boxes){const py=(q.top+q.bottom)/2;for(const fraction of [.25,.5,.75]){const px=q.left+q.width*fraction;const hit=root.elementFromPoint(px,py);const assigned=slot.assignedElements({flatten:true});const belongs=hit&&(hit===x||x.contains(hit)||assigned.some(a=>a===hit||a.contains(hit)));
            const inside=px>=b.left&&px<=b.right&&py>=b.top&&py<=b.bottom&&px>=0&&px<innerWidth&&py>=0&&py<innerHeight;
            points.push({char,offset});if(!inside||!belongs)failures.push({reason:inside?'Occluded':'Clipped',char,offset,hit:hit?.tagName||null})
          }}
        }}
        return {horizontalGap,points:points.length,failures,hasOpen:leaf.getAttribute('aria-expanded')==='true',panelAboveBase:Number(getComputedStyle(x).zIndex)>Number(getComputedStyle(root.querySelector('.base')).zIndex==='auto'?0:getComputedStyle(root.querySelector('.base')).zIndex)};
      },side);
      assert.ok(result.horizontalGap>=0,'Open lid projected into its content well: '+JSON.stringify(result));
      assert.equal(result.hasOpen,true);assert.equal(result.panelAboveBase,true);assert.ok(result.points>=30,'Expected real slotted text character test points');assert.deepEqual(result.failures,[]);
    };
    await e.locator('.l0').click();await expect([true,false]);assert.equal(await e.locator('.p0').isVisible(),true);assert.equal(await e.locator('.p1').isVisible(),false);assert.equal(await e.getByText('Slate study · sample A').isVisible(),true);assert.equal(await e.getByText('Cast study · sample B').isVisible(),false);
    await e.locator('.alt1').press('Enter');await expect([true,true]);await page.waitForTimeout(450);await paintSlot(0);await paintSlot(1);
    await e.evaluate(x=>{for(const [side,text] of [['left','Nested local proof left'],['right','Nested local proof right']]){const host=x.querySelector('[slot="'+side+'"]'),strong=document.createElement('strong');strong.textContent=text;host.replaceChildren(strong)}});
    await paintSlot(0);await paintSlot(1);
    await e.locator('.alt0').click();await expect([false,true]);assert.equal(await e.locator('.p0').isVisible(),false);
    assert.equal(await e.locator('.lid img').count(),2);assert.equal(await e.locator('.lid img').evaluateAll(xs=>xs.every(x=>x.complete&&x.naturalWidth>0)),true);await page.waitForTimeout(450);await paintSlot(1);
    assert.equal(await e.locator('.l0').evaluate(x=>getComputedStyle(x).zIndex==='3'&&getComputedStyle(x).transform==='none'),true);assert.equal(await e.locator('.l1').evaluate(x=>getComputedStyle(x).zIndex==='3'&&getComputedStyle(x).transform!=='none'),true);
    await e.locator('.alt0').press('Enter');await expect([true,true]);await page.waitForTimeout(450);await paintSlot(0);await paintSlot(1);break}
   case 'strata-literal-replace-press':{
    await set({text:'aaaa',find:'aa',replacement:'b'});assert.equal(await e.evaluate(x=>x.matchCount),2);const press=e.locator('.apply');assert.equal(await e.locator('.press img').evaluateAll(xs=>xs.length===2&&xs.every(x=>x.complete&&x.naturalWidth>0)),true);const rest=await press.evaluate(x=>getComputedStyle(x).transform);await press.click();await expect({text:'bb',find:'aa',replacement:'b'});await page.waitForTimeout(350);assert.equal(await press.evaluate(x=>x.hasAttribute('data-engaged')&&getComputedStyle(x).zIndex==='3'),true);assert.notEqual(await press.evaluate(x=>getComputedStyle(x).transform),rest);await e.locator('.undo').click();await page.waitForTimeout(350);assert.equal(await press.evaluate(x=>getComputedStyle(x).transform),rest);await expect({text:'aaaa',find:'aa',replacement:'b'});await set({text:'a'.repeat(120),find:'a',replacement:'bb'});assert.equal(await e.evaluate(x=>x.replaceAll()),false);break}
   case 'strata-type-sample-rail':{
    await set({size:26,leading:1.7});assert.equal(await e.locator('.paper').evaluate(x=>getComputedStyle(x).fontSize),'26px');await e.locator('.size-alt').press('ArrowLeft');assert.equal((await val()).size,24);break}
   case 'strata-specimen-pairing-dock':{
    await e.getByRole('button',{name:'A',exact:true}).click();await e.getByRole('button',{name:'X',exact:true}).click();await expect([{left:'A',right:'X'}]);await e.getByRole('button',{name:'B',exact:true}).click();await e.getByRole('button',{name:'X',exact:true}).click();await expect([{left:'A',right:'X'}]);await e.getByRole('button',{name:'Y',exact:true}).press('Enter');await expect([{left:'A',right:'X'},{left:'B',right:'Y'}]);assert.equal(await e.locator('svg line').count(),2);break}
  }
  assert.equal(await e.evaluate(x=>typeof x.matches==='function'&&x.matches(x.tagName)),true);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio E fresh native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
