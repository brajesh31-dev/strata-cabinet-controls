import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_B} from '../catalog-b.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='60 / 60 controls');await page.locator('#search').fill('allocation');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 60 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='60 / 60 controls');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_B){
  await page.goto(url+'/demos/'+item.slug+'/');const e=page.locator(item.slug);await e.waitFor();
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});
  switch(item.slug){
   case 'strata-register-stamp': {
    let input=e.getByRole('textbox',{name:'Label draft'}),press=e.getByRole('button',{name:'Stamp label'});
    assert.equal(await form(),null);assert.equal(await valid(),false);await input.fill('X');assert.equal(await press.isDisabled(),true);await input.fill('Cast 17');await press.click();await expect('Cast 17');assert.equal(await form(),'Cast 17');assert.equal(await valid(),true);await input.fill('Cast 18');await expect(null);assert.equal(await form(),null);assert.equal(await valid(),false);await press.click();await expect('Cast 18');await e.getByRole('button',{name:'Clear stamp'}).click();await expect(null);await set('x');await expect(null);break}
   case 'strata-cast-rotation': {
    let rotor=e.getByRole('button',{name:'Rotate cast clockwise'});await rotor.click();await expect(90);await e.getByRole('button',{name:'Counterclockwise'}).click();await expect(0);await rotor.focus();await page.keyboard.press('ArrowLeft');await expect(270);await page.keyboard.press('ArrowRight');await expect(0);await set(-450);await expect(270);assert.equal(await form(),'270');await set('invalid');await expect(270);if(width<=390){let b=await rotor.boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expect(0)}break}
   case 'strata-tray-allocation': {
    await e.getByRole('button',{name:'Well 1: 4 units'}).click();await e.getByRole('button',{name:'Well 2: 4 units'}).click();await expect([3,5,4]);await e.getByRole('button',{name:'Well 2: 5 units'}).click();await e.getByRole('button',{name:'Well 1: 3 units'}).click();await expect([4,4,4]);await set([12,12,0]);await expect([4,4,4]);await set([0,6,6]);await e.getByRole('button',{name:'Well 1: 0 units'}).click();await expect([0,6,6]);await e.getByRole('button',{name:'Well 2: 6 units'}).click();await page.keyboard.press('Escape');await expect([0,6,6]);assert.equal(await form(),'[0,6,6]');break}
   case 'strata-specimen-ledger': {
    assert.equal(await e.evaluate(x=>typeof x.matches==="function"&&x.matches("strata-specimen-ledger")&&!x.matches("div")),true);
    const rows=[{label:'Sample B',quantity:1},{label:'Sample A',quantity:1},{label:'Sample D',quantity:3},{label:'Sample C',quantity:2},{label:'Other',quantity:1}];
    await e.evaluate((x,rows)=>{x.records=rows},rows);await e.getByRole('combobox',{name:'Sort specimen rows'}).selectOption('count');assert.deepEqual(await e.evaluate(x=>x.matchingRecords.map(r=>r.label)),['Sample B','Sample A','Other','Sample C','Sample D']);
    await e.getByRole('button',{name:'Next'}).click();assert.equal((await val()).page,2);await e.getByRole('searchbox',{name:'Filter specimen labels'}).fill('Sample');assert.equal((await val()).page,1);assert.equal((await e.evaluate(x=>x.matchingRecords)).length,4);await e.getByRole('button',{name:'Next'}).click();assert.equal((await val()).page,2);await set({query:'none',sort:'count',page:9});assert.deepEqual(await val(),{query:'none',sort:'count',page:1});assert.deepEqual(await e.evaluate(x=>x.matchingRecords),[]);await e.evaluate(x=>{let rows=x.records;rows[0].label='mutation'});assert.equal(await e.evaluate(x=>x.records[0].label),'Sample B');await set({query:'Sample',sort:'count',page:1});await e.evaluate(x=>{const r=x.matchingRecords;r[0].label='mutation';r.pop()});assert.deepEqual(await e.evaluate(x=>x.matchingRecords.map(r=>r.label)),['Sample B','Sample A','Sample C','Sample D']);assert.equal(await e.evaluate(x=>x.matches('strata-specimen-ledger')),true);await e.evaluate(x=>{x.records=[{label:'bad',quantity:-1}]});assert.equal(await e.evaluate(x=>x.records.length),5);assert.deepEqual(JSON.parse(await form()),await val());break}
   case 'strata-folio-sequence': {
    assert.equal(await e.getByRole('button',{name:'Complete Compare'}).isDisabled(),true);await e.getByRole('button',{name:'Complete Index'}).click();await expect(1);await e.getByRole('button',{name:'Complete Compare'}).click();await expect(2);await e.getByRole('button',{name:'Reopen Index'}).click();await expect(0);assert.equal(await e.getByRole('button',{name:'Complete Note'}).isDisabled(),true);await set(9);await expect(4);assert.equal(await e.evaluate(x=>x.next),null);await set(-1);await expect(0);assert.equal(await form(),'0');if(width<=390){let b=await e.getByRole('button',{name:'Complete Index'}).boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expect(1)}break}
   case 'strata-proof-compare': {
    assert.equal(await valid(),false);await e.getByRole('textbox',{name:'Left impression'}).fill('Sample');await e.getByRole('textbox',{name:'Right impression'}).fill('sample');assert.equal(await e.evaluate(x=>x.matched),false);assert.equal(await form(),null);await e.getByRole('combobox',{name:'Comparison mode'}).selectOption('fold');assert.equal(await e.evaluate(x=>x.matched),true);assert.equal(await valid(),true);assert.deepEqual(JSON.parse(await form()),{left:'Sample',right:'sample',mode:'fold'});await e.getByRole('textbox',{name:'Left impression'}).fill('Sample ');assert.equal(await e.evaluate(x=>x.matched),false);assert.equal(await form(),null);await set({left:'a',right:'a',mode:'not supported'});assert.equal(await e.evaluate(x=>x.matched),false);break}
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
