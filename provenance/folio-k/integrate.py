from pathlib import Path
import json,subprocess
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
subprocess.run(['python','provenance/folio-k/crop.py'],check=True);subprocess.run(['python','provenance/folio-k/build.py'],check=True)
entries=json.loads(Path('catalog-k.js').read_text().split('export const ITEMS_K=')[1].rstrip(';\n'))
types=['{width:number;mode:"normal"|"pre-wrap"|"pre";text:string}','{text:string;capacity:number;page:number}','{text:string;mode:"literal"|"upper"|"lower"}','{input:number;curve:"linear"|"square"|"root"}','{cell:number;kernel:"box"|"cross"|"center"}','{scores:number[];rule:"competition"|"dense"}']
extra=['','readonly pages:string[]; readonly currentPage:string;','readonly proofText:string;','readonly mapped:number;','readonly sum:number;','readonly ranks:number[];']
details=[
('Width is clamped integer 35–76 percent of the stage; mode is the actual CSS white-space property normal, pre-wrap or pre. Bounded text at most160 UTF-16 units remains literal; normal collapses spaces, pre-wrap preserves while wrapping, pre preserves without soft wrapping. Derived browser layout is not a fabricated line-count model.','Use the native range and select; edit the textarea. The proof paper width really changes and the separately generated clamp follows the boundary. Actual native browser geometry and computed white-space are tested; the text never becomes HTML.'),
('Bounded text at most180 UTF-16 units is tokenized by whitespace after trimming. Capacity integer2–8 bounds words per page, page zero-based clamped to existing pages; empty data has zero pages. The derived pages and currentPage are exact local text. The raw original string is preserved in form value.','Text/capacity native edits reset page to zero. Previous and Next obey actual boundary disable state and a separate page tab changes position. No actual publishing, external records or downloads.'),
('Bounded local text at most100 UTF-16 units, mode literal/upper/lower. proofText uses the exact ECMAScript locale-independent string mapping, which can expand or shrink length. Literal preservation is genuine. No locale-specific or grapheme-count claim.','Native select changes real letter case, visible plain-text paper and independent physical stamp rest position. Literal text is never interpreted as HTML; reset restores original.'),
('Input integer0–100 and curve linear/square/root. mapped=100*f(input/100), exact floating-point arithmetic; the shown output is rounded to two decimals, while the API retains full precision. Invalid curve is ignored.','Native direct range and number edit actual input; select changes the curve. An independently rendered brass carriage moves according to mapped rather than raw input; no machinery/calibration.'),
('Fixed 3×3 values 1–9, zero-based cell index0–8 and kernel box/cross/center. Symmetric box gives unit weight to all nine offsets; cross gives unit weight to center and four cardinal offsets; center gives weight2 only to center. Outside grid samples contribute zero.','Nine native cell buttons expose selection through aria-pressed and independent patina stencil raster; select a mathematical kernel. Exact integer sum is computed and displayed. Fixed toy values, not real image processing.'),
('Four independently editable integer toy scores0–9. Ranking uses higher values first; competition rank is 1+count strictly greater, dense rank is 1+number of distinct greater scores. Ties truly share rank. Defensive copy protects canonical state.','Native number inputs and rule select recalculate actual rank positions and visible brass pins. Four neutral local specimen tokens A–D only; no actual individuals, contests or decisions.')
]
template=Path('demos/strata-scroll-folio/index.html').read_text();old=json.loads(Path('catalog-i.js').read_text().split('export const ITEMS_I=')[1].rstrip(';\n'))[0]
pkg=json.loads(Path('package.json').read_text());fixtures=[];root='https://brajesh31-dev.github.io/strata-cabinet-controls/'
for i,e in enumerate(entries):
 slug=e['slug'];d=Path('controls')/slug;cname='Strata'+''.join(a.title() for a in slug[7:].split('-'))+'Element'
 (d/'index.d.ts').write_text(f'// Exact native custom-element type-only contract; standalone JS registers this tag.\nexport interface {cname} extends HTMLElement {{ value:{types[i]}; {extra[i]} }}\ndeclare global {{interface HTMLElementTagNameMap {{"{slug}":{cname}}}}}\n')
 (d/'README.md').write_text(f'# {e["title"]}\n\n{e["description"]}\n\n![Original {e["title"]} instrument](../../{e["asset"]})\n\n## Native state contract\n\n{details[i][0]}\n\n`value`: `{types[i]}`.'+(f' Derived/action API: `{extra[i]}`.' if extra[i] else '')+f' Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.\n\n## Interaction and physical layering\n\n{details[i][1]} Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.\n\n## One-file integration\n\nImport [index.js](index.js) as a native ES module and use `<{slug} name="sample"></{slug}>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/{slug}/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.\n\n## Verification and original provenance\n\n[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.\n')
 demo=template.replace(old['title'],e['title']).replace(old['description'],e['description']).replace(old['slug'],slug).replace(old['asset'],e['asset']).replace('demo-i.js','demo-k.js').replace('class="folio">'+old['category']+'<','class="folio">'+e['category']+'<')
 p=Path('demos')/slug;p.mkdir();(p/'index.html').write_text(demo)
 pkg['exports']['./'+slug]={'types':'./'+str(d/'index.d.ts'),'default':'./'+str(d/'index.js')}
 fixtures.append(f'import type {{{cname}}} from "../{d}/index.js";\nconst e{i}:{cname}=document.createElement("{slug}");\ne{i}.matches("{slug}");')
