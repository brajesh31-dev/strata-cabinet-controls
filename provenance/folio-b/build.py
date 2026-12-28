from pathlib import Path
import json,base64
ROOT=Path(__file__).resolve().parents[2]
def img(n):return 'data:image/webp;base64,'+base64.b64encode((ROOT/'assets'/('strata-b-'+n+'.webp')).read_bytes()).decode()
COMMON="""
:host{display:block;width:100%;max-width:450px;color:#382d23;font:600 12px system-ui;--paper:#f3e6cc;--metal:#8d6836}
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit}button:disabled,input:disabled,select:disabled{opacity:.55;cursor:not-allowed}button:focus-visible,input:focus-visible,select:focus-visible,[tabindex]:focus-visible{outline:3px solid #176d68;outline-offset:2px}button:not(:disabled){cursor:pointer}button:active:not(:disabled){filter:brightness(.8)}
.header{display:flex;align-items:baseline;justify-content:space-between;gap:7px;margin:4px 0 8px}.header strong{font:600 19px Georgia,serif;letter-spacing:-.02em}output{background:#f1e7d2;border:1px solid #a98d63;padding:5px 7px;border-radius:3px;font-size:11px;text-align:right;overflow-wrap:anywhere;max-width:55%}
.stage{width:100%;aspect-ratio:var(--ratio);position:relative;isolation:isolate;overflow:hidden;border-radius:5px;background:radial-gradient(ellipse at 55% 45%,#f3e3bf88,#90764d10)}.base{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}.interactive{position:absolute;z-index:2;transition:transform .3s cubic-bezier(.17,.76,.22,1.15),opacity .2s,filter .2s}.tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:7px}.tools>label{flex:1 1 120px;display:grid;gap:4px;font-size:11px}.tools input,.tools select{width:100%;min-width:0;padding:7px 6px;border:1px solid #a88d67;background:#fbf3df;border-radius:3px}.tools button{border:1px solid #80623d;border-radius:3px;background:linear-gradient(#eee0be,#c4a677);padding:8px 11px;box-shadow:0 2px 1px #735b3b55}.tools button:active:not(:disabled){transform:translateY(2px);box-shadow:none}.hint{font-size:10px;color:#6b5843;line-height:1.45;margin:8px 0 0}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
"""
entries=[]
def build(slug,title,cat,description,extra,css,stage,tools,fields,ctor,methods,hint):
 tag='strata-'+slug; cls='Strata'+''.join(x.title() for x in slug.split('-')); src='const '+','.join(f'{k}={json.dumps(img(v))}' for k,v in {'BASE':slug,**extra}.items())+';\n'
 from PIL import Image
 im=Image.open(ROOT/'assets'/('strata-b-'+slug+'.webp'));w,h=im.size
 html=f'<style>{COMMON}{css}</style><div class="header"><strong>{title}</strong><output aria-live="polite"></output></div><div class="stage" style="--ratio:{w}/{h}"><img class="base" src="${{BASE}}" alt="">{stage}</div>{tools}<p class="hint">{hint}</p>'
 src+=f'class {cls} extends HTMLElement {{\nstatic formAssociated=true;#i=this.attachInternals();#r=this.attachShadow({{mode:"open"}});#off=false;{fields}\nconstructor(){{super();this.#r.innerHTML=`{html}`;{ctor};this.#sync()}}\n'
 src+="""
 #q(s){return this.#r.querySelector(s)}#all(s){return [...this.#r.querySelectorAll(s)]}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #disabled(){for(const e of this.#all('button,input,select'))e.disabled=this.#off}
 formDisabledCallback(flag){this.#off=!!flag;this.#sync()}
 connectedCallback(){this.#sync()}
 """
 src+=methods+f'\n}}\ncustomElements.define("{tag}",{cls});\n'
 folder=ROOT/'controls'/tag;folder.mkdir(parents=True,exist_ok=True);(folder/'index.js').write_text(src)
 entries.append({'slug':tag,'title':title,'category':cat,'description':description,'asset':'assets/strata-b-'+slug+'.webp','embedded':['assets/strata-b-'+slug+'.webp']+['assets/strata-b-'+v+'.webp' for v in extra.values()]})
