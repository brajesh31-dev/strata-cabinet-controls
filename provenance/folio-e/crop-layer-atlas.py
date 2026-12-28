from pathlib import Path
from PIL import Image
import json,hashlib
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
source=Path('provenance/folio-e/layer-atlas.png')
im=Image.open(source).convert('RGBA');w,h=im.size
assert im.getchannel('A').histogram()[0]>10000, "No credible alpha; hold instead of guessing"
regions={
"inlay-unit-rail":(0,168,452,322),
"rail-jaw":(565,15,760,448),
"layered-fold":(875,48,1341,425),
"fold-left-leaf":(1374,13,1735,449),
"fold-right-leaf":(43,459,406,884),
"literal-replace-press":(445,493,889,851),
"press-head":(938,505,1277,832),
"undo-head":(1380,489,1730,854),
}
sha=lambda b:hashlib.sha256(b).hexdigest()
ledger={'source':str(source),'sourceSha256':sha(source.read_bytes()),'size':[w,h],'fullyTransparentPixels':im.getchannel('A').histogram()[0],'assets':[]}
for key,r in regions.items():
  box=[round(n*(w/1774 if i%2==0 else h/887)) for i,n in enumerate(r)]
  crop=im.crop(box);a=crop.getchannel('A');assert a.getextrema()[0]==0 and a.getextrema()[1]>200
  f=Path('assets')/('strata-e-'+key+'.webp')
  crop.save(f,lossless=True,method=6,exact=True)
  assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  ledger['assets'].append(dict(asset=str(f),box=box,sha256=sha(f.read_bytes()),alphaExtrema=a.getextrema(),fullyTransparentPixels=a.histogram()[0],size=list(crop.size)))
Path('provenance/folio-e/layer-lineage.json').write_text(json.dumps(ledger,indent=2)+'\n')
# Revised primary lineage uses only the three unchanged stage crops from the first atlas. Its source bytes remain exact.
p=Path('provenance/folio-e/lineage.json');x=json.loads(p.read_text())
x['assets']=[a for a in x['assets'] if not any(a['asset'].endswith(n+'.webp') for n in ['inlay-unit-rail','layered-fold','literal-replace-press'])]
x['status']='First reconstruction source atlas kept; three originally generated fixed-stage candidates superseded by new independent moving-layer atlas.'
p.write_text(json.dumps(x,indent=2)+'\n')
print('Alpha source',ledger['sourceSha256'],ledger['size'],ledger['fullyTransparentPixels'],'pixels; 8 exact crops')
