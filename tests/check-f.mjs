import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {ITEMS_F,TARGET} from '../catalog-f.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),pkg=JSON.parse(readFileSync('package.json','utf8')),lineage=JSON.parse(readFileSync('provenance/folio-f/lineage.json','utf8'));
assert.equal(TARGET,76);assert.equal(ITEMS_F.length,6);assert.equal(pkg.private,true);assert.equal(pkg.license,'UNLICENSED');assert.equal(pkg.dependencies,undefined);
assert.equal(lineage.sources.length,2);assert.equal(lineage.assets.length,11);
for(const s of lineage.sources){assert.equal(sha(readFileSync(s.source)),s.sha256);assert.ok(s.fullyTransparentPixels>10000)}
for(const item of lineage.assets){const b=readFileSync(item.asset);assert.equal(sha(b),item.sha256);assert.ok(item.fullyTransparentPixels>0&&item.alphaExtrema[1]>200);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
assert.equal(readdirSync('controls').length,72);assert.equal(Object.keys(pkg.exports).length,72);
for(const item of ITEMS_F){
 const f='controls/'+item.slug+'/index.js',s=readFileSync(f,'utf8');execFileSync(process.execPath,['--check',f]);assert.deepEqual(pkg.exports['./'+item.slug],{types:'./controls/'+item.slug+'/index.d.ts',default:'./'+f});
 assert.ok(s.includes('customElements.define("'+item.slug+'"')&&s.includes('formAssociated=true')&&s.includes('attachInternals()')&&s.includes('prefers-reduced-motion'));
 const raw=[...s.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64'));assert.equal(raw.length,item.embedded.length);for(const p of item.embedded)assert.ok(raw.some(b=>b.equals(readFileSync(p))));
 const code=s.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,'ART');
 assert.ok(!/(?:\bAudioContext\b|\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bnavigator\.clipboard\b|\blocalStorage\b|\bsessionStorage\b|\bwindow\.open\b|\bgeolocation\b|\bimport\b\s*(?:\(|[\w{*])|https?:\/\/)/.test(code));
 assert.ok(!/\b(?:get|set)\s+(?:matches|tagName|id|title|style|dataset|className)\s*\(/.test(code));
 const demo=readFileSync('demos/'+item.slug+'/index.html','utf8');assert.ok(demo.includes('class="folio">'+item.category+'<')&&demo.includes('demo-f.js'));
 assert.ok(readFileSync('controls/'+item.slug+'/index.d.ts','utf8').includes('HTMLElementTagNameMap'));
}
for(const f of ['gallery.js','demo-f.js','tests/browser-f.mjs','tests/types-f.ts'])execFileSync(process.execPath,['--check',f]);
console.log('Folio F: 6 native standalone modules, 11 exact original raster asset hashes across two original atlases, correct category route, exact embedded art, typed private exports.');