build('register-stamp','Register Stamp','Text','Edit a bounded label draft, explicitly stamp a valid local value, and invalidate the stamp on editing.',{'PLATEN':'stamp-platen'},
"""
.press{left:24%;top:54%;width:54%;height:17%;background:url('${PLATEN}') center/100% 100% no-repeat;border:0;z-index:4}.press[data-ready=true]{filter:brightness(1.1)}.press:active:not(:disabled),.press[data-marked=true]{transform:translateY(7%)}.slip{position:absolute;z-index:2;left:24%;width:55%;top:66%;height:15%;background:repeating-linear-gradient(0deg,#f1e3bd,#f1e3bd 3px,#e8d7ad 4px);border:1px solid #a68e5e;box-shadow:0 3px 5px #2a180f80;transform:translateY(-35%);transition:transform .36s;display:grid;place-items:center;color:#613c24;overflow:hidden;padding:3px;text-align:center;overflow-wrap:anywhere}.slip[data-marked]{transform:translateY(20%);border-color:#7b5434;font:700 14px Georgia,serif}
""",
'<div class="slip" aria-hidden="true"></div><button type="button" class="interactive press" aria-label="Stamp label"></button>',
'<div class="tools"><label>Local label draft <input type="text" maxlength="24" autocomplete="off" aria-label="Label draft"></label><button type="button" class="clear">Clear stamp</button></div>',
'#draft="";#committed=null;',
"""let input=this.#q('input');input.oninput=ev=>{ev.stopPropagation();this.draft=input.value;this.#emit('input')};input.onchange=ev=>{ev.stopPropagation();this.#emit('change')};this.#q('.press').onclick=()=>{if(!this.#off&&this.#ok()){this.#committed=this.#draft;this.#sync();this.#emit('change')}};this.#q('.clear').onclick=()=>{this.formResetCallback();this.#emit('change')}""",
"""#ok(){return this.#draft.trim().length>=2}
 get draft(){return this.#draft}set draft(v){if(typeof v==='string'){let n=v.slice(0,24);if(n!==this.#draft){this.#draft=n;this.#committed=null;this.#sync()}}}
 get value(){return this.#committed}set value(v){if(v===null){this.#draft='';this.#committed=null;this.#sync()}else if(typeof v==='string'&&v.length<=24&&v.trim().length>=2){this.#draft=v;this.#committed=v;this.#sync()}}
 #sync(){this.#disabled();let input=this.#q('input'),btn=this.#q('.press'),slip=this.#q('.slip');input.value=this.#draft;btn.disabled=this.#off||!this.#ok();btn.dataset.ready=String(this.#ok());btn.dataset.marked=String(this.#committed!==null);slip.toggleAttribute('data-marked',this.#committed!==null);slip.textContent=this.#committed??(this.#draft||'Blank slip');this.#q('output').textContent=this.#committed!==null?'Stamped':this.#draft?'Draft only':'No stamp';this.#i.setFormValue(this.#committed);this.#i.setValidity(this.#committed===null?{customError:true}:{},this.#committed===null?'Stamp a valid label before submitting.':'',input)}
 formResetCallback(){this.value=null}""",
 'Use at least two nonblank characters (maximum 24 code units). Press the illustrated platen to stamp; an edit invalidates the prior committed form value.')
