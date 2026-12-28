import {ITEMS_J} from './catalog-j.js';
const slug=document.body.dataset.control,item=ITEMS_J.find(i=>i.slug===slug);if(!item)throw new Error('Unknown catalog control');
await import('./controls/'+item.slug+'/index.js');
const form=document.querySelector('form'),e=document.createElement(item.slug);e.setAttribute('name','sample');if(slug==='strata-split-pane-folio'){for(const [slot,text] of [['left','Slate local proof · left pane'],['right','Cast local proof · right pane']]){const p=document.createElement('span');p.slot=slot;p.textContent=text;e.append(p)}}document.querySelector('.workbench').append(e);
const render=()=>{const data={};for(const[k,v]of new FormData(form))data[k]=v;document.querySelector('#data').textContent=JSON.stringify({form:data,valid:form.checkValidity()},null,2)};
form.addEventListener('submit',ev=>ev.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
