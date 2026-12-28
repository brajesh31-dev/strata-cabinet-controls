from pathlib import Path
import json,subprocess
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
subprocess.run(['python','provenance/folio-m/crop.py'],check=True);subprocess.run(['python','provenance/folio-m/build.py'],check=True)
entries=json.loads(Path('catalog-m.js').read_text().split('export const ITEMS_M=')[1].rstrip(';\n'))
types=['{target:number;step:number}','{prefix:string}','{step:number}','{word:string;step:number}']
extra=['readonly interval:{low:number;high:number;mid:number};','readonly matchingWords:string[]; readonly nextBranches:{letter:string;count:number}[];','readonly trace:{leftUsed:number;rightUsed:number;output:{from:"left"|"right";index:number;value:number}[]};','readonly trace:number[]; readonly currentState:number;']
details=[
('Target integer1–99 and step0–12. Initial interval[0,10] contains every square root in this domain. Each successive step evaluates midpoint square and retains the containing half; exact midpoint roots collapse both endpoints. interval returns full floating-point low/high/mid. Display rounds only for reading, not canonical state.','Native number target input resets step; range and Back/Refine once support actual bounded reversible steps. Two separate original marker layers move and green span shrinks to exact interval. No real measurements or prediction.'),
('Fixed twelve original generic cabinet words. A real trie is built from the fixed vocabulary; prefix lower-case ASCII max12; nextBranches reports true children and descendant terminal counts, matchingWords returns lexically sorted terminal words. Empty selects root; missing prefix gives zero results and no branches.','Native input folds uppercase and strips nonletters. Native branch buttons append actual letter and return focus to input; Back removes one. A separate original raster index label is painted on each available branch. Text and buttons rendered through safe literal DOM. No external indexing or actual records.'),
('Two fixed sorted arrays [1,3,3,8] and [2,3,6,8]. Step0–8 recomputes deterministic stable merge trace, choosing left at equal values, preserving each run order. Each output record identifies origin, original index and actual value. Canonical form stores step only.','Native range and Step back/Merge next buttons control real reversible sequence; consumed input tokens fade and actual output tiles are painted with distinct original round or square specimen layer according to origin. No external data or file access.'),
('Finite three-state transition table: A cycles 0→1→2→0; B swaps0/1, leaves2. Bounded ASCII A/B word max12, replay step0–length; complete trace includes origin0 and every symbol transition. currentState indexes selected trace step. No acceptance/security/equipment claim.','Native word input and append action set full length; range replays earlier states; actual independent rotary disc moves to 0,120,240 degrees and current trace cell is highlighted. Literal synthetic local symbols, no execution, authentication or device control.')
]
template=Path('demos/strata-scroll-folio/index.html').read_text();old=json.loads(Path('catalog-i.js').read_text().split('export const ITEMS_I=')[1].rstrip(';\n'))[0]
pkg=json.loads(Path('package.json').read_text());fixtures=[];root='https://brajesh31-dev.github.io/strata-cabinet-controls/'
for i,e in enumerate(entries):
 slug=e['slug'];d=Path('controls')/slug;cname='Strata'+''.join(a.title() for a in slug[7:].split('-'))+'Element'
 (d/'index.d.ts').write_text(f'// Exact native custom-element type-only contract; standalone JS registers this tag.\nexport interface {cname} extends HTMLElement {{ value:{types[i]}; {extra[i]} }}\ndeclare global {{interface HTMLElementTagNameMap {{"{slug}":{cname}}}}}\n')
 (d/'README.md').write_text(f'# {e["title"]}\n\n{e["description"]}\n\n![Original {e["title"]} instrument](../../{e["asset"]})\n\n## Native state contract\n\n{details[i][0]}\n\n`value`: `{types[i]}`.'+(f' Derived/action API: `{extra[i]}`.' if extra[i] else '')+f' Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.\n\n## Interaction and physical layering\n\n{details[i][1]} Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.\n\n## One-file integration\n\nImport [index.js](index.js) as a native ES module and use `<{slug} name="sample"></{slug}>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/{slug}/index.html), and [native browser fixture](../../tests/browser-m.mjs). No public reuse license, distribution or package claim.\n\n## Verification and original provenance\n\n[Source-model gate](../../tests/model-m.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio M](../../docs/FOLIO-M.md); [exact original RGBA crop ledger](../../provenance/folio-m/lineage.json) verifies each integral image.\n')
 demo=template.replace(old['title'],e['title']).replace(old['description'],e['description']).replace(old['slug'],slug).replace(old['asset'],e['asset']).replace('demo-i.js','demo-m.js').replace('class="folio">'+old['category']+'<','class="folio">'+e['category']+'<')
 p=Path('demos')/slug;p.mkdir();(p/'index.html').write_text(demo)
 pkg['exports']['./'+slug]={'types':'./'+str(d/'index.d.ts'),'default':'./'+str(d/'index.js')}
 fixtures.append(f'import type {{{cname}}} from "../{d}/index.js";\nconst e{i}:{cname}=document.createElement("{slug}");\ne{i}.matches("{slug}");')
