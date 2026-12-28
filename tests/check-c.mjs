import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {ITEMS_C,TARGET} from '../catalog-c.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),pkg=JSON.parse(readFileSync('package.json','utf8')),lineage=JSON.parse(readFileSync('provenance/folio-c/lineage.json','utf8'));
assert.equal(TARGET,76);assert.equal(ITEMS_C.length,6);assert.equal(pkg.private,true);assert.equal(pkg.license,'UNLICENSED');assert.equal(pkg.dependencies,undefined);
assert.equal(sha(readFileSync(lineage.source)),lineage.sourceSha256);assert.ok(lineage.fullyTransparentPixels>0);assert.equal(lineage.assets.length,10);
for(const item of lineage.assets){const b=readFileSync(item.asset);assert.equal(sha(b),item.sha256);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
assert.equal(readdirSync('controls').length,54);assert.equal(Object.keys(pkg.exports).length,54);
for(const item of ITEMS_C){let f='controls/'+item.slug+'/index.js',s=readFileSync(f,'utf8');execFileSync(process.execPath,['--check',f]);assert.deepEqual(pkg.exports['./'+item.slug],{types:'./controls/'+item.slug+'/index.d.ts',default:'./'+f});assert.ok(s.includes('customElements.define("'+item.slug+'"')&&s.includes('formAssociated=true')&&s.includes('attachInternals()')&&s.includes('prefers-reduced-motion'));const raw=[...s.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64'));assert.equal(raw.length,item.embedded.length);for(const p of item.embedded)assert.ok(raw.some(b=>b.equals(readFileSync(p))));let code=s.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,'ART');assert.ok(!/(?:\bAudioContext\b|\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bnavigator\.clipboard\b|\blocalStorage\b|\bsessionStorage\b|\bwindow\.open\b|\bgeolocation\b|\bimport\b\s*(?:\(|[\w{*])|https?:\/\/)/.test(code));assert.ok(!/\b(?:get|set)\s+(?:matches|tagName|id|title|style|dataset|className)\s*\(/.test(code));assert.ok(existsSync('demos/'+item.slug+'/index.html'));assert.ok(readFileSync('controls/'+item.slug+'/index.d.ts','utf8').includes('HTMLElementTagNameMap'))}
for(const f of ['gallery.js','demo-c.js','tests/browser-c.mjs','tests/types-c.ts'])execFileSync(process.execPath,['--check',f]);
console.log('Folio C: 6 native standalone sources, 10 exact original crop hashes, exact embedded artwork, typed private exports; target76; static pass.');