build('cast-rotation','Cast Rotation','Orientation','Rotate an original fictional cast by a true local quarter-turn; clockwise and counterclockwise controls preserve the actual orientation.',{'ROTOR':'rotor'},
"""
.rotor{position:absolute;z-index:3;left:45%;top:43%;width:53%;aspect-ratio:1;border:1px solid #877047;border-radius:50%;background:url('${ROTOR}') center/cover no-repeat;box-shadow:0 2px 7px #3b261c88;transform:translate(-50%,-50%) rotate(var(--rotation,0deg));transition:transform .39s cubic-bezier(.22,.74,.23,1.12)}.rotor:after{content:"";position:absolute;left:48%;top:0;width:4%;height:13%;background:#e1c282;border:1px solid #624321;border-radius:2px;box-shadow:1px 1px 2px #21160f}.rotor:active{filter:brightness(.88)}
""",
'<button class="rotor" type="button" aria-label="Rotate cast clockwise"></button>',
'<div class="tools"><button type="button" class="back">↶ Counterclockwise</button><button type="button" class="forward">Clockwise ↷</button><button type="button" class="zero">Reset angle</button></div>',
'#v=0;#visual=0;',
"""const turn=d=>{this.value=this.#v+d;this.#emit('change')};this.#q('.rotor').onclick=()=>turn(90);this.#q('.rotor').onkeydown=e=>{const d={ArrowLeft:-90,ArrowRight:90}[e.key];if(d){e.preventDefault();turn(d)}};this.#q('.back').onclick=()=>turn(-90);this.#q('.forward').onclick=()=>turn(90);this.#q('.zero').onclick=()=>{this.formResetCallback();this.#emit('change')}""",
"""get value(){return this.#v}set value(n){if(Number.isFinite(n)){let a=((Math.round(n/90)*90)%360+360)%360;let d=((a-this.#v+540)%360)-180;if(d===-180)d=180;this.#visual+=d;this.#v=a;this.#sync()}}
 #sync(){this.#disabled();this.#q('.rotor').style.setProperty('--rotation',this.#visual+'deg');this.#q('output').textContent=this.#v+'°';this.#i.setFormValue(String(this.#v))}
 formResetCallback(){this.value=0}""",
 'The original central raster really rotates. Values represent display orientation only, not a scientific angle or navigation instrument.')
build('tray-allocation','Tray Allocation','Allocation','Conserve exactly twelve fictional counts across three wells; pick a nonempty source, then transfer one unit to a destination.',{},
"""
.wells{position:absolute;inset:0}.well{position:absolute;top:46%;width:28%;height:29%;border:1px solid transparent;border-radius:50%;background:transparent;padding:0;z-index:3;color:#fff7d5;text-shadow:1px 1px #2c1d10;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;align-content:center;gap:2px;transition:transform .25s,box-shadow .2s}.well[data-well="0"]{left:6%}.well[data-well="1"]{left:36%}.well[data-well="2"]{left:66%}.well[aria-pressed=true]{box-shadow:0 0 0 3px #5ab5a8 inset,0 0 9px #18765ba0;transform:translateY(-4%)}.coin{display:block;width:17%;aspect-ratio:1;border-radius:50%;border:1px solid #705121;background:radial-gradient(circle at 32% 24%,#fbe1a6,#bf9e60 47%,#684b22 70%,#c3a16a 85%);box-shadow:0 1px 2px #2b1b0b;pointer-events:none}.num{width:100%;font:700 13px system-ui;pointer-events:none}
""",
'<div class="wells"><button class="well" data-well="0" type="button"></button><button class="well" data-well="1" type="button"></button><button class="well" data-well="2" type="button"></button></div>',
'<div class="tools"><button type="button" class="cancel">Cancel transfer</button><button type="button" class="reset">Equal reset</button></div>',
'#v=[4,4,4];#from=null;',
"""this.#all('.well').forEach((e,k)=>{e.onclick=()=>this.#pick(k);e.onkeydown=ev=>{const d={ArrowLeft:-1,ArrowRight:1}[ev.key];if(d){ev.preventDefault();this.#all('.well')[(k+d+3)%3].focus()}if(ev.key==='Escape'){this.#from=null;this.#sync()}}});this.#q('.cancel').onclick=()=>{this.#from=null;this.#sync()};this.#q('.reset').onclick=()=>{this.formResetCallback();this.#emit('change')}""",
"""get value(){return [...this.#v]}set value(v){if(Array.isArray(v)&&v.length===3&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=12)&&v.reduce((a,b)=>a+b,0)===12){this.#v=[...v];this.#from=null;this.#sync()}}
 #pick(k){if(this.#off)return;if(this.#from===null){if(this.#v[k]>0)this.#from=k;this.#sync();return}if(this.#from===k){this.#from=null;this.#sync();return}this.#v[this.#from]--;this.#v[k]++;this.#from=null;this.#sync();this.#emit('change')}
 #sync(){this.#disabled();this.#all('.well').forEach((e,k)=>{const a=[];for(let i=0;i<this.#v[k];i++){let s=document.createElement('span');s.className='coin';s.setAttribute('aria-hidden','true');a.push(s)}let n=document.createElement('span');n.className='num';n.textContent=String(this.#v[k]);n.setAttribute('aria-hidden','true');e.replaceChildren(...a,n);e.setAttribute('aria-label','Well '+(k+1)+': '+this.#v[k]+' units');e.setAttribute('aria-pressed',String(this.#from===k))});this.#q('.cancel').disabled=this.#off||this.#from===null;this.#q('output').textContent=this.#from===null?this.#v.join(' / '):'From '+(this.#from+1)+' → select well';this.#i.setFormValue(JSON.stringify(this.#v))}
 formResetCallback(){this.value=[4,4,4]}""",
 'Pick a nonempty well, then another. Exactly one counted token moves; selecting the same well or Escape cancels without changing counts.')
