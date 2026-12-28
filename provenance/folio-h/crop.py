from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
sets=[
 ('a',(1774,887),{'aspect-fit-cabinet':(0,85,555,423),'aspect-relief':(555,40,875,450),'gradient-bridge':(872,127,1480,393),'gradient-thumb':(1480,120,1774,365),'matrix-transpose-tray':(0,490,550,848),'matrix-token':(550,510,840,836),'tabbed-folio':(835,488,1490,850),'folio-tab':(1490,565,1774,770)}),
 ('b',(1536,1024),{'run-length-spool':(20,0,788,566),'run-spool':(800,95,1510,460),'triangle-area-board':(40,570,780,1010),'triangle-peg':(950,610,1325,980)})
]
sha=lambda b:hashlib.sha256(b).hexdigest()
data={'sources':[],'assets':[]}
for key,_,_ in sets:
 src=Path('provenance/folio-h')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');zero=im.getchannel('A').histogram()[0];assert zero>10000,(key,'No fully transparent background',im.getchannel('A').getextrema(),zero)
for key,(rw,rh),regions in sets:
 src=Path('provenance/folio-h')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');w,h=im.size;data['sources'].append(dict(source=str(src),sha256=sha(src.read_bytes()),size=[w,h],fullyTransparentPixels=im.getchannel('A').histogram()[0]))
 for label,coords in regions.items():
  box=[round(n*(w/rw if i%2==0 else h/rh)) for i,n in enumerate(coords)]
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>200,label
  f=Path('assets')/('strata-h-'+label+'.webp');crop.save(f,lossless=True,method=6,exact=True);assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  data['assets'].append(dict(asset=str(f),source=str(src),box=box,sha256=sha(f.read_bytes()),size=list(crop.size),fullyTransparentPixels=alpha.histogram()[0],alphaExtrema=alpha.getextrema()))
Path('provenance/folio-h/lineage.json').write_text(json.dumps(data,indent=2)+'\n')
print('Both exact source atlases and',len(data['assets']),'lossless original RGBA crops verified',[(s['sha256'],s['fullyTransparentPixels']) for s in data['sources']])
