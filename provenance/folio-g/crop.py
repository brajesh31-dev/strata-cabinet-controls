from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]
import os
os.chdir(ROOT)
sets=[
 ('a',(1774,887),{'crop-aperture':(0,15,435,452),'crop-relief':(445,35,838,430),'crop-corner':(845,40,1050,433),'median-bead-rack':(1170,145,1774,345),'median-bead':(8,515,328,840),'split-folio':(335,475,840,870),'split-slip':(840,485,1290,840)}),
 ('b',(1536,1024),{'pattern-repeat-loom':(0,100,650,530),'loom-motif':(660,145,976,470),'tree-select-cabinet':(985,58,1536,568),'tree-badge':(0,625,355,990),'interpolation-strip':(365,675,1088,965),'plot-cursor':(1097,750,1536,890)})
]
sha=lambda b:hashlib.sha256(b).hexdigest()
data={'sources':[],'assets':[]}
for key,_,_ in sets:
 src=Path('provenance/folio-g')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');zero=im.getchannel('A').histogram()[0];assert zero>10000,(key,'No fully transparent background',im.getchannel('A').getextrema(),zero)
for key,(rw,rh),regions in sets:
 src=Path('provenance/folio-g')/('atlas-'+key+'.png');im=Image.open(src).convert('RGBA');w,h=im.size;data['sources'].append(dict(source=str(src),sha256=sha(src.read_bytes()),size=[w,h],fullyTransparentPixels=im.getchannel('A').histogram()[0]))
 for label,coords in regions.items():
  box=[round(n*(w/rw if i%2==0 else h/rh)) for i,n in enumerate(coords)]
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.getextrema()[0]==0 and alpha.getextrema()[1]>200,label
  f=Path('assets')/('strata-g-'+label+'.webp');crop.save(f,lossless=True,method=6,exact=True);assert Image.open(f).convert('RGBA').tobytes()==crop.tobytes()
  data['assets'].append(dict(asset=str(f),source=str(src),box=box,sha256=sha(f.read_bytes()),size=list(crop.size),fullyTransparentPixels=alpha.histogram()[0],alphaExtrema=alpha.getextrema()))
Path('provenance/folio-g/lineage.json').write_text(json.dumps(data,indent=2)+'\n')
print('Both exact source atlases and',len(data['assets']),'lossless original RGBA crops verified',[(s['sha256'],s['fullyTransparentPixels']) for s in data['sources']])
