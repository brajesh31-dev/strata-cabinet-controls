from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('word-wrap-proof',(8,5,508,490)),('page-break-composer',(515,65,1020,458)),('case-proof-stamp',(1035,83,1525,448)),('scale-curve-dial',(7,654,512,864)),('stencil-kernel-tray',(532,520,1005,978)),('rank-tie-rack',(1035,493,1520,993))]),
 ('atlas-b-replacement.png',[('wrap-jaw',(135,4,343,515)),('page-tab',(542,43,986,488)),('case-stamp',(1125,0,1428,520)),('curve-jaw',(24,600,485,923)),('kernel-tile',(538,545,992,1000)),('rank-pin',(1070,570,1488,995))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==(1536,1024) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('strata-k-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
