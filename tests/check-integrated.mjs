import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {ITEMS,TARGET} from '../catalog.js';
import {ITEMS as FOLIO_A} from '../catalog-a.js';
import {ITEMS_B as FOLIO_B} from '../catalog-b.js';
import {ITEMS_C as FOLIO_C} from '../catalog-c.js';
import {ITEMS_D as FOLIO_D} from '../catalog-d.js';
import {ITEMS_E as FOLIO_E} from '../catalog-e.js';
import {ITEMS_F as FOLIO_F} from '../catalog-f.js';
import {ITEMS_G as FOLIO_G} from '../catalog-g.js';
import {ITEMS_H as FOLIO_H} from '../catalog-h.js';
import {ITEMS_I as FOLIO_I} from '../catalog-i.js';
import {ITEMS_J as FOLIO_J} from '../catalog-j.js';
import {ITEMS_K as FOLIO_K} from '../catalog-k.js';
import {ITEMS_L as FOLIO_L} from '../catalog-l.js';
import {ITEMS_M as FOLIO_M} from '../catalog-m.js';
const base='https://brajesh31-dev.github.io/strata-cabinet-controls/',sha=x=>createHash('sha256').update(x).digest('hex');
assert.equal(TARGET,76);assert.equal(FOLIO_A.length,6);assert.equal(FOLIO_B.length,6);assert.equal(FOLIO_C.length,6);assert.equal(FOLIO_D.length,6);assert.equal(FOLIO_E.length,6);assert.equal(FOLIO_F.length,6);assert.equal(FOLIO_G.length,6);assert.equal(FOLIO_H.length,6);assert.equal(FOLIO_I.length,6);assert.equal(FOLIO_J.length,6);assert.equal(FOLIO_K.length,6);assert.equal(FOLIO_L.length,6);assert.equal(FOLIO_M.length,4);assert.deepEqual(ITEMS,[...FOLIO_A,...FOLIO_B,...FOLIO_C,...FOLIO_D,...FOLIO_E,...FOLIO_F,...FOLIO_G,...FOLIO_H,...FOLIO_I,...FOLIO_J,...FOLIO_K,...FOLIO_L,...FOLIO_M]);assert.equal(new Set(ITEMS.map(x=>x.slug)).size,76);
const expected=[base,...ITEMS.map(i=>base+'demos/'+i.slug+'/')];
const sitemap=[...readFileSync('sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.deepEqual(sitemap,expected);assert.equal(new Set(sitemap).size,77);
for(const [path,url] of [['index.html',base],...ITEMS.map(i=>['demos/'+i.slug+'/index.html',base+'demos/'+i.slug+'/'])]){
 const s=readFileSync(path,'utf8');assert.equal([...s.matchAll(/rel="canonical"/g)].length,1);assert.ok(s.includes('rel="canonical" href="'+url+'"')&&s.includes('property="og:url" content="'+url+'"')&&s.includes('name="twitter:card"'));const img=/property="og:image" content="([^"]+)"/.exec(s)?.[1];assert.ok(img?.startsWith(base)&&existsSync(img.slice(base.length)),path);
}
assert.ok(readFileSync('robots.txt','utf8').includes('Sitemap: '+base+'sitemap.xml'));
assert.ok(readFileSync('404.html','utf8').includes('noindex, follow'));
const p=JSON.parse(readFileSync('provenance/folio-a-preservation.json','utf8'));assert.equal(p.files.length,40);for(const file of p.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}
const q=JSON.parse(readFileSync('provenance/folio-ab-preservation.json','utf8'));assert.equal(q.files.length,83);for(const file of q.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}
const r=JSON.parse(readFileSync('provenance/folio-abc-preservation.json','utf8'));assert.equal(r.files.length,126);for(const file of r.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}
const ledger=readFileSync('controls/strata-specimen-ledger/index.js','utf8');assert.ok(ledger.includes('get matchingRecords()')&&!ledger.includes('get matches()'));
const workflow=readFileSync('.github/workflows/pages.yml','utf8');assert.ok(workflow.includes('npm run check')&&workflow.includes('npm run typecheck')&&workflow.includes('CHROMIUM_PATH="$browser" npm test')&&workflow.includes('catalog-a.js catalog-b.js catalog-c.js catalog-d.js'));assert.ok(!workflow.includes('playwright install'));
const manifest=JSON.parse(readFileSync('package.json','utf8'));assert.equal(manifest.private,true);assert.ok(manifest.scripts.test.includes('tests/browser.mjs')&&manifest.scripts.test.includes('tests/browser-b.mjs')&&manifest.scripts.typecheck.includes('tests/tsconfig-b.json')&&manifest.scripts.test.includes('tests/browser-c.mjs')&&manifest.scripts.typecheck.includes('tests/tsconfig-c.json')&&manifest.scripts.test.includes('tests/browser-d.mjs')&&manifest.scripts.typecheck.includes('tests/tsconfig-d.json'));
console.log('Integrated static gate: 76 unique controls, 77 canonical metadata routes, 126 prior protected paths exact; all thirteen native/type gates prepared.');

const f=JSON.parse(readFileSync('provenance/folio-abcde-preservation.json','utf8'));assert.equal(f.files.length,223);for(const file of f.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('223 protected A–E source/art/demos/docs paths exact; prior behavior gates retained.');

const g=JSON.parse(readFileSync('provenance/folio-abcdef-preservation.json','utf8'));assert.equal(g.files.length,271);for(const file of g.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('271 protected A–F source/art/demos/docs paths exact; prior behavior gates retained.');

const h=JSON.parse(readFileSync('provenance/folio-abcdefg-preservation.json','utf8'));assert.equal(h.files.length,321);for(const file of h.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('321 protected A–G source/art/demos/docs paths exact; prior behavior gates retained.');

const i=JSON.parse(readFileSync('provenance/folio-abcdefgh-preservation.json','utf8'));assert.equal(i.files.length,370);for(const file of i.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('370 protected A–H source/art/demos/docs paths exact; prior behavior gates retained.');

const j=JSON.parse(readFileSync('provenance/folio-abcdefghi-preservation.json','utf8'));assert.equal(j.files.length,419);for(const file of j.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('419 protected A–I source/art/demos/docs paths exact; prior behavior gates retained.');

const k=JSON.parse(readFileSync('provenance/folio-abcdefghij-preservation.json','utf8'));assert.equal(k.files.length,470);for(const file of k.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('470 protected A–J source/art/demos/docs exact.');

const l=JSON.parse(readFileSync('provenance/folio-abcdefghijk-preservation.json','utf8'));assert.equal(l.files.length,520);for(const file of l.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('520 protected A–K source/art/demos/docs exact.');

const m=JSON.parse(readFileSync('provenance/folio-abcdefghijkl-preservation.json','utf8'));assert.equal(m.files.length,569);for(const file of m.files){const raw=readFileSync(file.path);assert.equal(sha(raw),file.sha256);assert.equal(raw.length,file.bytes)}console.log('569 protected A–L source/art/demos/docs exact.');