Path('tests/types-m.ts').write_text('\n'.join(fixtures)+"""
e0.value={target:30,step:3};const low:number=e0.interval.low;
e1.value={prefix:"sl"};const words:string[]=e1.matchingWords;
e2.value={step:8};const from:"left"|"right"=e2.trace.output[0].from;
e3.value={word:"ABA",step:2};const state:number=e3.currentState;
// @ts-expect-error malformed target
e0.value={target:"30",step:3};
// @ts-expect-error derived immutable property
e3.currentState=2;
// @ts-expect-error invalid step type
e2.value={step:"3"};
""")
Path('tests/tsconfig-m.json').write_text(Path('tests/tsconfig-l.json').read_text().replace('types-l.ts','types-m.ts'))
for k,val in [('check','node tests/check-m.mjs && node tests/model-m.mjs'),('test','node tests/browser-m.mjs'),('typecheck','tsc --noEmit -p tests/tsconfig-m.json')]:pkg['scripts'][k]+=' && '+val
Path('package.json').write_text(json.dumps(pkg,indent=2)+'\n')
p=Path('catalog.js');p.write_text(p.read_text().replace('Twelve independent','Thirteen independent').replace('if(TARGET_A','import {ITEMS_M,TARGET as TARGET_M} from "./catalog-m.js";\nif(TARGET_A').replace('TARGET_L!==TARGET_A)','TARGET_L!==TARGET_A||TARGET_M!==TARGET_A)').replace('...ITEMS_L]','...ITEMS_L,...ITEMS_M]'))
p=Path('demo-m.js');src=Path('demo-i.js').read_text().replace('ITEMS_I','ITEMS_M').replace('catalog-i','catalog-m');p.write_text(src)
p=Path('sitemap.xml');p.write_text(p.read_text().replace('</urlset>',''.join(f'<url><loc>{root}demos/{e["slug"]}/</loc></url>\n' for e in entries)+'</urlset>'))
p=Path('.github/workflows/pages.yml');s=p.read_text();assert 'pages_artifact:' in s and 'strata-pages-%s-%s' in s;s=s.replace('catalog-l.js demo.js','catalog-l.js catalog-m.js demo.js').replace('demo-l.js 404','demo-l.js demo-m.js 404');assert 'catalog-m.js' in s and 'demo-m.js' in s;p.write_text(s)
for p in Path('tests').glob('check*.mjs'):
 if p.name=='check-m.mjs':continue
 s=p.read_text().replace('.length,72)', '.length,76)').replace('.size,72)', '.size,76)').replace('.size,73)', '.size,77)')
 if p.name=='check-integrated.mjs':s=s.replace("const base=", "import {ITEMS_M as FOLIO_M} from '../catalog-m.js';\nconst base=").replace('...FOLIO_L]','...FOLIO_L,...FOLIO_M]').replace('assert.equal(FOLIO_L.length,6);','assert.equal(FOLIO_L.length,6);assert.equal(FOLIO_M.length,4);').replace('72 unique controls, 73 canonical','76 unique controls, 77 canonical').replace('all twelve native/type','all thirteen native/type')
 p.write_text(s)
for p in Path('tests').glob('browser*.mjs'):
 if p.name=='browser-m.mjs':continue
 p.write_text(p.read_text().replace('72 / 72 controls','76 / 76 controls').replace('1 / 72 controls','1 / 76 controls'))
p=Path('index.html');p.write_text(p.read_text().replace('seventy-two verified live native controls across twelve folios','seventy-six implemented native controls across thirteen folios, seventy-two previously verified live').replace('Seventy-two verified live controls across twelve folios.','Seventy-six implemented controls across thirteen folios; 72 previously verified live. Final Folio M awaits hosted verification.'))
p=Path('README.md');s=p.read_text().replace('**Seventy-two instruments','**Seventy-six instruments').replace('72 implemented and verified live native ES-module controls across twelve original folios.','76 implemented native ES-module controls across thirteen original folios; 72 previously verified live, four final Folio M controls await hosted verification.').replace('All twelve folios retain original ImageGen artwork','All thirteen folios retain original ImageGen artwork').replace('[folio L](provenance/folio-l/lineage.json). No third-party','[folio L](provenance/folio-l/lineage.json), [folio M](provenance/folio-m/lineage.json). No third-party')
s=s.replace('## Contents','**Final Folio M candidate:** [four new original native contracts](docs/FOLIO-M.md), 76 implemented/72 previously verified live, hosted checks pending.\n\n## Contents',1)
rows='\n'.join(f'| [{e["title"]}](controls/{e["slug"]}/README.md) | {e["description"]} | [Demo](demos/{e["slug"]}/index.html) | [JS](controls/{e["slug"]}/index.js) |' for e in entries)
marker='\n\nThe [interactive gallery](index.html)';assert marker in s;s=s.replace(marker,'\n'+rows+marker,1)
s=s.replace('imports all 72 standalone modules','imports all 76 standalone modules').replace('All twelve folios retain separate metadata and art provenance; all 72 controls are verified live.','All thirteen folios retain separate metadata and art provenance; 72 previously verified live, four final Folio M controls awaiting hosted checks.').replace('The twelve folios use distinct','The thirteen folios use distinct').replace('The combined static checks verify 72 control paths, all twelve original folio atlas/crop ledgers','The combined static checks verify 76 control paths, all thirteen original folio atlas/crop ledgers').replace('matching tags and 72 demos.','matching tags and 76 demos.');p.write_text(s)
Path('docs/FOLIO-M.md').write_text('# Folio M — Four final original instrument contracts\n\nSeventy-two prior verified live controls remain exact; four independent final original native controls bring the local candidate to76 of fixed target76. Hosted checks pending.\n\n'+'\n\n'.join(f'## [{e["title"]}](../controls/{e["slug"]}/README.md)\n\n{details[i][0]}\n\n{details[i][1]}' for i,e in enumerate(entries))+'\n\n## Verification\n\n[Actual native browser fixtures](../tests/browser-m.mjs) check real layout/pointer/keyboard/touch, exact data/text/geometry and actual root interval, trie branches, merge state and rotary trace, native form, independent instances and disabled/disconnected lifecycle. [Source model tests](../tests/model-m.mjs) independently test class domain behavior with inert DOM only. [Original generation record](../provenance/folio-m/GENERATION.md) retains separate art. No public license, release or registry claim.\n')