build('specimen-ledger','Specimen Ledger','Records','Filter bounded synthetic local rows, stably sort by name or count, and paginate the physical three-slip filing tray.',{},
"""
.slip{position:absolute;z-index:2;left:20%;width:57%;height:12%;display:grid;place-items:center;text-align:center;color:#573b22;background:#f1e3bece;border-radius:1px;font:700 11px Georgia,serif;padding:2px;overflow:hidden;overflow-wrap:anywhere;transition:transform .3s,opacity .2s}.slip.s0{top:25%}.slip.s1{top:43%}.slip.s2{top:62%}.slip[data-empty]{opacity:.42;transform:translateY(12%)}.pager{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
""",
'<div class="slip s0"></div><div class="slip s1"></div><div class="slip s2"></div>',
'<div class="tools"><label>Local filter <input type="search" maxlength="28" aria-label="Filter specimen labels"></label><label>Sort rows <select aria-label="Sort specimen rows"><option value="original">Original order</option><option value="name">Name</option><option value="count">Count</option></select></label><div class="pager"><button type="button" class="prev">Previous</button><button type="button" class="next">Next</button></div></div>',
'#records=[{label:"Spiral",quantity:4},{label:"Slate",quantity:2},{label:"Medal",quantity:2},{label:"Shell",quantity:6},{label:"Ridge",quantity:1},{label:"Cast",quantity:4}];#v={query:"",sort:"original",page:1};',
"""let search=this.#q('input'),sort=this.#q('select');search.oninput=ev=>{ev.stopPropagation();this.value={...this.#v,query:search.value,page:1};this.#emit('input')};search.onchange=ev=>{ev.stopPropagation();this.#emit('change')};sort.onchange=ev=>{ev.stopPropagation();this.value={...this.#v,sort:sort.value,page:1};this.#emit('change')};for(const [k,d] of [['.prev',-1],['.next',1]])this.#q(k).onclick=()=>{this.value={...this.#v,page:this.#v.page+d};this.#emit('change')}""",
"""get records(){return this.#records.map(r=>({...r}))}set records(v){if(Array.isArray(v)&&v.length<=12&&v.every(r=>r&&typeof r.label==='string'&&r.label.trim().length>0&&r.label.length<=28&&Number.isInteger(r.quantity)&&r.quantity>=0&&r.quantity<=99)){this.#records=v.map(r=>({label:r.label,quantity:r.quantity}));this.#v.page=1;this.#sync()}}
 get value(){return {...this.#v}}set value(v){if(v&&typeof v.query==='string'&&['original','name','count'].includes(v.sort)&&Number.isInteger(v.page)){this.#v={query:v.query.slice(0,28),sort:v.sort,page:v.page};this.#sync()}}
 get matchingRecords(){const q=this.#v.query.toLocaleLowerCase('en');let a=this.#records.map((r,i)=>({...r,i})).filter(r=>r.label.toLocaleLowerCase('en').includes(q));if(this.#v.sort==='name')a.sort((x,y)=>x.label.localeCompare(y.label,'en')||x.i-y.i);if(this.#v.sort==='count')a.sort((x,y)=>x.quantity-y.quantity||x.i-y.i);return a.map(({label,quantity})=>({label,quantity}))}
 #sync(){this.#disabled();const rows=this.matchingRecords,pages=Math.max(1,Math.ceil(rows.length/3));this.#v.page=Math.min(pages,Math.max(1,this.#v.page));this.#q('input').value=this.#v.query;this.#q('select').value=this.#v.sort;this.#all('.slip').forEach((e,k)=>{let r=rows[(this.#v.page-1)*3+k];e.textContent=r?r.label+' · '+r.quantity:'Empty';e.toggleAttribute('data-empty',!r)});this.#q('.prev').disabled=this.#off||this.#v.page===1;this.#q('.next').disabled=this.#off||this.#v.page===pages;this.#q('output').textContent=rows.length+' rows · '+this.#v.page+'/'+pages;this.#i.setFormValue(JSON.stringify(this.#v))}
 formResetCallback(){this.value={query:'',sort:'original',page:1}}""",
 'The three paper grooves show actual paginated rows. Use neutral sample labels only. Stable ties retain source order; no real records or external service.')
