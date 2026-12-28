import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {ITEMS as ALL,TARGET} from '../catalog.js';
import {ITEMS} from '../catalog-a.js';
const pkg=JSON.parse(readFileSync('package.json','utf8')),lineage=JSON.parse(readFileSync('provenance/art-lineage.json','utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(TARGET,76);assert.equal(ITEMS.length,6);assert.equal(ALL.length,42);assert.equal(new Set(ALL.map(i=>i.slug)).size,42);assert.equal(pkg.private,true);assert.equal(pkg.dependencies,undefined);assert.equal(pkg.license,'UNLICENSED');
assert.equal(sha(readFileSync(lineage.source)),lineage.sourceSha256);
for(const item of lineage.assets){const b=readFileSync(item.asset);assert.equal(sha(b),item.sha256);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
assert.equal(readdirSync('controls').length,ALL.length);assert.equal(Object.keys(pkg.exports).length,ALL.length);
for(const item of ITEMS){const f='controls/'+item.slug+'/index.js',s=readFileSync(f,'utf8');execFileSync(process.execPath,['--check',f]);assert.deepEqual(pkg.exports['./'+item.slug],{types:'./controls/'+item.slug+'/index.d.ts',default:'./'+f});assert.ok(existsSync('controls/'+item.slug+'/index.d.ts')&&existsSync('controls/'+item.slug+'/README.md'));assert.ok(s.includes('customElements.define("'+item.slug+'"')&&s.includes('formAssociated=true')&&s.includes('attachInternals()')&&s.includes('prefers-reduced-motion'));const raw=[...s.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64'));assert.equal(raw.length,item.embedded.length);for(const p of item.embedded)assert.ok(raw.some(b=>b.equals(readFileSync(p))));const noArt=s.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,'ART');assert.ok(!/(?:\bAudioContext\b|\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bnavigator\.clipboard\b|\blocalStorage\b|\bsessionStorage\b|\bwindow\.open\b|\bgeolocation\b)/.test(noArt));assert.ok(!/\bimport\b\s*(?:\(|[\w{*])/.test(noArt));assert.ok(!/https?:\/\//.test(noArt));assert.ok(existsSync('demos/'+item.slug+'/index.html'))}
const preserved=JSON.parse(readFileSync('provenance/runtime-preservation.json','utf8'));for(const item of ITEMS)assert.equal(sha(readFileSync('controls/'+item.slug+'/index.js')),preserved.runtime[item.slug]);for(const [p,h] of Object.entries(preserved.art))assert.equal(sha(readFileSync(p)),h);assert.equal(sha(readFileSync(lineage.source)),preserved.atlas);
for(const f of ['gallery.js','demo.js','tests/browser.mjs'])execFileSync(process.execPath,['--check',f]);
const a=JSON.parse(readFileSync('provenance/folio-a-preservation.json','utf8'));for(const file of a.files){assert.equal(sha(readFileSync(file.path)),file.sha256);assert.equal(readFileSync(file.path).length,file.bytes)}
console.log('Folio A six standalone sources, exact embedded original WebP byte matches, private manifest, 76 target, six demos, no network/audio APIs: static PASS.');
