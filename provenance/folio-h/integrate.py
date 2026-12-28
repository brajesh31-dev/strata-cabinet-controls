from pathlib import Path
import json,subprocess
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
subprocess.run(['python','provenance/folio-h/crop.py'],check=True)
subprocess.run(['python','provenance/folio-h/build.py'],check=True)
entries=json.loads(Path('catalog-h.js').read_text().split('export const ITEMS_H=')[1].rstrip(';\n'))
types=['{width:number;height:number;mode:"contain"|"cover"}','{a:string;b:string;middle:number}','({rows:2;columns:3}|{rows:3;columns:2}) & {cells:[number,number,number,number,number,number]}','0|1|2','{text:string;index:number}','{points:[[number,number],[number,number],[number,number]];active:0|1|2}']
extra=['readonly fitScale:number|null;','readonly middleColor:string; readonly cssGradient:string;','transpose():boolean;','','readonly runs:{symbol:string;count:number}[]; readonly decodedText:string;','readonly area:number;']
details=[
('The viewport uses a square logical work surface and integer width/height 25–84. The original relief natural width defines 100 normalized units; natural aspect ratio determines its normalized height. The numerical scale is min or max of actual logical frame-to-source ratios respectively, returning null until original image dimensions decode. CSS object-fit is the real contain or cover rule.','Two independent native ranges change the actual viewport dimensions, with an independently rendered original empty aperture positioned behind it. The relief fits inside its own clipping viewport, not a cropped placeholder. The native select chooses actual contain or cover and form reset restores 70×48 contain.'),
('Two six-digit sRGB hexadecimal endpoints and integer middle stop 0–100. Middle color is the round-to-nearest arithmetic mean of the encoded channel values, not perceptual mixing or actual material color. The cssGradient getter provides a real three-stop 90° CSS linear-gradient.','Two native color inputs change actual paint. A direct range above the original brass bridge and labeled alternative move the single detached grip at the current stop. Swap exchanges endpoints, retaining stop position; native reset restores initial colors and50.'),
('Actual matrix has dimensions2×3 or3×2, six row-major integer entries0–99. Valid programmatic dimensions must form one of those pairs. Transpose produces output[c*rows+r] from input[r*columns+c], swaps dimensions, and applied twice restores all numeric values.','Six native number inputs are integrated on separate original brass token rasters within actual CSS grid rows/columns. Accessible labels are recomputed with the true row and column after transposition. Native transpose button commits a real re-layout and value; reset restores default 1..6.'),
('Single active tab index0,1,2. Actual tablist contains three native buttons with tab role, aria-selected, matching aria-controls, and roving tabindex. Panels have matching tabpanel semantics and actual named slots first, second, third; hidden panels are not shown.','Click a tab, or focus and press ArrowLeft/Right with wrapping or Home/End. Keyboard navigation activates its page and moves focus to selected tab. Original separate brass pull tab rasters rise with real selected state. Alternate reset restores first tab. Actual host-provided slot content appears only for active panel.'),
('Bounded local text at most120 UTF-16 code units. Iteration over Unicode codepoints groups consecutive identical symbols into ordered {symbol,count} records, retaining literal whitespace. The derived decodedText joins repeated codepoints and must equal the original. Empty text has no runs and index0; selected index clamps to valid run.','Native textarea changes source and returns to first run; Previous/Next honor actual bounds. The independent original spool rotates with selected run and the actual paper window renders the symbol/count, labeling whitespace clearly. No actual upload, file export, secret input or compression service.'),
('Three local abstract point pairs with integer coordinates0–100, active index0–2. Exact unsigned area is absolute shoelace sum divided by two; collinear/identical points yield zero. Real SVG polygon receives exactly the three coordinate pairs. No equipment, actual navigation or real-world dimensions.','Choose active vertex using native select, direct primary pointer dragging and keyboard arrows, or labeled X/Y range alternatives. Original brass point peg layers follow actual SVG point coordinates with the active peg distinguished; pointer capture release and cancellation are explicit. Reset restores default points and first active marker.')
]
template=Path('demos/strata-crop-aperture/index.html').read_text();old=json.loads(Path('catalog-g.js').read_text().split('export const ITEMS_G=')[1].rstrip(';\n'))[0]
pkg=json.loads(Path('package.json').read_text());fixtures=[];root='https://brajesh31-dev.github.io/strata-cabinet-controls/'
for i,e in enumerate(entries):
 slug=e['slug'];d=Path('controls')/slug;cname='Strata'+''.join(a.title() for a in slug[7:].split('-'))+'Element'
 (d/'index.d.ts').write_text(f'// Native tag type-only contract. Standalone JS registers the element.\nexport interface {cname} extends HTMLElement {{ value:{types[i]}; {extra[i]} }}\ndeclare global {{interface HTMLElementTagNameMap {{"{slug}":{cname}}}}}\n')
 (d/'README.md').write_text(f'# {e["title"]}\n\n{e["description"]}\n\n![Original {e["title"]} instrument](../../{e["asset"]})\n\n## Native contract\n\n{details[i][0]}\n\n`value`: `{types[i]}`.'+(f' Derived/action API: `{extra[i]}`.' if extra[i] else '')+f' Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.\n\n## Physical interaction and accessibility\n\n{details[i][1]} Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.\n\n## One-file integration\n\nImport [index.js](index.js) as a native ES module and place `<{slug} name="sample"></{slug}>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/{slug}/index.html). Standalone dependency-free source preview; no public package or reuse license.\n\n## Verification and provenance\n\n[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.\n')
 demo=template.replace(old['title'],e['title']).replace(old['description'],e['description']).replace(old['slug'],slug).replace(old['asset'],e['asset']).replace('demo-g.js','demo-h.js').replace('class="folio">'+old['category']+'<','class="folio">'+e['category']+'<')
 p=Path('demos')/slug;p.mkdir();(p/'index.html').write_text(demo)
 pkg['exports']['./'+slug]={'types':'./'+str(d/'index.d.ts'),'default':'./'+str(d/'index.js')}
 fixtures.append(f'import type {{{cname}}} from "../{d}/index.js";\nconst e{i}:{cname}=document.createElement("{slug}");\ne{i}.matches("{slug}");')