build('folio-sequence','Folio Sequence','Progress','Complete four fictional folio steps in order; reopening a completed leaf truncates all later completion states.',{'LEAF':'folio-brass-leaf'},
"""
.leaf{position:absolute;z-index:3;top:29%;width:20%;height:49%;border:1px solid #8c6736;border-radius:4px;background:url('${LEAF}') center/100% 100% no-repeat;color:#fff4cf;text-shadow:1px 1px 2px #332014;transform-origin:left center;box-shadow:1px 3px 3px #35210a8c;transition:transform .38s cubic-bezier(.16,.78,.24,1.09),filter .2s;font:700 11px Georgia,serif;display:grid;place-items:center;text-align:center;padding:4px}.leaf[data-step="0"]{left:7%}.leaf[data-step="1"]{left:29%}.leaf[data-step="2"]{left:51%}.leaf[data-step="3"]{left:73%}.leaf[aria-pressed=true]{transform:perspective(240px) rotateY(-25deg) translateY(-6%);filter:brightness(1.15)}.leaf[data-next]{outline:2px dashed #27675d;outline-offset:1px}.leaf:disabled{opacity:.7}
""",
'<button class="leaf" data-step="0" type="button"></button><button class="leaf" data-step="1" type="button"></button><button class="leaf" data-step="2" type="button"></button><button class="leaf" data-step="3" type="button"></button>',
'<div class="tools"><button class="reset" type="button">Reset sequence</button></div>',
'#v=0;#labels=["Index","Compare","Note","Review"];',
"""this.#all('.leaf').forEach((e,k)=>{e.onclick=()=>{if(k<=this.#v){this.value=k<this.#v?k:k+1;this.#emit('change')}}});this.#q('.reset').onclick=()=>{this.formResetCallback();this.#emit('change')}""",
"""get value(){return this.#v}set value(n){if(Number.isFinite(n)){this.#v=Math.min(4,Math.max(0,Math.round(n)));this.#sync()}}
 get next(){return this.#v===4?null:this.#labels[this.#v]}
 #sync(){this.#disabled();this.#all('.leaf').forEach((e,k)=>{let done=k<this.#v;e.disabled=this.#off||k>this.#v;e.setAttribute('aria-pressed',String(done));e.toggleAttribute('data-next',k===this.#v);e.setAttribute('aria-label',(done?'Reopen ':'Complete ')+this.#labels[k]);e.textContent=this.#labels[k]+(done?' ✓':'')});this.#q('output').textContent=this.#v+' / 4'+(this.next?' · '+this.next:' · Complete');this.#i.setFormValue(String(this.#v))}
 formResetCallback(){this.value=0}""",
 'Advance one enabled leaf at a time; reopen an earlier completed leaf to invalidate it and all later steps. This is a fictional local review sequence.')
