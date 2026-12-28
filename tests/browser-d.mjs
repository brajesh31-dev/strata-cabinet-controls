import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_D} from '../catalog-d.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='48 / 48 controls');await page.locator('#search').fill('fraction');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 48 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='48 / 48 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_D){
  await page.goto(url+'/demos/'+item.slug+'/');const e=page.locator(item.slug);await e.waitFor();
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});
  switch(item.slug){
   case 'strata-fraction-lathe': {
    assert.deepEqual(await e.evaluate(x=>x.reduced),[2,3]);let n=e.getByRole('spinbutton',{name:'Numerator'});await n.fill('16');await expect([16,18]);assert.deepEqual(await e.evaluate(x=>x.reduced),[8,9]);await e.getByRole('button',{name:'Reverse ratio'}).click();await expect([18,16]);assert.deepEqual(JSON.parse(await form()),{ratio:[18,16],reduced:[9,8]});
    await set([0,999]);await expect([1,99]);await set([1]);await expect([1,99]);await n.focus();await page.keyboard.press('ArrowUp');await expect([2,99]);assert.equal(await e.evaluate(x=>x.shadowRoot.querySelector('.da').style.getPropertyValue('--turn')),'-9deg');break}
   case 'strata-balance-beam': {
    assert.equal(await e.evaluate(x=>x.mean),54);await set({samples:[20,80],weights:[1,3]});assert.equal(await e.evaluate(x=>x.mean),65);assert.ok(parseFloat(await e.evaluate(x=>x.shadowRoot.querySelector('.arm').style.getPropertyValue('--tilt')))>0);assert.ok((await e.evaluate(x=>x.shadowRoot.querySelector('.pa').style.getPropertyValue('--shift'))).endsWith('%'));
    await e.getByRole('slider',{name:'Weight A'}).focus();await page.keyboard.press('Home');assert.equal(await e.evaluate(x=>x.mean),80);assert.deepEqual(JSON.parse(await form()),{samples:[20,80],weights:[0,3],mean:80});await e.getByRole('slider',{name:'Weight B'}).focus();await page.keyboard.press('Home');assert.equal(await e.evaluate(x=>x.mean),null);assert.equal(await form(),null);assert.equal(await valid(),false);
    await set({samples:[50,50],weights:[1,1]});assert.equal(await valid(),true);assert.equal(await e.evaluate(x=>x.mean),50);assert.equal(await e.evaluate(x=>x.shadowRoot.querySelector('.arm').style.getPropertyValue('--tilt')),'0deg');await set({samples:[60,40],weights:[1]});assert.deepEqual(await val(),{samples:[50,50],weights:[1,1]});break}
   case 'strata-calendar-wheel': {
    const next=e.getByRole('button',{name:'Next day'}),prev=e.getByRole('button',{name:'Previous day'});await next.click();await expect('2028-02-29');await next.click();await expect('2028-03-01');await prev.click();await expect('2028-02-29');await set('2027-02-29');await expect('2028-02-29');await set('2100-02-28');await next.click();await expect('2100-03-01');await set('2100-12-31');assert.equal(await next.isDisabled(),true);await set('1900-01-01');assert.equal(await prev.isDisabled(),true);
    await e.locator('input[type=date]').fill('2000-02-29');await expect('2000-02-29');assert.equal(await form(),'2000-02-29');if(width<=390){let b=await next.boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expect('2000-03-01')}break}
   case 'strata-proof-rewind': {
    const input=e.getByRole('textbox',{name:'Proof draft'}),commit=e.getByRole('button',{name:'Commit proof'}),undo=e.getByRole('button',{name:'Undo proof'}),redo=e.getByRole('button',{name:'Redo proof'});await input.fill('A');await expect('');assert.equal(await form(),'');await commit.click();await expect('A');await input.fill('B');await input.press('Enter');await expect('B');await undo.click();await expect('A');await redo.click();await expect('B');await undo.click();await input.fill('C');await commit.click();await expect('C');assert.equal(await redo.isDisabled(),true);assert.equal(await e.evaluate(x=>x.historyLength),3);assert.equal(await form(),'C');await set('x'.repeat(33));await expect('C');await input.fill('Draft');await expect('C');assert.equal(await form(),'C');const bound=await e.evaluate(x=>{x.value='';for(let i=1;i<=24;i++){x.draft='Proof '+i;x.commit()}return{x:x.historyLength,index:x.historyIndex,value:x.value,canUndo:x.canUndo}});assert.deepEqual(bound,{x:20,index:19,value:'Proof 24',canUndo:true});break}
   case 'strata-label-grid': {
    await e.getByRole('slider',{name:'Column count',exact:true}).focus();await page.keyboard.press('End');assert.deepEqual(await val(),{columns:3,gap:6});await e.getByRole('slider',{name:'Grid gap'}).focus();await page.keyboard.press('End');assert.deepEqual(await val(),{columns:3,gap:12});assert.equal(await e.evaluate(x=>getComputedStyle(x.shadowRoot.querySelector('.board')).columnGap),'12px');assert.equal(await e.evaluate(x=>getComputedStyle(x.shadowRoot.querySelector('.board')).gridTemplateColumns.split(' ').length),3);assert.ok((await e.evaluate(x=>x.layoutCss)).includes('repeat(3'));
    await set({columns:0,gap:99});assert.deepEqual(await val(),{columns:1,gap:12});assert.equal(await e.evaluate(x=>x.shadowRoot.querySelector('.divider').hidden),true);const d=e.getByRole('slider',{name:'Direct column count'}),b=await d.boundingBox();await page.mouse.click(b.x+b.width*.9,b.y+b.height/2);assert.equal((await val()).columns,3);assert.deepEqual(JSON.parse(await form()),await val());break}
   case 'strata-sample-histogram': {
    assert.deepEqual(await e.evaluate(x=>x.counts),[1,2,1]);const input=e.getByRole('spinbutton',{name:'New sample'}),add=e.getByRole('button',{name:'Add sample'});await input.fill('0');await add.click();await expect([1,5,5,8,0]);assert.deepEqual(await e.evaluate(x=>x.counts),[2,2,1]);await e.getByRole('button',{name:'Remove last'}).click();await expect([1,5,5,8]);await input.fill('10');assert.equal(await add.isDisabled(),true);await set(Array(12).fill(9));assert.deepEqual(await e.evaluate(x=>x.counts),[0,0,12]);await input.fill('1');assert.equal(await add.isDisabled(),true);await set([10]);await expect(Array(12).fill(9));assert.deepEqual(JSON.parse(await form()).bins,[0,0,12]);assert.equal(await e.evaluate(x=>x.shadowRoot.querySelector('.c2 .bar').style.getPropertyValue('--fill')),'100%');await e.getByRole('button',{name:'Clear',exact:true}).click();await expect([]);assert.deepEqual(await e.evaluate(x=>x.counts),[0,0,0]);break}
  }
  assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0))>0);
  await page.locator('form').evaluate((f,tag)=>{const other=document.createElement(tag);other.setAttribute('name','companion');f.append(other)},item.slug);assert.deepEqual(await page.locator(item.slug).nth(1).evaluate(x=>x.value),initial);
  await page.locator(item.slug).nth(1).evaluate(x=>x.remove());await page.locator('form').evaluate(f=>f.reset());assert.deepEqual(await val(),initial);
  await e.evaluate(x=>{const field=document.createElement('fieldset');field.disabled=true;x.before(field);field.append(x)});assert.equal(await form(),null);assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select')].every(n=>n.disabled)),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0))),true);
  passed.push(item.slug);
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({width,motion,controls:passed.length,passed,errors},null,2));
}finally{await browser?.close();server.close()}
