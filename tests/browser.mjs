import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS} from '../catalog-a.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('.'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const raw=new URL(req.url,'http://localhost').pathname;const p=resolve(root,'.'+raw+(raw.endsWith('/')?'index.html':''));if(relative(root,p).startsWith('..')){res.writeHead(403);res.end();return}const bytes=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(bytes)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const width=Number(process.env.STRATA_WIDTH||930),motion=process.env.STRATA_MOTION||'no-preference';
let browser;
const results=[];
try{
 const executablePath=process.env.CHROMIUM_PATH;
 if(!executablePath)throw new Error('Set CHROMIUM_PATH to an existing authorized Chrome executable; no browser installer is used.');
 browser=await chromium.launch({headless:true,executablePath});
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:motion,hasTouch:width<=390});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='12 / 12 controls');await page.locator('#search').fill('loupe');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 12 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='12 / 12 controls');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS){
  await page.goto(url+'/demos/'+item.slug+'/');const el=page.locator(item.slug);await el.waitFor();
  const value=()=>el.evaluate(e=>e.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('specimen'));
  const assign=v=>el.evaluate((e,v)=>{e.value=v},v);
  const expectVal=async v=>assert.deepEqual(await value(),v);
  const initial=await value();
  await el.evaluate(e=>{e.addEventListener('input',()=>e.dataset.inputs=String(1+Number(e.dataset.inputs||0)));e.addEventListener('change',()=>e.dataset.changes=String(1+Number(e.dataset.changes||0)))});
  switch(item.slug){
   case 'strata-span':
    await assign([4,1]);await expectVal([1,4]);await assign([9,-3]);await expectVal([1,4]);await assign([2,3]);await expectVal([2,3]);await el.getByRole('slider',{name:'First layer alternate'}).focus();await page.keyboard.press('End');await expectVal([3,3]);await page.keyboard.press('Home');await expectVal([1,3]);assert.equal(await form(),'[1,3]');let edge=await el.getByRole('slider',{name:'Last layer',exact:true}).boundingBox();await page.mouse.click(edge.x+edge.width/2,edge.y+edge.height*.9);assert.ok((await value())[1]>= (await value())[0]);break;
   case 'strata-cast-comparator':
    await assign([35,55]);assert.equal(await el.evaluate(e=>e.difference),-20);await el.getByRole('button',{name:'Swap'}).click();await expectVal([55,35]);assert.equal(await el.evaluate(e=>e.difference),20);await el.getByRole('button',{name:'Swap'}).click();await expectVal([35,55]);await assign([999,-10]);await expectVal([90,10]);assert.deepEqual(JSON.parse(await form()),{widths:[90,10],difference:80});let direct=await el.getByRole('slider',{name:'Direct sample A width'}).boundingBox();await page.mouse.click(direct.x+direct.width*.25,direct.y+direct.height/2);assert.ok((await value())[0]<90);break;
   case 'strata-specimen-drawers':
    await el.getByRole('button',{name:'Bay 1: Spiral'}).click();await el.getByRole('button',{name:'Bay 3: Medal'}).click();await expectVal(['Medal','Slate','Spiral']);await el.getByRole('button',{name:'Undo'}).click();await expectVal(initial);await el.getByRole('button',{name:'Bay 1: Spiral'}).click();await page.keyboard.press('Escape');await expectVal(initial);await assign(['Slate','Slate','Medal']);await expectVal(initial);assert.deepEqual(JSON.parse(await form()),initial);break;
   case 'strata-inspection-loupe':
    await assign({zoom:9,x:-1,y:999});await expectVal({zoom:3,x:0,y:100});await el.getByRole('button',{name:'Position inspection lens'}).focus();await page.keyboard.press('ArrowRight');await expectVal({zoom:3,x:5,y:100});let box=await el.getByRole('button',{name:'Position inspection lens'}).boundingBox();await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5);await page.mouse.down();await page.mouse.move(box.x+box.width*.8,box.y+box.height*.2);await page.mouse.up();assert.ok((await value()).x>=75&&(await value()).y<=25);assert.deepEqual(JSON.parse(await form()),await value());break;
   case 'strata-cabinet-index':
    let d=el.getByRole('button',{name:'Drawer 1: Cast shapes'});await d.focus();await page.keyboard.press('ArrowDown');await expectVal(null);await page.keyboard.press('Enter');await expectVal(1);assert.equal(await form(),'1');await page.keyboard.press('Enter');await expectVal(null);assert.equal(await form(),null);await assign(99);await expectVal(null);await d.click();await d.click();await expectVal(null);if(width<=390){let b=await d.boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expectVal(0);await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expectVal(null)}break;
   case 'strata-preservation-grade':
    await el.getByRole('button',{name:'Grade 3 of 5'}).click();await expectVal(3);await page.keyboard.press('ArrowRight');await expectVal(4);await el.getByRole('button',{name:'Clear grade'}).click();await expectVal(0);await assign(99);await expectVal(5);await assign(-2);await expectVal(0);assert.equal(await form(),'0');if(width<=390){let b=await el.getByRole('button',{name:'Grade 2 of 5'}).boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await expectVal(2)}break;
  }
  const eventCount=await el.evaluate(e=>Number(e.dataset.inputs||0)+Number(e.dataset.changes||0));assert.ok(eventCount>0);
  await page.locator('form').evaluate((f,tag)=>{const second=document.createElement(tag);second.setAttribute('name','companion');f.append(second)},item.slug);assert.deepEqual(await page.locator(item.slug).nth(1).evaluate(e=>e.value),initial);
  await page.locator('form').evaluate(f=>f.reset());assert.deepEqual(await page.locator(item.slug).first().evaluate(e=>e.value),initial);
  await page.locator(item.slug).nth(1).evaluate(e=>e.remove());await el.evaluate(e=>{const field=document.createElement('fieldset');field.disabled=true;e.before(field);field.append(e)});assert.equal(await form(),null);
  assert.equal(await el.evaluate(e=>[...e.shadowRoot.querySelectorAll('button,input')].every(x=>x.disabled)),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await el.evaluate(e=>[...e.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0))),true);
  results.push(item.slug);
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({width,motion,controls:results.length,passed:results,errors},null,2));
}finally{await browser?.close();server.close()}
