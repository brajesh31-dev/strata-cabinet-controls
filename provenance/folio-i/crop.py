from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
sets=[
 ('a',(1774,887),{'scroll-folio':(45,0,400,520),'scroll-thumb':(510,145,808,443),'brush-mosaic-slate':(890,0,1347,495),'brush-stamp':(1450,160,1680,447),'direction-proof-board':(0,520,506,887),'direction-marker':(510,685,910,813),'edit-distance-reel':(913,515,1368,887),'distance-reel':(1390,632,1774,847)}),
 ('b',(1318,1200),{'cell-span-cabinet':(0,0,687,658),'span-label':(686,218,1318,470),'glyph-selection-rail':(0,670,801,1192),'selection-carriage':(810,733,1318,1091)})
]
sha=lambda b:hashlib.sha256(b).hexdigest()
data={'sources':[],'assets':[]}
for key,_,_ in sets:
 src=Path('provenance/folio-i')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');zero=im.getchannel('A').histogram()[0];assert zero>10000,(key,'No fully transparent background',im.getchannel('A').getextrema(),zero)
for key,(rw,rh),regions in sets:
 src=Path('provenance/folio-i')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');w,h=im.size;data['sources'].append(dict(source=str(src),sha256=sha(src.read_bytes()),size=[w,h],fullyTransparentPixels=im.getchannel('A').histogram()[0]))
 for label,coords in regions.items():
  box=[min(w if i%2==0 else h,round(n*(w/rw if i%2==0 else h/rh))) for i,n in enumerate(coords)]
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>200,label
  f=Path('assets')/('strata-i-'+label+'.webp');crop.save(f,lossless=True,method=6,exact=True);assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  data['assets'].append(dict(asset=str(f),source=str(src),box=box,sha256=sha(f.read_bytes()),size=list(crop.size),fullyTransparentPixels=alpha.histogram()[0],alphaExtrema=alpha.getextrema()))
Path('provenance/folio-i/lineage.json').write_text(json.dumps(data,indent=2)+'\n')
print('Both exact source atlases and',len(data['assets']),'lossless original RGBA crops verified',[(s['sha256'],s['fullyTransparentPixels']) for s in data['sources']])