Path('tests/types-h.ts').write_text('\n'.join(fixtures)+'''
e0.value={width:60,height:45,mode:"contain"}; const fit:number|null=e0.fitScale;
e1.value={a:"#000000",b:"#ffffff",middle:40};const gradient:string=e1.cssGradient;
e2.value={rows:2,columns:3,cells:[1,2,3,4,5,6]};const changed:boolean=e2.transpose();
e3.value=2;e4.value={text:"AAAB",index:0};const decoded:string=e4.decodedText;
e5.value={points:[[0,0],[100,0],[0,100]],active:1};const area:number=e5.area;
// @ts-expect-error unsupported matrix dimensions
e2.value={rows:2,columns:2,cells:[1,2,3,4,5,6]};
// @ts-expect-error invalid tab index
e3.value=5;
// @ts-expect-error unsupported fit mode
e0.value={width:50,height:50,mode:"stretch"};
// @ts-expect-error derived area is readonly
e5.area=5;
''')
Path('tests/tsconfig-h.json').write_text(Path('tests/tsconfig-g.json').read_text().replace('types-g.ts','types-h.ts'))
for k,val in [('check','node tests/check-h.mjs && node tests/model-h.mjs'),('test','node tests/browser-h.mjs'),('typecheck','tsc --noEmit -p tests/tsconfig-h.json')]:pkg['scripts'][k]+=' && '+val
Path('package.json').write_text(json.dumps(pkg,indent=2)+'\n')
p=Path('catalog.js');p.write_text(p.read_text().replace('Seven independent','Eight independent').replace('if(TARGET_A','import {ITEMS_H,TARGET as TARGET_H} from "./catalog-h.js";\nif(TARGET_A').replace('TARGET_G!==TARGET_A)','TARGET_G!==TARGET_A||TARGET_H!==TARGET_A)').replace('...ITEMS_G]','...ITEMS_G,...ITEMS_H]'))
p=Path('demo-h.js');src=Path('demo-g.js').read_text().replace('ITEMS_G','ITEMS_H').replace('catalog-g','catalog-h')
src=src.replace("e.setAttribute('name','sample');document.querySelector", "e.setAttribute('name','sample');if(slug==='strata-tabbed-folio'){for(const [slot,text]of [['first','Slate study · page A'],['second','Cast study · page B'],['third','Paper study · page C']]){const panel=document.createElement('span');panel.slot=slot;panel.textContent=text;e.append(panel)}}document.querySelector")
p.write_text(src)
p=Path('sitemap.xml');p.write_text(p.read_text().replace('</urlset>',''.join(f'<url><loc>{root}demos/{e["slug"]}/</loc></url>\n' for e in entries)+'</urlset>'))
p=Path('.github/workflows/pages.yml');p.write_text(p.read_text().replace('catalog-g.js demo.js','catalog-g.js catalog-h.js demo.js').replace('demo-g.js 404','demo-g.js demo-h.js 404'))
for p in Path('tests').glob('check*.mjs'):
 if p.name=='check-h.mjs':continue
 s=p.read_text().replace('.length,42)', '.length,48)').replace('.size,42)', '.size,48)').replace('.size,43)', '.size,49)')
 if p.name=='check-integrated.mjs':s=s.replace("const base=", "import {ITEMS_H as FOLIO_H} from '../catalog-h.js';\nconst base=").replace('...FOLIO_G]','...FOLIO_G,...FOLIO_H]').replace('assert.equal(FOLIO_G.length,6);','assert.equal(FOLIO_G.length,6);assert.equal(FOLIO_H.length,6);').replace('42 unique controls, 43 canonical','48 unique controls, 49 canonical').replace('all seven native/type','all eight native/type')
 p.write_text(s)
