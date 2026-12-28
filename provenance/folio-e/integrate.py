from pathlib import Path
from PIL import Image
import json, hashlib, subprocess, re
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
p=Path('provenance/folio-e/atlas.png')
img=Image.open(p).convert('RGBA')
w,h=img.size
assert img.getchannel('A').getextrema()[0]==0
slugs=['inlay-unit-rail','proof-text-budget','layered-fold','literal-replace-press','type-sample-rail','specimen-pairing-dock']
ranges=[(0,130,512,385),(520,0,1020,507),(1025,75,1536,445),(0,510,512,1024),(520,520,1020,1024),(1025,520,1536,1010)]
lineage={'source':str(p),'sourceSha256':hashlib.sha256(p.read_bytes()).hexdigest(),'fullyTransparentPixels':img.getchannel('A').histogram()[0],'assets':[],'status':'Fresh regenerated artwork, not recovery of lost prior E bytes'}
for slug,r in zip(slugs,ranges):
    box=tuple(round(a*(w/1536 if i%2==0 else h/1024)) for i,a in enumerate(r))
    f=Path('assets')/('strata-e-'+slug+'.webp')
    crop=img.crop(box);crop.save(f,lossless=True,method=6,exact=True)
    assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
    lineage['assets'].append({'asset':str(f),'box':box,'sha256':hashlib.sha256(f.read_bytes()).hexdigest()})
Path('provenance/folio-e/lineage.json').write_text(json.dumps(lineage,indent=2)+'\n')
subprocess.run(['python','provenance/folio-e/build.py'],check=True)
entries=json.loads(Path('catalog-e.js').read_text().split('export const ITEMS_E=')[1].rstrip(';\n'))
typ=['{amount:number;unit:"cm"|"in"}','{text:string;budget:number}','[boolean,boolean]','{text:string;find:string;replacement:string}','{size:number;leading:number}','{left:"A"|"B"|"C";right:"X"|"Y"|"Z"}[]']
extra=['readonly displayAmount:number;','readonly codePointCount:number; readonly overBudget:boolean;','','readonly matchCount:number; readonly canUndo:boolean; replaceAll():boolean; undo():boolean;','readonly typographyCss:string;','readonly pending:"A"|"B"|"C"|null; connect(left:"A"|"B"|"C",right:"X"|"Y"|"Z"):boolean; disconnect(left:"A"|"B"|"C"):boolean;']
template=Path('demos/strata-fraction-lathe/index.html').read_text(); old=Path('catalog-d.js').read_text();oldentry=json.loads(old.split('export const ITEMS_D=')[1].rstrip(';\n'))[0]
pkg=json.loads(Path('package.json').read_text());fixtures=[]
root='https://brajesh31-dev.github.io/strata-cabinet-controls/'
for i,e in enumerate(entries):
    slug=e['slug']; d=Path('controls')/slug; cname='Strata'+''.join(a.title() for a in slug[7:].split('-'))+'Element'
    (d/'index.d.ts').write_text(f'export interface {cname} extends HTMLElement {{ value:{typ[i]}; {extra[i]} }}\ndeclare global {{interface HTMLElementTagNameMap {{"{slug}":{cname}}}}}\n')
    (d/'README.md').write_text(f'# {e["title"]}\n\n{e["description"]}\n\n![Original instrument](../../{e["asset"]})\n\n## Integration\n\nImport [index.js](index.js) as a module and place `<{slug} name="sample"></{slug}>` inside a native form. See the [standalone demo](../../demos/{slug}/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `{typ[i]}`; invalid shapes are ignored.\n\n## Verification\n\nThe [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.\n')
    demo=template.replace(oldentry['title'],e['title']).replace(oldentry['description'],e['description']).replace(oldentry['slug'],slug).replace(oldentry['asset'],e['asset']).replace('demo-d.js','demo-e.js')
    p=Path('demos')/slug;p.mkdir();(p/'index.html').write_text(demo)
    pkg['exports']['./'+slug]={'types':'./'+str(d/'index.d.ts'),'default':'./'+str(d/'index.js')}
    fixtures.append(f'import type {{{cname}}} from "../{d}/index.js";\nconst e{i}:{cname}=document.createElement("{slug}");\ne{i}.matches("{slug}");')
