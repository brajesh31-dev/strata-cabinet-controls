import {ITEMS} from './catalog.js';
const slug=document.body.dataset.control,item=ITEMS.find(i=>i.slug===slug);
if(!item)throw new Error('Unknown catalogue control');
await import('./controls/'+item.slug+'/index.js');
const form=document.querySelector('form'),e=document.createElement(item.slug);e.name='specimen';e.setAttribute('name','specimen');document.querySelector('.workbench').append(e);
const render=()=>{const result={};for(const[k,v]of new FormData(form))result[k]=v;document.querySelector('#data').textContent=JSON.stringify(result,null,2)};
form.addEventListener('submit',ev=>ev.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