for p in Path('tests').glob('browser*.mjs'):
 if p.name=='browser-h.mjs':continue
 p.write_text(p.read_text().replace('42 / 42 controls','48 / 48 controls').replace('1 / 42 controls','1 / 48 controls'))
p=Path('index.html');s=p.read_text().replace('forty-two verified live native controls across seven folios','forty-eight implemented native controls across eight folios, forty-two previously verified live').replace('Forty-two verified live controls across seven folios.','Forty-eight implemented controls across eight folios; 42 previously verified live. Folio H awaits hosted verification.');p.write_text(s)
p=Path('README.md');s=p.read_text().replace('**Forty-two instruments','**Forty-eight instruments').replace('42 implemented and verified live native ES-module controls across seven original folios.','48 implemented native ES-module controls across eight original folios; 42 previously verified live, six Folio H controls await hosted verification.').replace('All seven folios retain original ImageGen artwork','All eight folios retain original ImageGen artwork').replace('[folio G](provenance/folio-g/lineage.json). No third-party','[folio G](provenance/folio-g/lineage.json), [folio H](provenance/folio-h/lineage.json). No third-party')
s=s.replace('## Contents','**Folio H candidate:** [six new original native contracts](docs/FOLIO-H.md), 48 implemented with 42 previously verified live. Hosted checks pending.\n\n## Contents',1)
rows='\n'.join(f'| [{e["title"]}](controls/{e["slug"]}/README.md) | {e["description"]} | [Demo](demos/{e["slug"]}/index.html) | [JS](controls/{e["slug"]}/index.js) |' for e in entries)
marker='\n\nThe [interactive gallery](index.html)';assert marker in s;s=s.replace(marker,'\n'+rows+marker,1)
s=s.replace('imports all 42 standalone modules','imports all 48 standalone modules').replace('All seven folios retain separate metadata and art provenance; all 42 controls are verified live.','All eight folios retain separate metadata and art provenance; 42 previously verified live, six Folio H controls awaiting hosted checks.').replace('The seven folios use distinct','The eight folios use distinct').replace('The combined static checks verify 42 control paths, all seven original folio atlas/crop ledgers','The combined static checks verify 48 control paths, all eight original folio atlas/crop ledgers').replace('matching tags and 42 demos.','matching tags and 48 demos.')
p.write_text(s)
Path('docs/FOLIO-H.md').write_text('# Folio H — Six original instrument contracts\n\nForty-two previously verified live native controls remain exact; six new modules bring the local candidate to 48 of fixed target76. Hosted gate pending.\n\n'+'\n\n'.join(f'## [{e["title"]}](../controls/{e["slug"]}/README.md)\n\n{details[i][0]}\n\n{details[i][1]}' for i,e in enumerate(entries))+'\n\n## Verification\n\n[Actual browser fixture](../tests/browser-h.mjs) checks real native form, keyboard/pointer/touch, exact derived domain state, accessible tabs, and rendered geometry. [Source model test](../tests/model-h.mjs) checks genuine class state with inert DOM only. [Original generation provenance](../provenance/folio-h/GENERATION.md) records exact assets. No license or public registry/distribution.\n')
