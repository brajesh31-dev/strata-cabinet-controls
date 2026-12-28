import {ITEMS_H} from './catalog-h.js';
const slug=document.body.dataset.control,item=ITEMS_H.find(i=>i.slug===slug);if(!item)throw new Error('Unknown catalog control');
await import('./controls/'+item.slug+'/index.js');
const form=document.querySelector('form'),e=document.createElement(item.slug);e.setAttribute('name','sample');if(slug==='strata-tabbed-folio'){for(const [slot,text]of [['first','Slate study · page A'],['second','Cast study · page B'],['third','Paper study · page C']]){const panel=document.createElement('span');panel.slot=slot;panel.textContent=text;e.append(panel)}}document.querySelector('.workbench').append(e);
const render=()=>{const data={};for(const[k,v]of new FormData(form))data[k]=v;document.querySelector('#data').textContent=JSON.stringify({form:data,valid:form.checkValidity()},null,2)};
form.addEventListener('submit',ev=>ev.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
