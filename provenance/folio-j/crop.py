from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
sets=[
 ('a',(1774,887),{'split-pane-folio':(0,15,638,416),'split-divider':(680,0,795,449),'layer-stack-tray':(818,35,1310,412),'layer-fern':(1324,4,1755,444),'layer-spiral':(0,457,431,866),'layer-shell':(430,443,800,866),'layer-rings':(800,436,1134,887),'pivot-ledger':(1137,440,1774,872)}),
 ('b',(1536,1024),{'find-mark-press':(10,35,510,505),'find-marker':(525,245,798,388),'detent-step-rail':(825,210,1536,395),'detent-jaw':(45,610,399,920),'frame-register':(430,545,1110,945),'frame-disc':(1134,552,1508,943)})
]
sha=lambda b:hashlib.sha256(b).hexdigest()
data={'sources':[],'assets':[]}
for key,_,_ in sets:
 src=Path('provenance/folio-j')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');zero=im.getchannel('A').histogram()[0];assert zero>10000,(key,'No fully transparent background',im.getchannel('A').getextrema(),zero)
for key,(rw,rh),regions in sets:
 src=Path('provenance/folio-j')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');w,h=im.size;data['sources'].append(dict(source=str(src),sha256=sha(src.read_bytes()),size=[w,h],fullyTransparentPixels=im.getchannel('A').histogram()[0]))
 for label,coords in regions.items():
  box=[min(w if i%2==0 else h,round(n*(w/rw if i%2==0 else h/rh))) for i,n in enumerate(coords)]
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>200,label
  f=Path('assets')/('strata-j-'+label+'.webp');crop.save(f,lossless=True,method=6,exact=True);assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  data['assets'].append(dict(asset=str(f),source=str(src),box=box,sha256=sha(f.read_bytes()),size=list(crop.size),fullyTransparentPixels=alpha.histogram()[0],alphaExtrema=alpha.getextrema()))
Path('provenance/folio-j/lineage.json').write_text(json.dumps(data,indent=2)+'\n')
print('Both exact source atlases and',len(data['assets']),'lossless original RGBA crops verified',[(s['sha256'],s['fullyTransparentPixels']) for s in data['sources']])
