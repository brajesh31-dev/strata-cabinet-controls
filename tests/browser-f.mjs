import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_F} from '../catalog-f.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='36 / 36 controls');await page.locator('#search').fill('radix');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 36 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='36 / 36 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_F){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'strata-registration-plate':{
    const d=e.locator('.direct'),ring=e.locator('.ring'),stage=e.locator('.stage');
    assert.equal(await ring.evaluate(x=>x.complete&&x.naturalWidth>0&&getComputedStyle(x).pointerEvents==='none'&&getComputedStyle(x).zIndex==='2'),true);
    await set({x:40,y:40});await page.waitForTimeout(300);let a=await ring.boundingBox(),b=await stage.boundingBox();assert.ok(a.x+a.width<=b.x+b.width+1&&a.y+a.height<=b.y+b.height+1);
    await set({x:-40,y:-40});await page.waitForTimeout(300);let c=await ring.boundingBox();assert.ok(c.x>=b.x-1&&c.y>=b.y-1&&a.x>c.x+30&&a.y>c.y+30);
    await d.press('Home');await expect({x:0,y:0});assert.equal(await e.evaluate(x=>x.error),0);await d.press('ArrowRight');await expect({x:1,y:0});await d.press('ArrowUp');await expect({x:1,y:-1});
    await d.scrollIntoViewIfNeeded();const r=await stage.boundingBox();const x=r.x+r.width*.74,y=r.y+r.height*.34;
    if(width<=390)await page.touchscreen.tap(x,y);else{await page.mouse.move(r.x+r.width*.5,r.y+r.height*.5);await page.mouse.down();await page.mouse.move(x,y,{steps:4});await page.mouse.up()}
    const v=await val();assert.ok(Math.abs(v.x-30)<=2&&Math.abs(v.y+20)<=2);assert.equal(await e.evaluate(x=>x.error),Math.hypot(v.x,v.y));
    await e.locator('.reset').click();await expect({x:0,y:0});break}
   case 'strata-interval-merge-rack':{
    assert.deepEqual(await e.evaluate(x=>x.merged),[[10,60]]);assert.equal(await e.evaluate(x=>x.coveredLength),50);
    await e.locator('.lo').fill('55');await e.locator('.hi').fill('80');await e.locator('.add').click();await expect([[10,35],[30,60],[55,80]]);assert.deepEqual(await e.evaluate(x=>x.merged),[[10,80]]);assert.equal(await e.evaluate(x=>x.coveredLength),70);assert.equal(await e.locator('.add').isDisabled(),true);
    await e.locator('.remove').click();await e.locator('.lo').fill('90');await e.locator('.hi').fill('20');assert.equal(await e.locator('.add').isDisabled(),true);
    await set([[10,50],[50,70]]);assert.deepEqual(await e.evaluate(x=>x.merged),[[10,70]]);assert.equal(await e.locator('.tab').evaluateAll(xs=>xs.every(n=>n.complete&&n.naturalWidth>0)),true);await page.waitForTimeout(300);
    const geom=await e.locator('.l0').evaluate(n=>{const b=n.getBoundingClientRect(),a=n.querySelector('.band').getBoundingClientRect(),t=n.querySelector('.tab').getBoundingClientRect();return{lo:(a.left-b.left)/b.width,hi:(t.left+t.width/2-b.left)/b.width}});assert.ok(Math.abs(geom.lo-.1)<.03&&Math.abs(geom.hi-.5)<.03);
    const exhaustive=await e.evaluate(x=>{let checked=0;for(let a=0;a<=5;a++)for(let b=a;b<=5;b++)for(let c=0;c<=5;c++)for(let d=c;d<=5;d++){x.value=[[a,b],[c,d]];let covered=0;for(let n=0;n<5;n++)if((a<=n&&b>n)||(c<=n&&d>n))covered++;if(x.coveredLength!==covered)return {checked,wrong:[a,b,c,d]};const m=x.merged;if(m.some((p,i)=>p[0]>p[1]||(i&&m[i-1][1]>=p[0])))return {checked,wrong:m};checked++}return {checked}});assert.deepEqual(exhaustive,{checked:441});
    await set([[10,0]]);assert.equal((await val()).length,2);await e.locator('.clear').click();await expect([]);break}
   case 'strata-contrast-plaque':{
    // Actual paint transitions are intentional. Canonical form state commits first;
    // independently require the real computed paint to settle at both exact colors.
    const painted=async(a,b)=>{
      await page.waitForFunction(([a,b])=>{const root=document.querySelector('#primary-control').shadowRoot;return getComputedStyle(root.querySelector('.swatch.a')).backgroundColor===a&&getComputedStyle(root.querySelector('.swatch.b')).backgroundColor===b},[a,b],{timeout:5000});
      assert.equal(await e.locator('.swatch.a').evaluate(x=>getComputedStyle(x).backgroundColor),a);
      assert.equal(await e.locator('.swatch.b').evaluate(x=>getComputedStyle(x).backgroundColor),b);
    };
    await painted('rgb(241, 227, 199)','rgb(51, 45, 36)');
    const durations=await e.locator('.swatch').evaluateAll(xs=>xs.map(x=>getComputedStyle(x).transitionDuration.split(',').map(parseFloat)));
    assert.equal(durations.length,2);
    assert.ok(durations.every(ds=>motion==='reduce'?ds.every(n=>n===0):ds.some(n=>n>0)));
    await e.locator('.swatch').evaluateAll(xs=>xs.forEach(x=>{
      x.dataset.paintRuns='0';x.dataset.paintEnds='0';
      x.addEventListener('transitionrun',ev=>{if(ev.propertyName==='background-color'&&ev.target===x)x.dataset.paintRuns=String(Number(x.dataset.paintRuns)+1)});
      x.addEventListener('transitionend',ev=>{if(ev.propertyName==='background-color'&&ev.target===x)x.dataset.paintEnds=String(Number(x.dataset.paintEnds)+1)});
    }));
    await e.locator('.a-color').fill('#ffffff');await e.locator('.b-color').fill('#000000');
    await expect({a:'#ffffff',b:'#000000'});assert.equal(await e.evaluate(x=>x.ratio),21);
    await painted('rgb(255, 255, 255)','rgb(0, 0, 0)');
    if(motion!=='reduce'){
      await page.waitForFunction(()=>[...document.querySelector('#primary-control').shadowRoot.querySelectorAll('.swatch')].every(x=>Number(x.dataset.paintRuns)>=1&&Number(x.dataset.paintEnds)>=1),null,{timeout:5000});
      assert.ok(await e.locator('.swatch').evaluateAll(xs=>xs.every(x=>Number(x.dataset.paintRuns)>=1&&Number(x.dataset.paintEnds)>=1)));
    }else assert.ok(await e.locator('.swatch').evaluateAll(xs=>xs.every(x=>x.dataset.paintRuns==='0'&&x.dataset.paintEnds==='0')));
    await e.locator('.swap').click();await expect({a:'#000000',b:'#ffffff'});assert.equal(await e.evaluate(x=>x.ratio),21);
    await painted('rgb(0, 0, 0)','rgb(255, 255, 255)');
    await set({a:'#123456',b:'#123456'});assert.equal(await e.evaluate(x=>x.ratio),1);await painted('rgb(18, 52, 86)','rgb(18, 52, 86)');
    await set({a:'not-color',b:'#ffffff'});await expect({a:'#123456',b:'#123456'});await painted('rgb(18, 52, 86)','rgb(18, 52, 86)');break}
   case 'strata-radix-drum':{
    await e.locator('.num').fill('255');assert.equal(await e.evaluate(x=>x.representation),'FF');const d=e.locator('.drum');assert.equal(await d.evaluate(x=>x.complete&&x.naturalWidth>0),true);
    await page.waitForTimeout(350);const rest=await d.evaluate(x=>getComputedStyle(x).transform);await e.locator('select').selectOption('2');assert.equal(await e.evaluate(x=>x.representation),'11111111');await page.waitForTimeout(350);assert.notEqual(await d.evaluate(x=>getComputedStyle(x).transform),rest);assert.equal(await e.locator('.digits').textContent(),'11111111');
    const checked=await e.evaluate(x=>{let n=0;for(const base of [2,8,10,16])for(let integer=0;integer<=255;integer++){x.value={integer,base};const digits=x.representation;if(parseInt(digits,base)!==integer||!digits||digits!==digits.toUpperCase())return {integer,base,digits};n++}return n});assert.equal(checked,1024);await set({integer:999,base:10});await expect({integer:255,base:10});await set({integer:5,base:3});await expect({integer:255,base:10});await e.locator('.direct').press('ArrowLeft');await expect({integer:254,base:10});break}
   case 'strata-decimal-rounding-wheel':{
    assert.equal(await e.evaluate(x=>x.roundedText),'1.26');await e.locator('.num').fill('-1255');assert.equal(await e.evaluate(x=>x.roundedText),'-1.26');await e.locator('select').selectOption('ceil');assert.equal(await e.evaluate(x=>x.roundedText),'-1.25');
    let d=e.locator('.dial');assert.equal(await d.evaluate(x=>x.complete&&x.naturalWidth>0),true);await page.waitForTimeout(350);let rest=await d.evaluate(x=>getComputedStyle(x).transform);await e.locator('.precision').press('ArrowRight');await page.waitForTimeout(350);assert.notEqual(await d.evaluate(x=>getComputedStyle(x).transform),rest);assert.equal(await e.locator('.readout').textContent(),'-1.255');
    const checked=await e.evaluate(x=>{let n=0;for(const milli of [-99999,-1500,-1255,-1250,-1050,-15,-5,-1,0,1,5,15,1050,1250,1255,1500,99999])for(let precision=0;precision<=3;precision++)for(const mode of ['half-away','floor','ceil']){x.value={milli,precision,mode};let f=10**(3-precision),q=mode==='floor'?Math.floor(milli/f):mode==='ceil'?Math.ceil(milli/f):Math.sign(milli)*Math.floor((Math.abs(milli)+f/2)/f),expected=(q/10**precision).toFixed(precision);if(x.roundedText!==expected)return{milli,precision,mode,expected,actual:x.roundedText};n++}return n});assert.equal(checked,204);await set({milli:-5,precision:2,mode:'half-away'});assert.equal(await e.evaluate(x=>x.roundedText),'-0.01');break}
   case 'strata-rule-comb':{
    assert.equal(await e.evaluate(x=>x.truth),false);const lever=e.locator('.v1');assert.equal(await lever.locator('img').evaluate(x=>x.complete&&x.naturalWidth>0),true);await lever.scrollIntoViewIfNeeded();const a=await lever.boundingBox();if(width<=390)await lever.tap();else await lever.click();await expect({flags:[true,true,true],mode:'odd'});assert.equal(await e.evaluate(x=>x.truth),true);await page.waitForTimeout(350);const b=await lever.boundingBox();assert.ok(b.y>a.y+5);
    await e.locator('.f0').uncheck();await expect({flags:[false,true,true],mode:'odd'});assert.equal(await e.evaluate(x=>x.truth),false);await e.locator('select').selectOption('any');assert.equal(await e.evaluate(x=>x.truth),true);assert.equal(await e.locator('.lamp').textContent(),'TRUE');
    const checked=await e.evaluate(x=>{let n=0;for(let mask=0;mask<8;mask++)for(const mode of ['all','any','odd']){const flags=[0,1,2].map(k=>!!(mask&(1<<k)));x.value={flags,mode};const expected=mode==='all'?flags.every(Boolean):mode==='any'?flags.some(Boolean):flags.reduce((a,b)=>a!==b,false);if(x.truth!==expected)return{mask,mode};n++}return n});assert.equal(checked,24);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Folio F actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