Path('tests/types-k.ts').write_text('\n'.join(fixtures)+"""
e0.value={width:45,mode:"pre-wrap",text:"local"};e1.value={text:"a b c",capacity:2,page:1};const pages:string[]=e1.pages;
e2.value={text:"ß",mode:"upper"};const proof:string=e2.proofText;
e3.value={input:50,curve:"square"};const mapped:number=e3.mapped;
e4.value={cell:4,kernel:"cross"};const sum:number=e4.sum;
e5.value={scores:[1,2,2,4],rule:"dense"};const ranks:number[]=e5.ranks;
// @ts-expect-error unsupported mode
e0.value={width:45,mode:"html",text:"local"};
// @ts-expect-error derived immutable property
e3.mapped=42;
// @ts-expect-error unsupported rule
e5.value={scores:[1,2,2,4],rule:"random"};
""")
Path('tests/tsconfig-k.json').write_text(Path('tests/tsconfig-j.json').read_text().replace('types-j.ts','types-k.ts'))
for k,val in [('check','node tests/check-k.mjs && node tests/model-k.mjs'),('test','node tests/browser-k.mjs'),('typecheck','tsc --noEmit -p tests/tsconfig-k.json')]:pkg['scripts'][k]+=' && '+val
Path('package.json').write_text(json.dumps(pkg,indent=2)+'\n')
p=Path('catalog.js');p.write_text(p.read_text().replace('Ten independent','Eleven independent').replace('if(TARGET_A','import {ITEMS_K,TARGET as TARGET_K} from "./catalog-k.js";\nif(TARGET_A').replace('TARGET_J!==TARGET_A)','TARGET_J!==TARGET_A||TARGET_K!==TARGET_A)').replace('...ITEMS_J]','...ITEMS_J,...ITEMS_K]'))
p=Path('demo-k.js');src=Path('demo-i.js').read_text().replace('ITEMS_I','ITEMS_K').replace('catalog-i','catalog-k');p.write_text(src)
p=Path('sitemap.xml');p.write_text(p.read_text().replace('</urlset>',''.join(f'<url><loc>{root}demos/{e["slug"]}/</loc></url>\n' for e in entries)+'</urlset>'))
p=Path('.github/workflows/pages.yml');s=p.read_text();assert 'pages_artifact:' in s and 'strata-pages-%s-%s' in s;s=s.replace('catalog-j.js demo.js','catalog-j.js catalog-k.js demo.js').replace('demo-j.js 404','demo-j.js demo-k.js 404');assert 'catalog-k.js' in s and 'demo-k.js' in s;p.write_text(s)
for p in Path('tests').glob('check*.mjs'):
 if p.name=='check-k.mjs':continue
 s=p.read_text().replace('.length,60)', '.length,66)').replace('.size,60)', '.size,66)').replace('.size,61)', '.size,67)')
 if p.name=='check-integrated.mjs':s=s.replace("const base=", "import {ITEMS_K as FOLIO_K} from '../catalog-k.js';\nconst base=").replace('...FOLIO_J]','...FOLIO_J,...FOLIO_K]').replace('assert.equal(FOLIO_J.length,6);','assert.equal(FOLIO_J.length,6);assert.equal(FOLIO_K.length,6);').replace('60 unique controls, 61 canonical','66 unique controls, 67 canonical').replace('all ten native/type','all eleven native/type')
 p.write_text(s)
