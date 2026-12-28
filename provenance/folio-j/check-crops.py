from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
data=json.loads((ROOT/'provenance/folio-j/lineage.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
assert len(data['sources'])==2 and len(data['assets'])==14
for s in data['sources']:
 p=ROOT/s['source'];assert sha(p)==s['sha256'] and Image.open(p).convert('RGBA').getchannel('A').histogram()[0]==s['fullyTransparentPixels']
for a in data['assets']:
 f=ROOT/a['asset'];assert sha(f)==a['sha256']
 crop=Image.open(ROOT/a['source']).convert('RGBA').crop(a['box']);raw=Image.open(f).convert('RGBA');assert crop.size==raw.size and crop.tobytes()==raw.tobytes()
print('Exact decoded RGBA proof for fourteen original Folio J raster pieces')