Path('tests/types-e.ts').write_text('\n'.join(fixtures)+'\n')
Path('tests/tsconfig-e.json').write_text(Path('tests/tsconfig-d.json').read_text().replace('types-d.ts','types-e.ts'))
for k in ['check','test','typecheck']:
    val={'check':'node tests/check-e.mjs','test':'node tests/browser-e.mjs','typecheck':'tsc --noEmit -p tests/tsconfig-e.json'}[k]
    pkg['scripts'][k]=pkg['scripts'][k]+' && '+val
Path('package.json').write_text(json.dumps(pkg,indent=2)+'\n')
Path('catalog.js').write_text(Path('catalog.js').read_text().replace('Four independent','Five independent').replace('if(TARGET_A','import {ITEMS_E,TARGET as TARGET_E} from "./catalog-e.js";\nif(TARGET_A').replace('TARGET_D!==TARGET_A)','TARGET_D!==TARGET_A||TARGET_E!==TARGET_A)').replace('...ITEMS_D]','...ITEMS_D,...ITEMS_E]'))
Path('demo-e.js').write_text(Path('demo-d.js').read_text().replace('ITEMS_D','ITEMS_E').replace('catalog-d','catalog-e'))
s=Path('sitemap.xml').read_text();s=s.replace('</urlset>',''.join(f'<url><loc>{root}demos/{e["slug"]}/</loc></url>\n' for e in entries)+'</urlset>');Path('sitemap.xml').write_text(s)
p=Path('.github/workflows/pages.yml');p.write_text(p.read_text().replace('catalog-d.js demo.js','catalog-d.js catalog-e.js demo.js').replace('demo-d.js 404','demo-d.js demo-e.js 404'))
for p in Path('tests').glob('check*.mjs'):
    s=p.read_text();s=re.sub(r'(?<=\.length,|\.size,)24(?=\))','30',s) if False else s.replace('.length,24)', '.length,30)').replace('.size,24)', '.size,30)').replace('.size,25)', '.size,31)')
    if p.name=='check-integrated.mjs':s=s.replace("const base=", "import {ITEMS_E as FOLIO_E} from '../catalog-e.js';\nconst base=").replace('...FOLIO_D]','...FOLIO_D,...FOLIO_E]').replace('assert.equal(FOLIO_D.length,6);','assert.equal(FOLIO_D.length,6);assert.equal(FOLIO_E.length,6);').replace('24 unique controls, 25 canonical','30 unique controls, 31 canonical').replace('all four native/type','all five native/type')
    p.write_text(s)
for p in Path('tests').glob('browser*.mjs'):
    p.write_text(p.read_text().replace('24 / 24 controls','30 / 30 controls').replace('1 / 24 controls','1 / 30 controls'))
p=Path('index.html');s=p.read_text().replace('twenty-four implemented native controls across four folios','thirty implemented native controls across five folios').replace('24 implemented','30 implemented').replace('24 controls','30 controls');p.write_text(s)
p=Path('README.md');s=p.read_text();s=s.replace('# Strata Cabinet Controls','# Strata Cabinet Controls\n\n**Fresh Folio E candidate:** 30 implemented controls; 24 previously verified live. Six new independent reconstructed controls are pending hosted verification. Previous E candidate bytes were lost. See [Folio E](docs/FOLIO-E.md).',1);p.write_text(s)
Path('docs/FOLIO-E.md').write_text('# Folio E — reconstructed source candidate\n\nSix newly authored controls extend the exact verified 24-control baseline. This is a fresh reconstruction, not recovered previous bytes. Hosted checks pending.\n\n'+'\n'.join(f'- [{e["title"]}](../controls/{e["slug"]}/README.md): {e["description"]}' for e in entries)+'\n\nOriginal fresh generated artwork is documented in [lineage](../provenance/folio-e/lineage.json). No audio, network, external action or public license.\n')