build('proof-compare','Proof Compare','Validation','Compare two bounded local text impressions literally or with case ignored; matched nonblank values control true native form validity.',{'KNOB':'proof-knob'},
"""
.impression{position:absolute;top:37%;height:35%;width:33%;display:grid;place-items:center;padding:5px;overflow-wrap:anywhere;text-align:center;font:700 14px Georgia,serif;color:#63442c;background:#eddfb8ba;border:1px solid #b79d69;border-radius:4px;overflow:hidden;transition:filter .24s,transform .25s}.ia{left:17%}.ib{right:9%}.impression[data-match]{box-shadow:inset 0 0 10px #67624777;color:#365a36;transform:translateY(2%)}.lever{position:absolute;left:46%;top:4%;width:18%;height:16%;background:url('${KNOB}') center/contain no-repeat;transform-origin:50% 88%;transition:transform .32s cubic-bezier(.17,.76,.24,1.1);pointer-events:none}.lever[data-match]{transform:translateY(28%) rotate(7deg)}
""",
'<div class="impression ia"></div><div class="impression ib"></div><span class="lever"></span>',
'<div class="tools"><label>Left text <input type="text" maxlength="24" autocomplete="off" class="a" aria-label="Left impression"></label><label>Right text <input type="text" maxlength="24" autocomplete="off" class="b" aria-label="Right impression"></label><label>Comparison mode <select aria-label="Comparison mode"><option value="exact">Literal</option><option value="fold">Ignore case</option></select></label><button type="button" class="clear">Clear</button></div>',
'#v={left:"",right:"",mode:"exact"};',
"""for(const [sel,k] of [['.a','left'],['.b','right']]){let e=this.#q(sel);e.oninput=ev=>{ev.stopPropagation();this.value={...this.#v,[k]:e.value};this.#emit('input')};e.onchange=ev=>{ev.stopPropagation();this.#emit('change')}}this.#q('select').onchange=ev=>{ev.stopPropagation();this.value={...this.#v,mode:this.#q('select').value};this.#emit('change')};this.#q('.clear').onclick=()=>{this.formResetCallback();this.#emit('change')}""",
"""get value(){return {...this.#v}}set value(v){if(v&&typeof v.left==='string'&&typeof v.right==='string'&&['exact','fold'].includes(v.mode)){this.#v={left:v.left.slice(0,24),right:v.right.slice(0,24),mode:v.mode};this.#sync()}}
 get matched(){const {left,right,mode}=this.#v;return !!left.trim()&&!!right.trim()&&(mode==='exact'?left===right:left.toLocaleLowerCase('en')===right.toLocaleLowerCase('en'))}
 #sync(){this.#disabled();const {left,right,mode}=this.#v;this.#q('.a').value=left;this.#q('.b').value=right;this.#q('select').value=mode;for(const [sel,v]of [['.ia',left],['.ib',right]]){let e=this.#q(sel);e.textContent=v||'Blank';e.toggleAttribute('data-match',this.matched)}this.#q('.lever').toggleAttribute('data-match',this.matched);this.#q('output').textContent=this.matched?'Matched':'Not matched';this.#i.setFormValue(this.matched?JSON.stringify(this.#v):null);this.#i.setValidity(this.matched?{}:{customError:true},this.matched?'':'Enter two matching nonblank sample texts.',this.#q('.a'))}
 formResetCallback(){this.value={left:'',right:'',mode:'exact'}}""",
 'Literal mode compares the actual strings; ignore-case uses English locale lowercase and does not trim meaningful spaces. Never use passwords or private text.')
(ROOT/'catalog-b.js').write_text('export const TARGET=76;\nexport const ITEMS_B='+json.dumps(entries,indent=2)+';\n')