for p in Path('tests').glob('browser*.mjs'):
 if p.name=='browser-k.mjs':continue
 p.write_text(p.read_text().replace('60 / 60 controls','66 / 66 controls').replace('1 / 60 controls','1 / 66 controls'))
p=Path('index.html');p.write_text(p.read_text().replace('sixty verified live native controls across ten folios','sixty-six implemented native controls across eleven folios, sixty previously verified live').replace('Sixty verified live controls across ten folios.','Sixty-six implemented controls across eleven folios; 60 previously verified live. Folio K awaits hosted verification.'))
p=Path('README.md');s=p.read_text().replace('**Sixty instruments','**Sixty-six instruments').replace('60 implemented and verified live native ES-module controls across ten original folios.','66 implemented native ES-module controls across eleven original folios; 60 previously verified live, six Folio K controls await hosted verification.').replace('All ten folios retain original ImageGen artwork','All eleven folios retain original ImageGen artwork').replace('[folio J](provenance/folio-k/lineage.json)','[folio J](provenance/folio-j/lineage.json)').replace('[folio J](provenance/folio-j/lineage.json). No third-party','[folio J](provenance/folio-j/lineage.json), [folio K](provenance/folio-k/lineage.json). No third-party')
s=s.replace('## Contents','**Folio K candidate:** [six new original native contracts](docs/FOLIO-K.md), 66 implemented/60 previously verified live, hosted checks pending.\n\n## Contents',1)
rows='\n'.join(f'| [{e["title"]}](controls/{e["slug"]}/README.md) | {e["description"]} | [Demo](demos/{e["slug"]}/index.html) | [JS](controls/{e["slug"]}/index.js) |' for e in entries)
marker='\n\nThe [interactive gallery](index.html)';assert marker in s;s=s.replace(marker,'\n'+rows+marker,1)
s=s.replace('imports all 60 standalone modules','imports all 66 standalone modules').replace('All ten folios retain separate metadata and art provenance; all 60 controls are verified live.','All eleven folios retain separate metadata and art provenance; 60 previously verified live, six Folio K controls awaiting hosted checks.').replace('The ten folios use distinct','The eleven folios use distinct').replace('The combined static checks verify 60 control paths, all ten original folio atlas/crop ledgers','The combined static checks verify 66 control paths, all eleven original folio atlas/crop ledgers').replace('matching tags and 60 demos.','matching tags and 66 demos.');p.write_text(s)
Path('docs/FOLIO-K.md').write_text('# Folio K — Six original instrument contracts\n\nSixty prior verified live controls remain exact; six independent new original native controls bring the local candidate to66 of fixed target76. Hosted checks pending.\n\n'+'\n\n'.join(f'## [{e["title"]}](../controls/{e["slug"]}/README.md)\n\n{details[i][0]}\n\n{details[i][1]}' for i,e in enumerate(entries))+'\n\n## Verification\n\n[Actual native browser fixtures](../tests/browser-k.mjs) check real layout/pointer/keyboard/touch, exact data/text/geometry and actual paper layout and mapped raster positions, native form, independent instances and disabled/disconnected lifecycle. [Source model tests](../tests/model-k.mjs) independently test class domain behavior with inert DOM only. [Original generation record](../provenance/folio-k/GENERATION.md) retains separate art. No public license, release or registry claim.\n')
