from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
sets=[
 ('a',(1774,887),{'registration-plate':(12,50,430,468),'registration-ring':(450,50,865,477),'interval-merge-rack':(860,130,1410,390),'interval-tab':(1410,160,1774,366),'contrast-plaque':(0,535,490,852),'radix-drum':(485,525,970,854),'radix-cylinder':(970,550,1380,841)}),
 ('b',(1536,1024),{'decimal-rounding-wheel':(208,0,741,504),'rounding-dial':(900,10,1391,491),'rule-comb':(60,510,951,1018),'rule-lever':(1110,482,1295,1024)})
]
sha=lambda b:hashlib.sha256(b).hexdigest()
data={'sources':[],'assets':[]}
# Fail before any crop writes if either whole source lacks meaningful actual alpha.
for key,_,_ in sets:
 src=Path('provenance/folio-f')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');zero=im.getchannel('A').histogram()[0];assert zero>10000,(key,'No fully transparent background',im.getchannel('A').getextrema(),zero)
for key,(rw,rh),regions in sets:
 src=Path('provenance/folio-f')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');w,h=im.size;data['sources'].append(dict(source=str(src),sha256=sha(src.read_bytes()),size=[w,h],fullyTransparentPixels=im.getchannel('A').histogram()[0]))
 for label,coords in regions.items():
  box=[round(n*(w/rw if i%2==0 else h/rh)) for i,n in enumerate(coords)]
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>200,label
  f=Path('assets')/('strata-f-'+label+'.webp');crop.save(f,lossless=True,method=6,exact=True);assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  data['assets'].append(dict(asset=str(f),source=str(src),box=box,sha256=sha(f.read_bytes()),size=list(crop.size),fullyTransparentPixels=alpha.histogram()[0],alphaExtrema=alpha.getextrema()))
Path('provenance/folio-f/lineage.json').write_text(json.dumps(data,indent=2)+'\n')
print('Both exact source atlases and',len(data['assets']),'lossless original RGBA crops verified',[(s['sha256'],s['fullyTransparentPixels']) for s in data['sources']])
