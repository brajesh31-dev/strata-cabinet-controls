import {ITEMS_E} from './catalog-e.js';
const slug=document.body.dataset.control,item=ITEMS_E.find(i=>i.slug===slug);if(!item)throw new Error('Unknown catalog control');
await import('./controls/'+item.slug+'/index.js');
const form=document.querySelector('form'),e=document.createElement(item.slug);e.setAttribute('name','sample');if(slug==='strata-layered-fold'){for(const [side,text] of [['left','Slate study · sample A'],['right','Cast study · sample B']]){const card=document.createElement('span');card.slot=side;card.textContent=text;e.append(card)}}document.querySelector('.workbench').append(e);
const render=()=>{const data={};for(const[k,v]of new FormData(form))data[k]=v;document.querySelector('#data').textContent=JSON.stringify({form:data,valid:form.checkValidity()},null,2)};
form.addEventListener('submit',ev=>ev.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
