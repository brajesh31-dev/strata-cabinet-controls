from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('prefix-sum-strip',(0,65,601,405)),('bracket-balance-folio',(610,22,1189,450)),('word-frequency-cabinet',(1198,0,1774,451)),('priority-queue-tray',(0,480,604,861)),('justification-board',(600,553,1198,800)),('difference-stair',(1205,485,1774,852))]),
 ('atlas-b.png',[('prefix-jaw',(155,4,343,494)),('bracket-pin',(682,4,831,498)),('frequency-bar',(965,168,1536,328)),('queue-token',(40,535,448,968)),('justify-plate',(555,545,972,960)),('difference-peg',(1198,525,1385,986))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1774,887) if src=='atlas-a.png' else (1536,1024)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('strata-l-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
