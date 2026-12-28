from pathlib import Path
from PIL import Image
import hashlib,json
root=Path(__file__).resolve().parents[2];here=Path(__file__).resolve().parent
j=json.loads((here/'lineage.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for s in j['sources']:
 p=root/s['source'];im=Image.open(p).convert('RGBA');assert sha(p)==s['sha256'] and im.getchannel('A').histogram()[0]==s['fullyTransparentPixels']>10000
for a in j['assets']:
 p=root/a['asset'];im=Image.open(root/a['source']).convert('RGBA').crop(a['box']);assert sha(p)==a['sha256'] and im.tobytes()==Image.open(p).convert('RGBA').tobytes()
print('All 12 exact original RGBA crops verified.')
